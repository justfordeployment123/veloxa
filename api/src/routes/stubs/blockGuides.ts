import { FastifyPluginAsync } from 'fastify'

const blockGuideStubs: FastifyPluginAsync = async (fastify) => {
  fastify.get('/block-guides', async () => ({ status: 'not_implemented' }))
  fastify.get('/block-guides/:vendorId', async () => ({ status: 'not_implemented' }))
}

export default blockGuideStubs
