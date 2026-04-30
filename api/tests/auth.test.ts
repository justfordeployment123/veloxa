import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { buildApp } from '../src/server'
import type { FastifyInstance } from 'fastify'

describe('Auth routes', () => {
  let app: FastifyInstance

  beforeAll(async () => {
    app = await buildApp()
    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  describe('POST /auth/magic-link', () => {
    it('accepts a valid email and returns 200', async () => {
      const res = await app.inject({
        method: 'POST',
        url: '/auth/magic-link',
        payload: { email: 'test@example.com' },
      })
      expect(res.statusCode).toBe(200)
      const body = JSON.parse(res.body)
      expect(body.message).toBeDefined()
    })

    it('rejects an invalid email with 400', async () => {
      const res = await app.inject({
        method: 'POST',
        url: '/auth/magic-link',
        payload: { email: 'not-an-email' },
      })
      expect(res.statusCode).toBe(400)
    })

    it('rejects a missing body with 400', async () => {
      const res = await app.inject({
        method: 'POST',
        url: '/auth/magic-link',
        payload: {},
      })
      expect(res.statusCode).toBe(400)
    })
  })

  describe('GET /auth/verify', () => {
    it('returns 400 when no token is provided', async () => {
      const res = await app.inject({ method: 'GET', url: '/auth/verify' })
      expect(res.statusCode).toBe(400)
    })

    it('returns 401 for an invalid token', async () => {
      const res = await app.inject({
        method: 'GET',
        url: '/auth/verify?token=deadbeefdeadbeefdeadbeefdeadbeef',
      })
      expect(res.statusCode).toBe(401)
    })
  })

  describe('POST /auth/refresh', () => {
    it('returns 401 for an invalid refresh token', async () => {
      const res = await app.inject({
        method: 'POST',
        url: '/auth/refresh',
        payload: { refreshToken: 'not-a-real-token' },
      })
      expect(res.statusCode).toBe(401)
    })

    it('returns 400 when refreshToken is missing', async () => {
      const res = await app.inject({
        method: 'POST',
        url: '/auth/refresh',
        payload: {},
      })
      expect(res.statusCode).toBe(400)
    })
  })
})
