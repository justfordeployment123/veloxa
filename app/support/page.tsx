'use client'
import Link from 'next/link'
import { useState } from 'react'

const faqs = [
  {
    cat: 'Getting Started',
    q: 'Do I need an account to use Veloxa?',
    a: 'No. The Free tier works with zero account creation. Just install and tap "Run Speed Test." Your history stays on your device. You only need an account for paid plans (Pro, Business), which lets us sync your data across devices.',
  },
  {
    cat: 'Getting Started',
    q: 'Which devices does Veloxa support?',
    a: 'Veloxa runs on iPhone (iOS 15+) and Android phones (Android 9+). There is no desktop app — the speed test is designed for mobile connections, not Ethernet-connected laptops.',
  },
  {
    cat: 'Speed Test',
    q: 'Why does Veloxa show a different speed than my ISP\'s test?',
    a: 'ISP speed tests often route through CDN nodes close to their own infrastructure, which can inflate results. Veloxa uses independent servers and measures the real-world throughput your device can achieve. A 10–15% difference is normal.',
  },
  {
    cat: 'Speed Test',
    q: 'What is jitter and why does it matter?',
    a: 'Jitter is the variation in ping times over a short period. High jitter (>20ms) means your connection is inconsistent — you\'ll notice it as lag spikes in games or choppy video calls even when average ping looks fine.',
  },
  {
    cat: 'Watchdog',
    q: 'Why is Watchdog less accurate on iPhone?',
    a: 'iOS restricts apps from running in the background continuously for battery reasons. Watchdog on iPhone runs a scan when you open the app, not on a fixed cycle. On Android, we can run a background scan every 5 minutes. Neither platform lets us listen 24/7 — that\'s a hardware/OS limitation, not a Veloxa limitation.',
  },
  {
    cat: 'Watchdog',
    q: 'Can Veloxa block devices from my network?',
    a: 'No app can block a device — only your router can. Veloxa\'s Block Guide detects your router model and gives you a step-by-step walkthrough for blocking a device through your router\'s admin panel. It works for most major brands including TP-Link, Asus, Netgear, and Eero.',
  },
  {
    cat: 'Billing',
    q: 'When does the free trial charge me?',
    a: 'If you don\'t cancel during the 3-day trial, Apple or Google automatically charges you 24 hours before the trial ends. You\'ll get a reminder email from us on Day 3.',
  },
  {
    cat: 'Billing',
    q: 'How do I cancel my subscription?',
    a: 'On iPhone: Settings → your name → Subscriptions → Veloxa → Cancel. On Android: Google Play → Profile → Payments & subscriptions → Subscriptions → Veloxa → Cancel. Cancelling stops future charges but keeps you on Pro until the end of the current period.',
  },
  {
    cat: 'Privacy',
    q: 'Does Veloxa see my internet traffic?',
    a: 'No. Veloxa never sees what websites you visit, what you download, or any content on your network. We scan local network metadata (device IPs, MAC prefixes, signal strength) and measure speed by sending test packets to our own servers.',
  },
  {
    cat: 'Privacy',
    q: 'Is my speed test data stored on your servers?',
    a: 'Free users: speed test results are stored only on your device. Pro users: results are synced to our servers (encrypted) so you can access history across devices. We don\'t sell or share individual results. Aggregated anonymous data may be used for regional speed benchmarks.',
  },
]

export default function SupportPage() {
  const [open, setOpen] = useState<number | null>(null)
  const [activeTab, setActiveTab] = useState('All')

  const cats = ['All', ...Array.from(new Set(faqs.map((f) => f.cat)))]
  const filtered = activeTab === 'All' ? faqs : faqs.filter((f) => f.cat === activeTab)

  return (
    <>
      <section className="page-hero">
        <div className="page-orb page-orb-1" />
        <div className="page-orb page-orb-2" />
        <div className="page-grid-bg" />
        <div className="page-hero-inner">
          <div className="eyebrow">Help Center</div>
          <h1 className="page-title">
            How can we{' '}
            <span className="grad-shimmer">help?</span>
          </h1>
          <p className="page-lead">
            Find answers, learn how features work, or get in touch. We&apos;re a small team that takes support seriously.
          </p>

          <div className="page-stats">
            <div className="page-stat"><div className="num tnum">&lt;4h</div><div className="label">Chat reply</div></div>
            <div className="page-stat"><div className="num tnum">&lt;24h</div><div className="label">Email reply</div></div>
            <div className="page-stat"><div className="num tnum">24/7</div><div className="label">Docs access</div></div>
            <div className="page-stat"><div className="num tnum">99.9%</div><div className="label">Uptime</div></div>
          </div>
        </div>
      </section>

      <div className="page-body-narrow">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, margin: '24px 0 40px' }} className="contact-grid-resp">
          {[
            {
              icon: 'i-mail',
              title: 'Email Support',
              desc: 'For billing issues, account problems, and anything that needs a human.',
              link: 'support@veloxa.app',
              href: 'mailto:support@veloxa.app',
              response: '< 24h reply',
            },
            {
              icon: 'i-chat',
              title: 'In-App Chat',
              desc: 'Tap the chat icon inside the Veloxa app for real-time help from the team.',
              link: 'Open in app',
              href: '#',
              response: '< 4h during business hrs',
            },
            {
              icon: 'i-book',
              title: 'Documentation',
              desc: 'Detailed guides for every feature, platform differences, and router compatibility.',
              link: 'Browse docs →',
              href: '#',
              response: 'Available 24/7',
            },
          ].map((c) => (
            <a key={c.title} href={c.href} className="contact-tile">
              <div className="contact-tile-icon">
                <svg width="22" height="22" style={{ stroke: 'var(--cyan)', fill: 'none', strokeWidth: 1.8 }}><use href={`#${c.icon}`} /></svg>
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 700, letterSpacing: '-0.01em' }}>{c.title}</h3>
              <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, margin: 0, flex: 1 }}>{c.desc}</p>
              <div style={{ color: 'var(--cyan)', fontSize: 13, fontWeight: 600, fontFamily: 'var(--font-mono, monospace)' }}>{c.link}</div>
              <div style={{ fontSize: 10, color: 'var(--mint)', fontFamily: 'var(--font-mono, monospace)', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--mint)', boxShadow: '0 0 6px var(--mint)' }} />
                {c.response}
              </div>
            </a>
          ))}
        </div>

        <div className="status-strip">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span className="status-strip-dot" />
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>All Systems Operational</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>API, speed servers, and Watchdog all running normally</div>
            </div>
          </div>
          <a href="#" style={{ fontSize: 12, color: 'var(--cyan)', fontWeight: 600, fontFamily: 'var(--font-mono, monospace)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>View status page →</a>
        </div>

        <div className="section-head-pro">
          <span className="eyebrow-mono">FAQ</span>
          <h2>Frequently asked questions</h2>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', margin: '8px 0 24px' }}>
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setActiveTab(c)}
              className={`cat-chip ${activeTab === c ? 'active' : ''}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map((faq, i) => (
            <div
              key={`${activeTab}-${i}`}
              className={`faq-item ${open === i ? 'open' : ''}`}
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => setOpen(open === i ? null : i)}
                onKeyDown={(e) => e.key === 'Enter' && setOpen(open === i ? null : i)}
                className="faq-q"
              >
                <span>{faq.q}</span>
                <span className="faq-chev">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </div>
              {open === i && (
                <div className="faq-a">{faq.a}</div>
              )}
            </div>
          ))}
        </div>

        <div className="legal-nav">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/pricing">Subscription Policy</Link>
          <Link href="/cookies">Cookie Policy</Link>
        </div>

        <style>{`
          @media(max-width:800px){.contact-grid-resp{grid-template-columns:1fr!important}}
        `}</style>
      </div>
    </>
  )
}
