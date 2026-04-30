import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { getConfig } from '../config'

let _client: S3Client | null = null

function getClient(): S3Client {
  if (!_client) {
    const cfg = getConfig()
    _client = new S3Client({
      region: 'auto',
      endpoint: `https://${cfg.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: cfg.R2_ACCESS_KEY_ID,
        secretAccessKey: cfg.R2_SECRET_ACCESS_KEY,
      },
    })
  }
  return _client
}

export async function uploadFile(key: string, body: Buffer, contentType: string): Promise<void> {
  const cfg = getConfig()
  await getClient().send(
    new PutObjectCommand({ Bucket: cfg.R2_BUCKET_NAME, Key: key, Body: body, ContentType: contentType })
  )
}

export async function getSignedDownloadUrl(key: string, expiresInSeconds = 3600): Promise<string> {
  const cfg = getConfig()
  return getSignedUrl(
    getClient(),
    new GetObjectCommand({ Bucket: cfg.R2_BUCKET_NAME, Key: key }),
    { expiresIn: expiresInSeconds }
  )
}

export async function getSignedUploadUrl(key: string, expiresInSeconds = 900): Promise<string> {
  const cfg = getConfig()
  return getSignedUrl(
    getClient(),
    new PutObjectCommand({ Bucket: cfg.R2_BUCKET_NAME, Key: key }),
    { expiresIn: expiresInSeconds }
  )
}
