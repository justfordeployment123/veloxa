import { FastifyPluginAsync } from 'fastify'

const userRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get(
    '/users/me',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const { sub: userId } = request.user
      const user = await fastify.db.user.findUnique({
        where: { id: userId },
        select: { id: true, email: true, deviceId: true, createdAt: true },
      })
      if (!user) return reply.status(404).send({ error: 'User not found' })
      return user
    }
  )
}

export default userRoutes
