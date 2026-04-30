import { z } from 'zod'

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(1),
  JWT_REFRESH_SECRET: z.string().default(''),
  JWT_EXPIRES_IN: z.string().default('15m'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('30d'),
  PORT: z.coerce.number().default(3001),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  API_BASE_URL: z.string().default('http://localhost:3001'),

  RESEND_API_KEY: z.string().default(''),
  RESEND_FROM_EMAIL: z.string().default('noreply@veloxa.app'),

  APPLE_KEY_ID: z.string().default(''),
  APPLE_ISSUER_ID: z.string().default(''),
  APPLE_PRIVATE_KEY: z.string().default(''),
  APPLE_BUNDLE_ID: z.string().default('app.veloxa'),

  GOOGLE_SERVICE_ACCOUNT_JSON: z.string().default(''),
  GOOGLE_PACKAGE_NAME: z.string().default('app.veloxa'),
  GOOGLE_PUBSUB_TOKEN: z.string().default(''),

  R2_ACCOUNT_ID: z.string().default(''),
  R2_ACCESS_KEY_ID: z.string().default(''),
  R2_SECRET_ACCESS_KEY: z.string().default(''),
  R2_BUCKET_NAME: z.string().default('veloxa-exports'),
  R2_PUBLIC_URL: z.string().default(''),

  CORS_ORIGIN: z.string().default('*'),
  RATE_LIMIT_MAX: z.coerce.number().default(100),
  RATE_LIMIT_WINDOW: z.coerce.number().default(60000),
})

export type Config = z.infer<typeof envSchema>

let _config: Config | undefined

export function getConfig(): Config {
  if (_config) return _config

  const result = envSchema.safeParse(process.env)
  if (!result.success) {
    const fields = result.error.flatten().fieldErrors
    const lines = Object.entries(fields)
      .map(([k, v]) => `  ${k}: ${v?.join(', ')}`)
      .join('\n')
    console.error(`Invalid environment variables:\n${lines}`)
    process.exit(1)
  }

  _config = result.data
  return _config
}

export function resetConfig() {
  _config = undefined
}
