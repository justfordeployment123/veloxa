import fp from 'fastify-plugin'
import { FastifyPluginAsync } from 'fastify'
import { PrismaClient } from '@prisma/client'

declare module 'fastify' {
  interface FastifyInstance {
    db: PrismaClient
  }
}

const dbPlugin: FastifyPluginAsync = fp(async (fastify) => {
  const prisma = new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error'] : ['error'],
  })

  await prisma.$connect()
  fastify.decorate('db', prisma)

  fastify.addHook('onClose', async () => {
    await prisma.$disconnect()
  })
})

export default dbPlugin
