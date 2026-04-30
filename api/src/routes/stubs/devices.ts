import { FastifyPluginAsync } from 'fastify'

const deviceStubs: FastifyPluginAsync = async (fastify) => {
  fastify.get('/devices', async () => ({ status: 'not_implemented' }))
  fastify.post('/devices/scan', async () => ({ status: 'not_implemented' }))
}

export default deviceStubs
