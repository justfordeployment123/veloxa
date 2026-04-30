import { FastifyPluginAsync } from 'fastify'

const alertStubs: FastifyPluginAsync = async (fastify) => {
  fastify.get('/alerts', async () => ({ status: 'not_implemented' }))
}

export default alertStubs
