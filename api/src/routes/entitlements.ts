import { FastifyPluginAsync } from 'fastify'

const entitlementRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get(
    '/entitlements/me',
    { preHandler: [fastify.authenticate] },
    async (request) => {
      const { sub: userId } = request.user
      const entitlement = await fastify.db.entitlement.findFirst({
        where: { userId },
        orderBy: { createdAt: 'desc' },
      })
      if (!entitlement) {
        return { tier: 'free', expiresAt: null, source: null }
      }
      return { tier: entitlement.tier, expiresAt: entitlement.expiresAt, source: entitlement.source }
    }
  )
}

export default entitlementRoutes
