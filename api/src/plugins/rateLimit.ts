import fp from 'fastify-plugin'
import { FastifyPluginAsync } from 'fastify'
import rateLimit from '@fastify/rate-limit'
import { getConfig } from '../config'

const rateLimitPlugin: FastifyPluginAsync = fp(async (fastify) => {
  const cfg = getConfig()
  await fastify.register(rateLimit, {
    max: cfg.RATE_LIMIT_MAX,
    timeWindow: cfg.RATE_LIMIT_WINDOW,
  })
})

export default rateLimitPlugin
