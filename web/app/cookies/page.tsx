import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Cookie Policy — Veloxa',
  description: 'Veloxa Cookie Policy. What cookies we use and why.',
}

const cookies = [
  { name: 'veloxa_admin', purpose: 'Admin session authentication token (hashed). Required for admin panel login.', cat: 'Essential', dur: '30 days' },
  { name: 'veloxa_csrf', purpose: 'Cross-site request forgery protection token. Ensures form submissions are legitimate.', cat: 'Essential', dur: 'Session' },
  { name: '__cf_bm', purpose: 'Cloudflare Bot Management cookie. Distinguishes humans from bots for security.', cat: 'Essential', dur: '30 min' },
  { name: '_ga', purpose: 'Google Analytics visitor tracking. Used only on the public marketing site (veloxa.app), not in the app.', cat: 'Analytics', dur: '2 years' },
  { name: '_ga_*', purpose: 'Google Analytics session data. Tracks pages visited on the marketing site.', cat: 'Analytics', dur: '2 years' },
  { name: 'sentry-sc', purpose: 'Sentry error tracking session. Helps us correlate crash reports with browser sessions.', cat: 'Analytics', dur: 'Session' },
]

const catColors: Record<string, string> = {
  Essential: 'var(--cyan)',
  Analytics: 'var(--violet)',
  Marketing: 'var(--amber)',
}

export default function CookiesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-orb page-orb-1" />
        <div className="page-orb page-orb-2" />
        <div className="page-grid-bg" />
        <div className="page-hero-inner">
          <div className="eyebrow">Legal</div>
          <h1 className="page-title">
            Cookie{' '}
            <span className="grad-shimmer">Policy.</span>
          </h1>
          <p className="page-lead">
            Most cookies here are essential for the site to work. We don&apos;t use advertising cookies. Here&apos;s the full list.
          </p>
          <div className="page-meta">Last updated: April 18, 2026 · Effective immediately</div>
        </div>
      </section>

      <div className="page-body-narrow">
        <div className="tldr tldr-pro">
          <div className="tldr-label">The short version</div>
          <div className="tldr-grid">
            {[
              { yes: true, text: 'Essential cookies required for login and security' },
              { yes: true, text: 'Analytics only on the public marketing site' },
              { yes: true, text: 'You can opt out of analytics cookies' },
              { yes: true, text: 'The mobile app itself doesn\'t use browser cookies' },
              { yes: false, text: 'No advertising or targeting cookies' },
              { yes: false, text: 'No third-party social media tracking pixels' },
              { yes: false, text: 'No cookies in the iOS or Android app' },
              { yes: false, text: 'No cookie data ever sold' },
            ].map((item, i) => (
              <div key={i} className={`tldr-item ${item.yes ? 'yes' : 'no'}`}>
                <svg width="16" height="16" style={{ flexShrink: 0, marginTop: 2, color: item.yes ? 'var(--mint)' : 'var(--muted2)' }}>
                  <use href={item.yes ? '#ei-check' : '#ei-cross'} />
                </svg>
                {item.text}
              </div>
            ))}
          </div>
        </div>

        <div className="section-head-pro">
          <span className="eyebrow-mono">01</span>
          <h2>What is a cookie?</h2>
        </div>
        <p style={{ color: 'var(--text)', fontSize: 15, lineHeight: 1.7, marginBottom: 14 }}>A cookie is a small text file stored on your device by your browser when you visit a website. Cookies let websites remember things — like whether you&apos;re logged in — across page loads and visits.</p>
        <p style={{ color: 'var(--text)', fontSize: 15, lineHeight: 1.7, marginBottom: 14 }}>Veloxa uses cookies only on our websites (veloxa.app and admin.veloxa.app). The iOS and Android apps do not use browser cookies.</p>

        <div className="section-head-pro">
          <span className="eyebrow-mono">02</span>
          <h2>Cookie categories</h2>
        </div>
        <p style={{ color: 'var(--text)', fontSize: 15, lineHeight: 1.7, marginBottom: 14 }}>We use three types of cookies:</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, margin: '8px 0 14px' }} className="cookie-cats-resp">
          {[
            { label: 'Essential', color: 'var(--cyan)', desc: "Required for the site to work. Can't be turned off without breaking core functionality (e.g., login)." },
            { label: 'Analytics', color: 'var(--violet)', desc: 'Help us understand how visitors use the site so we can improve it. No personal data shared with ad networks.' },
            { label: 'Marketing', color: 'var(--amber)', desc: 'We currently use zero marketing cookies. Listed for transparency in case we add them in future.' },
          ].map((c) => (
            <div key={c.label} className="glass-card" style={{ padding: 18 }}>
              <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: c.color, fontWeight: 700, marginBottom: 8 }}>{c.label}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.55 }}>{c.desc}</div>
            </div>
          ))}
        </div>

        <div className="section-head-pro">
          <span className="eyebrow-mono">03</span>
          <h2>Cookies we use</h2>
        </div>

        <div className="data-table">
          <div className="data-table-head" style={{ display: 'grid', gridTemplateColumns: '1.2fr 2fr 100px 100px', gap: 16 }}>
            <div>Name</div><div>Purpose</div><div>Category</div><div>Duration</div>
          </div>
          {cookies.map((c, i) => (
            <div key={i} className="data-table-row" style={{ display: 'grid', gridTemplateColumns: '1.2fr 2fr 100px 100px', gap: 16, alignItems: 'start' }}>
              <div style={{ fontWeight: 600, fontFamily: 'var(--font-mono, monospace)', fontSize: 12 }}>{c.name}</div>
              <div style={{ color: 'var(--muted)', fontSize: 12, lineHeight: 1.55 }}>{c.purpose}</div>
              <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 10, letterSpacing: '0.08em', fontWeight: 600, textTransform: 'uppercase', color: catColors[c.cat] }}>{c.cat}</div>
              <div style={{ color: 'var(--muted)', fontFamily: 'var(--font-mono, monospace)', fontSize: 11 }}>{c.dur}</div>
            </div>
          ))}
        </div>

        <div className="section-head-pro">
          <span className="eyebrow-mono">04</span>
          <h2>How to control cookies</h2>
        </div>
        <p style={{ color: 'var(--text)', fontSize: 15, lineHeight: 1.7, marginBottom: 14 }}>You can control cookies in several ways:</p>
        <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: 1.7, marginBottom: 14 }}>
          • <strong style={{ color: 'var(--text)' }}>Browser settings</strong> — all modern browsers let you block or delete cookies. Blocking essential cookies will break login functionality on admin.veloxa.app.<br />
          • <strong style={{ color: 'var(--text)' }}>Analytics opt-out</strong> — install the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics Opt-out Browser Add-on</a> to block GA tracking across all sites.<br />
          • <strong style={{ color: 'var(--text)' }}>Cookie consent banner</strong> — on first visit to veloxa.app, you&apos;ll see a consent banner. Dismiss it to accept only essential cookies, or configure your preferences.
        </p>

        <div className="highlight-box">
          <strong>For the mobile app:</strong> The Veloxa iOS and Android apps use local device storage (not browser cookies) for session management. These are controlled through your device Settings → Apps → Veloxa → Clear Data, or by uninstalling the app.
        </div>

        <div className="section-head-pro">
          <span className="eyebrow-mono">05</span>
          <h2>Changes to this policy</h2>
        </div>
        <p style={{ color: 'var(--text)', fontSize: 15, lineHeight: 1.7, marginBottom: 14 }}>If we add or change cookies, we&apos;ll update this page and the effective date. Material changes (like adding marketing cookies for the first time) will be announced via the consent banner on the site.</p>

        <div className="contact-card contact-card-pro">
          <h3>Questions about cookies?</h3>
          <p>We&apos;re happy to explain any cookie in more detail.</p>
          <div className="contact-lines">
            <div><span className="label">Privacy</span><a href="mailto:privacy@veloxa.app">privacy@veloxa.app</a></div>
            <div><span className="label">Post</span><span style={{ color: 'var(--muted)' }}>Corelink Solutions FZE · Ajman Free Zone · UAE</span></div>
          </div>
        </div>

        <div className="legal-nav">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/pricing">Subscription Policy</Link>
          <Link href="/support">Support</Link>
        </div>

        <style>{`
          @media(max-width:780px){.cookie-cats-resp{grid-template-columns:1fr!important}}
        `}</style>
      </div>
    </>
  )
}
