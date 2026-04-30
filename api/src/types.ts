import '@fastify/jwt'
import { User } from '@prisma/client'

declare module '@fastify/jwt' {
  interface FastifyJWT {
    payload: { sub: string; email: string | null; deviceId: string }
    user: { sub: string; email: string | null; deviceId: string }
  }
}

declare module 'fastify' {
  interface FastifyRequest {
    deviceUser?: User
  }
}
