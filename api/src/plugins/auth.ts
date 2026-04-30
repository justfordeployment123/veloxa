import fp from 'fastify-plugin'
import { FastifyPluginAsync, FastifyRequest, FastifyReply } from 'fastify'

declare module 'fastify' {
  interface FastifyInstance {
    authenticate: (request: FastifyRequest, reply: FastifyReply) => Promise<void>
  }
}

const authPlugin: FastifyPluginAsync = fp(async (fastify) => {
  // On every request, if X-Device-ID is present, auto-create the user record
  fastify.addHook('preHandler', async (request) => {
    const deviceId = request.headers['x-device-id'] as string | undefined
    if (!deviceId) return

    let user = await fastify.db.user.findUnique({ where: { deviceId } })
    if (!user) {
      user = await fastify.db.user.create({ data: { deviceId } })
    }
    request.deviceUser = user
  })

  // Decorator used as preHandler on protected routes
  fastify.decorate('authenticate', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      await request.jwtVerify()
    } catch (err) {
      reply.send(err)
    }
  })
})

export default authPlugin
