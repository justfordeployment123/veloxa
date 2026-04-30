import { FastifyPluginAsync } from 'fastify'

const speedTestStubs: FastifyPluginAsync = async (fastify) => {
  fastify.get('/speed-tests', async () => ({ status: 'not_implemented' }))
  fastify.post('/speed-tests', async () => ({ status: 'not_implemented' }))
}

export default speedTestStubs
