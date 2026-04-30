import { FastifyPluginAsync } from 'fastify'

const networkStubs: FastifyPluginAsync = async (fastify) => {
  fastify.get('/networks', async () => ({ status: 'not_implemented' }))
}

export default networkStubs
