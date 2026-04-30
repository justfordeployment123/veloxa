import { FastifyPluginAsync } from 'fastify'
import { randomUUID } from 'crypto'
import { uploadFile, getSignedDownloadUrl } from '../lib/r2'
import { getConfig } from '../config'

const storageRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.post(
    '/storage/test-upload',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const cfg = getConfig()
      if (!cfg.R2_ACCESS_KEY_ID) {
        return reply.status(503).send({ error: 'R2 storage is not configured' })
      }

      const key = `test/${randomUUID()}.txt`
      const content = `Veloxa R2 test — ${new Date().toISOString()}`
      await uploadFile(key, Buffer.from(content, 'utf-8'), 'text/plain')
      const signedUrl = await getSignedDownloadUrl(key, 3600)

      return { key, signedUrl, expiresIn: 3600 }
    }
  )
}

export default storageRoutes
