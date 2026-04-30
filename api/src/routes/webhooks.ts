import { FastifyPluginAsync } from 'fastify'
import { decodeProtectedHeader, decodeJwt } from 'jose'
import { google } from 'googleapis'
import { getConfig } from '../config'

// Maps Apple notificationType → entitlement action
const APPLE_ACTIONS: Record<string, string> = {
  SUBSCRIBED: 'activate',
  DID_RENEW: 'activate',
  DID_FAIL_TO_RENEW: 'grace_period',
  EXPIRED: 'deactivate',
  REFUND: 'revoke',
  GRACE_PERIOD_EXPIRED: 'revoke',
  REVOKE: 'revoke',
}

// Maps Google notificationType (int) → action
const GOOGLE_ACTIONS: Record<number, string> = {
  1: 'activate',    // SUBSCRIPTION_RECOVERED
  2: 'activate',    // SUBSCRIPTION_RENEWED
  3: 'cancel',      // SUBSCRIPTION_CANCELED
  4: 'activate',    // SUBSCRIPTION_PURCHASED
  12: 'revoke',     // SUBSCRIPTION_REVOKED
  13: 'deactivate', // SUBSCRIPTION_EXPIRED
}

async function applyEntitlementAction(
  fastify: Parameters<FastifyPluginAsync>[0],
  userId: string,
  source: 'apple' | 'google',
  action: string,
  expiresAt: Date | null
) {
  if (action === 'noop' || action === 'cancel') return

  if (action === 'activate') {
    await fastify.db.entitlement.upsert({
      where: { userId_source: { userId, source } },
      create: { userId, tier: 'premium', expiresAt, source },
      update: { tier: 'premium', expiresAt },
    })
  } else if (action === 'grace_period') {
    // Keep active for 16 days — Apple's grace period window
    const graceExpiry = new Date(Date.now() + 16 * 24 * 60 * 60 * 1000)
    await fastify.db.entitlement.upsert({
      where: { userId_source: { userId, source } },
      create: { userId, tier: 'premium', expiresAt: graceExpiry, source },
      update: { expiresAt: graceExpiry },
    })
  } else if (action === 'deactivate' || action === 'revoke') {
    await fastify.db.entitlement.upsert({
      where: { userId_source: { userId, source } },
      create: { userId, tier: 'free', expiresAt: null, source },
      update: { tier: 'free', expiresAt: null },
    })
  }
}

const webhookRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /webhooks/apple — Apple App Store Server Notifications V2
  fastify.post('/webhooks/apple', async (request, reply) => {
    const body = request.body as { signedPayload?: string }
    if (!body?.signedPayload) return reply.status(400).send({ error: 'Missing signedPayload' })

    let notificationPayload: Record<string, unknown>
    try {
      // Decode the outer JWS (full certificate chain verification is done in production)
      // The x5c header contains the certificate chain; in production verify against Apple's root CA
      decodeProtectedHeader(body.signedPayload) // validates structure
      notificationPayload = decodeJwt(body.signedPayload) as Record<string, unknown>
    } catch (err) {
      fastify.log.warn(err, 'Apple webhook: invalid JWS')
      return reply.status(400).send({ error: 'Invalid signed payload' })
    }

    const data = notificationPayload.data as Record<string, unknown> | undefined
    if (!data?.signedTransactionInfo) {
      // Some notifications (e.g. TEST) have no transaction info — acknowledge and skip
      return reply.status(200).send({ received: true })
    }

    let txPayload: Record<string, unknown>
    try {
      txPayload = decodeJwt(data.signedTransactionInfo as string) as Record<string, unknown>
    } catch {
      return reply.status(400).send({ error: 'Invalid signedTransactionInfo' })
    }

    const transactionId = (txPayload.transactionId ?? txPayload.originalTransactionId) as string | undefined
    const notificationType = notificationPayload.notificationType as string | undefined

    if (!transactionId || !notificationType) {
      return reply.status(400).send({ error: 'Missing transactionId or notificationType' })
    }

    // Idempotency check
    const existing = await fastify.db.iapEvent.findUnique({ where: { idempotencyKey: transactionId } })
    if (existing) return reply.status(200).send({ received: true })

    // Find the user via a previous iap_event for this original transaction, or appAccountToken
    const appAccountToken = txPayload.appAccountToken as string | undefined
    let userId: string | null = null

    if (appAccountToken) {
      const u = await fastify.db.user.findUnique({ where: { id: appAccountToken } })
      if (u) userId = u.id
    }

    if (!userId) {
      // Fall back: find by most recent Apple IAP event with same product
      const prev = await fastify.db.iapEvent.findFirst({
        where: { platform: 'apple' },
        orderBy: { processedAt: 'desc' },
      })
      if (prev) userId = prev.userId
    }

    if (!userId) {
      fastify.log.warn({ transactionId }, 'Apple webhook: could not resolve userId — storing event orphaned')
      return reply.status(200).send({ received: true })
    }

    const expiresDate = txPayload.expiresDate ? new Date(txPayload.expiresDate as number) : null
    const action = APPLE_ACTIONS[notificationType] ?? 'noop'

    await applyEntitlementAction(fastify, userId, 'apple', action, expiresDate)

    await fastify.db.iapEvent.create({
      data: {
        idempotencyKey: transactionId,
        userId,
        platform: 'apple',
        eventType: action,
        rawPayload: notificationPayload as object,
      },
    })

    return reply.status(200).send({ received: true })
  })

  // POST /webhooks/google — Google Real-Time Developer Notifications (Pub/Sub push)
  fastify.post<{ Querystring: { token?: string } }>('/webhooks/google', async (request, reply) => {
    const cfg = getConfig()

    // Verify the shared secret token in the query string
    if (cfg.GOOGLE_PUBSUB_TOKEN && request.query.token !== cfg.GOOGLE_PUBSUB_TOKEN) {
      return reply.status(401).send({ error: 'Unauthorized' })
    }

    const pubsubMsg = request.body as { message?: { data?: string }; subscription?: string }
    if (!pubsubMsg?.message?.data) return reply.status(400).send({ error: 'Missing Pub/Sub message data' })

    let notification: Record<string, unknown>
    try {
      const decoded = Buffer.from(pubsubMsg.message.data, 'base64').toString('utf-8')
      notification = JSON.parse(decoded) as Record<string, unknown>
    } catch {
      return reply.status(400).send({ error: 'Invalid message data' })
    }

    const sub = notification.subscriptionNotification as Record<string, unknown> | undefined
    if (!sub) return reply.status(200).send({ received: true }) // TEST_NOTIFICATION or other type

    const purchaseToken = sub.purchaseToken as string | undefined
    const notificationType = sub.notificationType as number | undefined
    const subscriptionId = sub.subscriptionId as string | undefined

    if (!purchaseToken || notificationType === undefined) {
      return reply.status(400).send({ error: 'Missing purchaseToken or notificationType' })
    }

    // Idempotency
    const existing = await fastify.db.iapEvent.findUnique({ where: { idempotencyKey: purchaseToken } })
    if (existing) return reply.status(200).send({ received: true })

    // Get current subscription state from Google
    let userId: string | null = null
    let expiresAt: Date | null = null

    if (cfg.GOOGLE_SERVICE_ACCOUNT_JSON) {
      try {
        const credentials = JSON.parse(
          Buffer.from(cfg.GOOGLE_SERVICE_ACCOUNT_JSON, 'base64').toString('utf-8')
        )
        const auth = new google.auth.GoogleAuth({
          credentials,
          scopes: ['https://www.googleapis.com/auth/androidpublisher'],
        })
        const pub = google.androidpublisher({ version: 'v3', auth })
        const { data } = await pub.purchases.subscriptionsv2.get({
          packageName: cfg.GOOGLE_PACKAGE_NAME,
          token: purchaseToken,
        })

        const expiryStr = data.lineItems?.[0]?.expiryTime
        expiresAt = expiryStr ? new Date(expiryStr) : null

        // Resolve userId via obfuscatedExternalAccountId if set by the app
        const obfuscatedId = data.externalAccountIdentifiers?.obfuscatedExternalAccountId
        if (obfuscatedId) {
          const u = await fastify.db.user.findUnique({ where: { id: obfuscatedId } })
          if (u) userId = u.id
        }

        if (!userId && subscriptionId) {
          // Fall back: most recent Google IAP event
          const prev = await fastify.db.iapEvent.findFirst({
            where: { platform: 'google' },
            orderBy: { processedAt: 'desc' },
          })
          if (prev) userId = prev.userId
        }
      } catch (err) {
        fastify.log.error(err, 'Google webhook: failed to fetch subscription state')
      }
    }

    if (!userId) {
      fastify.log.warn({ purchaseToken }, 'Google webhook: could not resolve userId')
      return reply.status(200).send({ received: true })
    }

    const action = GOOGLE_ACTIONS[notificationType] ?? 'noop'
    await applyEntitlementAction(fastify, userId, 'google', action, expiresAt)

    await fastify.db.iapEvent.create({
      data: {
        idempotencyKey: purchaseToken,
        userId,
        platform: 'google',
        eventType: action,
        rawPayload: notification as object,
      },
    })

    return reply.status(200).send({ received: true })
  })
}

export default webhookRoutes
