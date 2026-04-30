import './types' // side-effect: augments Fastify and @fastify/jwt types
import Fastify from 'fastify'
import jwt from '@fastify/jwt'

import dbPlugin from './plugins/db'
import authPlugin from './plugins/auth'
import rateLimitPlugin from './plugins/rateLimit'
import corsPlugin from './plugins/cors'

import healthRoutes from './routes/health'
import authRoutes from './routes/auth'
import userRoutes from './routes/users'
import entitlementRoutes from './routes/entitlements'
import iapRoutes from './routes/iap'
import webhookRoutes from './routes/webhooks'
import storageRoutes from './routes/storage'

import deviceStubs from './routes/stubs/devices'
import networkStubs from './routes/stubs/networks'
import speedTestStubs from './routes/stubs/speedTests'
import alertStubs from './routes/stubs/alerts'
import blockGuideStubs from './routes/stubs/blockGuides'

import { getConfig } from './config'

export async function buildApp() {
  const cfg = getConfig()

  const fastify = Fastify({
    logger: cfg.NODE_ENV === 'test' ? false : { level: 'info' },
  })

  // JWT must be registered before authPlugin (which adds the authenticate decorator)
  await fastify.register(jwt, { secret: cfg.JWT_SECRET })

  // Core plugins
  await fastify.register(corsPlugin)
  await fastify.register(rateLimitPlugin)
  await fastify.register(dbPlugin)
  await fastify.register(authPlugin)

  // Fully implemented routes
  await fastify.register(healthRoutes)
  await fastify.register(authRoutes)
  await fastify.register(userRoutes)
  await fastify.register(entitlementRoutes)
  await fastify.register(iapRoutes)
  await fastify.register(webhookRoutes)
  await fastify.register(storageRoutes)

  // Stub routes (implemented in MS2 / MS3)
  await fastify.register(deviceStubs)
  await fastify.register(networkStubs)
  await fastify.register(speedTestStubs)
  await fastify.register(alertStubs)
  await fastify.register(blockGuideStubs)

  return fastify
}

// Only start the HTTP server when this file is run directly
if (require.main === module) {
  buildApp()
    .then((app) => {
      const cfg = getConfig()
      app.listen({ port: cfg.PORT, host: '0.0.0.0' }, (err, address) => {
        if (err) {
          app.log.error(err)
          process.exit(1)
        }
        app.log.info(`Veloxa API running at ${address}`)
      })
    })
    .catch((err) => {
      console.error(err)
      process.exit(1)
    })
}
