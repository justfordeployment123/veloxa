import { FastifyPluginAsync } from 'fastify'
import { z } from 'zod'
import { randomUUID } from 'crypto'
import { generateToken, hashToken } from '../lib/jwt'
import { sendMagicLink } from '../lib/resend'
import { getConfig } from '../config'

const magicLinkBody = z.object({ email: z.string().email() })
const refreshBody = z.object({ refreshToken: z.string().min(1) })

const authRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /auth/magic-link — send a sign-in email
  fastify.post('/auth/magic-link', async (request, reply) => {
    const parsed = magicLinkBody.safeParse(request.body)
    if (!parsed.success) {
      return reply.status(400).send({ error: 'A valid email address is required' })
    }
    const { email } = parsed.data

    const rawToken = generateToken(32)
    const tokenHash = hashToken(rawToken)
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000)

    await fastify.db.magicLinkToken.create({ data: { tokenHash, email, expiresAt } })

    const cfg = getConfig()
    const magicLinkUrl = `${cfg.API_BASE_URL}/auth/verify?token=${rawToken}`

    try {
      await sendMagicLink(email, magicLinkUrl)
    } catch (err) {
      fastify.log.error(err, 'Failed to send magic-link email')
    }

    // Always 200 — never reveal whether the email exists in the system
    return reply.status(200).send({ message: "If that address is registered, a login link is on its way." })
  })

  // GET /auth/verify?token=<raw_token> — validate token, return JWT + refresh
  fastify.get<{ Querystring: { token?: string } }>('/auth/verify', async (request, reply) => {
    const { token: rawToken } = request.query
    if (!rawToken) return reply.status(400).send({ error: 'Missing token' })

    const tokenHash = hashToken(rawToken)
    const record = await fastify.db.magicLinkToken.findUnique({ where: { tokenHash } })

    if (!record) return reply.status(401).send({ error: 'Invalid or expired token' })
    if (record.used) return reply.status(400).send({ error: 'Token already used' })
    if (record.expiresAt < new Date()) return reply.status(401).send({ error: 'Token expired' })

    // Single-use: mark immediately so concurrent clicks fail
    await fastify.db.magicLinkToken.update({ where: { tokenHash }, data: { used: true } })

    // Find or create a user for this email
    let user = await fastify.db.user.findUnique({ where: { email: record.email } })
    if (!user) {
      const deviceUser = request.deviceUser
      if (deviceUser) {
        // Link email to the anonymous device user
        user = await fastify.db.user.update({
          where: { id: deviceUser.id },
          data: { email: record.email },
        })
      } else {
        user = await fastify.db.user.create({
          data: { email: record.email, deviceId: `email-${randomUUID()}` },
        })
      }
    }

    const cfg = getConfig()
    const accessToken = fastify.jwt.sign(
      { sub: user.id, email: user.email, deviceId: user.deviceId },
      { expiresIn: cfg.JWT_EXPIRES_IN }
    )

    const rawRefresh = generateToken(64)
    const refreshHash = hashToken(rawRefresh)
    const refreshExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)

    await fastify.db.refreshToken.create({
      data: { tokenHash: refreshHash, userId: user.id, expiresAt: refreshExpiresAt },
    })

    return reply.status(200).send({ accessToken, refreshToken: rawRefresh })
  })

  // POST /auth/refresh — rotate refresh token, issue new JWT
  fastify.post('/auth/refresh', async (request, reply) => {
    const parsed = refreshBody.safeParse(request.body)
    if (!parsed.success) return reply.status(400).send({ error: 'refreshToken is required' })

    const { refreshToken: rawRefresh } = parsed.data
    const tokenHash = hashToken(rawRefresh)
    const record = await fastify.db.refreshToken.findUnique({ where: { tokenHash } })

    if (!record) return reply.status(401).send({ error: 'Invalid refresh token' })
    if (record.revoked) return reply.status(401).send({ error: 'Refresh token revoked' })
    if (record.expiresAt < new Date()) return reply.status(401).send({ error: 'Refresh token expired' })

    // Invalidate old token immediately (rotation)
    await fastify.db.refreshToken.update({ where: { tokenHash }, data: { revoked: true } })

    const user = await fastify.db.user.findUnique({ where: { id: record.userId } })
    if (!user) return reply.status(401).send({ error: 'User not found' })

    const cfg = getConfig()
    const accessToken = fastify.jwt.sign(
      { sub: user.id, email: user.email, deviceId: user.deviceId },
      { expiresIn: cfg.JWT_EXPIRES_IN }
    )

    const newRaw = generateToken(64)
    const newHash = hashToken(newRaw)
    const newExpiry = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)

    await fastify.db.refreshToken.create({
      data: { tokenHash: newHash, userId: user.id, expiresAt: newExpiry },
    })

    return reply.status(200).send({ accessToken, refreshToken: newRaw })
  })
}

export default authRoutes
