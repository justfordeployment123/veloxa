import { Resend } from 'resend'
import { getConfig } from '../config'

let _resend: Resend | null = null

function getResend(): Resend {
  if (!_resend) {
    _resend = new Resend(getConfig().RESEND_API_KEY)
  }
  return _resend
}

function magicLinkHtml(url: string): string {
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Your Veloxa login link</title></head>
<body style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:24px;">
  <h1 style="font-size:22px;color:#0a0a0a;">Log in to Veloxa</h1>
  <p style="color:#444;font-size:16px;">Click the button below to sign in. This link expires in <strong>15 minutes</strong>.</p>
  <a href="${url}" style="display:inline-block;margin:24px 0;padding:14px 28px;background:#6366f1;color:#fff;text-decoration:none;border-radius:8px;font-weight:600;">Log in to Veloxa</a>
  <p style="color:#888;font-size:14px;">If you didn't request this, you can safely ignore this email.</p>
  <hr style="border:none;border-top:1px solid #eee;margin:24px 0;">
  <p style="color:#bbb;font-size:12px;">Or copy this URL into your browser:<br>${url}</p>
</body>
</html>`
}

export async function sendMagicLink(email: string, magicLinkUrl: string): Promise<void> {
  const cfg = getConfig()
  await getResend().emails.send({
    from: cfg.RESEND_FROM_EMAIL,
    to: email,
    subject: 'Your Veloxa login link',
    html: magicLinkHtml(magicLinkUrl),
    text: `Log in to Veloxa: ${magicLinkUrl}\n\nThis link expires in 15 minutes.\n\nIf you didn't request this, ignore this email.`,
  })
}
