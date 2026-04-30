import fp from 'fastify-plugin'
import { FastifyPluginAsync } from 'fastify'
import cors from '@fastify/cors'
import { getConfig } from '../config'

const corsPlugin: FastifyPluginAsync = fp(async (fastify) => {
  const origin = getConfig().CORS_ORIGIN
  await fastify.register(cors, {
    origin: origin === '*' ? true : origin.split(',').map((o) => o.trim()),
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  })
})

export default corsPlugin
