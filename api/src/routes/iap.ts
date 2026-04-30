import { FastifyPluginAsync } from 'fastify'
import { z } from 'zod'
import { SignJWT, importPKCS8, decodeJwt } from 'jose'
import { google } from 'googleapis'
import { getConfig } from '../config'

const appleVerifyBody = z.object({ transactionId: z.string().min(1) })
const googleVerifyBody = z.object({
  purchaseToken: z.string().min(1),
  productId: z.string().min(1),
})

async function buildAppleJWT(cfg: ReturnType<typeof getConfig>): Promise<string> {
  const privateKey = await importPKCS8(cfg.APPLE_PRIVATE_KEY, 'ES256')
  return new SignJWT({})
    .setProtectedHeader({ alg: 'ES256', kid: cfg.APPLE_KEY_ID })
    .setIssuer(cfg.APPLE_ISSUER_ID)
    .setIssuedAt()
    .setExpirationTime('60s')
    .setAudience('appstoreconnect-v1')
    .sign(privateKey)
}

const iapRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /iap/apple/verify
  fastify.post(
    '/iap/apple/verify',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const { sub: userId } = request.user
      const parsed = appleVerifyBody.safeParse(request.body)
      if (!parsed.success) return reply.status(400).send({ error: 'transactionId is required' })
      const { transactionId } = parsed.data

      const cfg = getConfig()
      if (!cfg.APPLE_PRIVATE_KEY) return reply.status(503).send({ error: 'Apple IAP not configured' })

      // Idempotency: same transactionId = same outcome
      const existing = await fastify.db.iapEvent.findUnique({ where: { idempotencyKey: transactionId } })
      if (existing) {
        const entitlement = await fastify.db.entitlement.findFirst({ where: { userId, source: 'apple' } })
        return { entitlement }
      }

      try {
        const authJWT = await buildAppleJWT(cfg)
        const host = cfg.NODE_ENV === 'production'
          ? 'https://api.storekit.itunes.apple.com'
          : 'https://api.storekit-sandbox.itunes.apple.com'

        const res = await fetch(`${host}/inApps/v1/transactions/${transactionId}`, {
          headers: { Authorization: `Bearer ${authJWT}` },
        })

        if (!res.ok) {
          fastify.log.error({ status: res.status }, 'Apple API error')
          return reply.status(502).send({ error: 'Apple verification failed' })
        }

        const body = await res.json() as { signedTransactionInfo: string }
        const payload = decodeJwt(body.signedTransactionInfo)
        const expiresAt = payload.expiresDate ? new Date(payload.expiresDate as number) : null

        const entitlement = await fastify.db.entitlement.upsert({
          where: { userId_source: { userId, source: 'apple' } },
          create: { userId, tier: 'premium', expiresAt, source: 'apple' },
          update: { tier: 'premium', expiresAt },
        })

        await fastify.db.iapEvent.create({
          data: {
            idempotencyKey: transactionId,
            userId,
            platform: 'apple',
            eventType: 'purchase',
            rawPayload: payload as object,
          },
        })

        return { entitlement: { tier: entitlement.tier, expiresAt: entitlement.expiresAt } }
      } catch (err) {
        fastify.log.error(err, 'Apple IAP error')
        return reply.status(500).send({ error: 'Internal error during Apple IAP verification' })
      }
    }
  )

  // POST /iap/google/verify
  fastify.post(
    '/iap/google/verify',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const { sub: userId } = request.user
      const parsed = googleVerifyBody.safeParse(request.body)
      if (!parsed.success) return reply.status(400).send({ error: 'purchaseToken and productId are required' })
      const { purchaseToken, productId } = parsed.data

      const cfg = getConfig()
      if (!cfg.GOOGLE_SERVICE_ACCOUNT_JSON) return reply.status(503).send({ error: 'Google IAP not configured' })

      const existing = await fastify.db.iapEvent.findUnique({ where: { idempotencyKey: purchaseToken } })
      if (existing) {
        const entitlement = await fastify.db.entitlement.findFirst({ where: { userId, source: 'google' } })
        return { entitlement }
      }

      try {
        const credentials = JSON.parse(
          Buffer.from(cfg.GOOGLE_SERVICE_ACCOUNT_JSON, 'base64').toString('utf-8')
        )
        const auth = new google.auth.GoogleAuth({
          credentials,
          scopes: ['https://www.googleapis.com/auth/androidpublisher'],
        })
        const androidPublisher = google.androidpublisher({ version: 'v3', auth })

        const { data } = await androidPublisher.purchases.subscriptionsv2.get({
          packageName: cfg.GOOGLE_PACKAGE_NAME,
          token: purchaseToken,
        })

        const expiryStr = data.lineItems?.[0]?.expiryTime
        const expiresAt = expiryStr ? new Date(expiryStr) : null

        // Acknowledge if pending (Google auto-refunds after 3 days if not acknowledged)
        if (data.acknowledgementState === 'ACKNOWLEDGEMENT_STATE_PENDING') {
          await androidPublisher.purchases.subscriptions.acknowledge({
            packageName: cfg.GOOGLE_PACKAGE_NAME,
            subscriptionId: productId,
            token: purchaseToken,
            requestBody: {},
          })
        }

        const entitlement = await fastify.db.entitlement.upsert({
          where: { userId_source: { userId, source: 'google' } },
          create: { userId, tier: 'premium', expiresAt, source: 'google' },
          update: { tier: 'premium', expiresAt },
        })

        await fastify.db.iapEvent.create({
          data: {
            idempotencyKey: purchaseToken,
            userId,
            platform: 'google',
            eventType: 'purchase',
            rawPayload: data as object,
          },
        })

        return { entitlement: { tier: entitlement.tier, expiresAt: entitlement.expiresAt } }
      } catch (err) {
        fastify.log.error(err, 'Google IAP error')
        return reply.status(500).send({ error: 'Internal error during Google IAP verification' })
      }
    }
  )
}

export default iapRoutes
