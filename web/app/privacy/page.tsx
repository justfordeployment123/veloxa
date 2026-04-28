import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy — Veloxa',
  description: 'Veloxa Privacy Policy. What data we collect, why, and how we protect it.',
}

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-orb page-orb-1" />
        <div className="page-orb page-orb-2" />
        <div className="page-grid-bg" />
        <div className="page-hero-inner">
          <div className="eyebrow">Privacy</div>
          <h1 className="page-title">
            Your data,{' '}
            <span className="grad-shimmer">your business.</span>
          </h1>
          <p className="page-lead">
            We built Veloxa to tell you what&apos;s happening on your network. Not to spy on you. Here&apos;s exactly what we collect, why, and what we don&apos;t do with it.
          </p>
          <div className="page-meta">Last updated: April 18, 2026 · Effective immediately</div>

          <div className="page-stats">
            <div className="page-stat"><div className="num tnum">0</div><div className="label">Data sold</div></div>
            <div className="page-stat"><div className="num tnum">AES-256</div><div className="label">At rest</div></div>
            <div className="page-stat"><div className="num tnum">TLS 1.3</div><div className="label">In transit</div></div>
            <div className="page-stat"><div className="num tnum">30d</div><div className="label">Deletion SLA</div></div>
          </div>
        </div>
      </section>

      <div className="page-body">
        <aside className="toc toc-pro">
          <div className="toc-label">On this page</div>
          {[
            ['#s1', '01', 'Who we are'],
            ['#s2', '02', 'What we collect'],
            ['#s3', '03', 'How we use it'],
            ['#s4', '04', 'What we don\'t do'],
            ['#s5', '05', 'Data sharing'],
            ['#s6', '06', 'Advertising ID'],
            ['#s7', '07', 'Data retention'],
            ['#s8', '08', 'Your rights'],
            ['#s9', '09', 'Children'],
            ['#s10', '10', 'Security'],
            ['#s11', '11', 'UAE & GDPR'],
            ['#s12', '12', 'Changes'],
            ['#contact', '13', 'Contact'],
          ].map(([href, num, label]) => (
            <a key={href} href={href}><span className="num">{num}</span>{label}</a>
          ))}
        </aside>

        <div className="content">
          <div className="tldr tldr-pro">
            <div className="tldr-label">The short version</div>
            <div className="tldr-grid">
              {[
                { yes: true, text: 'Free tier: all data stays on your device' },
                { yes: true, text: 'We never read your internet traffic' },
                { yes: true, text: 'You can export or delete your data anytime' },
                { yes: true, text: 'We follow UAE PDPL, GDPR, and CCPA' },
                { yes: false, text: 'We never sell your personal data' },
                { yes: false, text: 'We never read your messages or browsing history' },
                { yes: false, text: 'No advertising on the platform — no ad targeting' },
                { yes: false, text: 'No third-party analytics SDKs in the free tier' },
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

          <h2 id="s1"><span className="num">01</span>Who we are</h2>
          <p>Corelink Solutions FZE, incorporated in the Ajman Free Zone, United Arab Emirates (&ldquo;we,&rdquo; &ldquo;us,&rdquo; &ldquo;our&rdquo;). For EU/UK users, we act as the data controller for personal data processed in connection with Veloxa.</p>
          <p>Contact: <a href="mailto:privacy@veloxa.app">privacy@veloxa.app</a></p>

          <h2 id="s2"><span className="num">02</span>What we collect</h2>

          <h3 style={{ fontSize: 16, fontWeight: 700, margin: '24px 0 12px' }}>Free tier (no account)</h3>
          <p className="muted">
            • Speed test results (download, upload, ping, jitter, loss) — stored only on your device.<br />
            • Local network metadata: device IP addresses, MAC address prefixes (vendor lookup only), device types — stored only on your device.<br />
            • App version, OS version, device model — used for crash reporting only, not linked to any identifier.<br />
            • Anonymous crash logs via Sentry — no personal data, no network data included.
          </p>

          <h3 style={{ fontSize: 16, fontWeight: 700, margin: '24px 0 12px' }}>Paid plans (account required)</h3>
          <p className="muted">
            • Everything above, plus:<br />
            • Email address (for authentication and billing notifications).<br />
            • Name (optional — used for in-app greeting).<br />
            • Speed test history synced to our servers (encrypted, AES-256).<br />
            • Device profiles (OS version, device model, Veloxa app version) linked to your account.<br />
            • Subscription status (plan, expiry date) from Apple or Google IAP.<br />
            • Country code derived from IP at login time (for regional pricing; we don&apos;t store your IP).
          </p>

          <h3 style={{ fontSize: 16, fontWeight: 700, margin: '24px 0 12px' }}>When you contact support</h3>
          <p className="muted">
            • Name, email, and the contents of your message.<br />
            • Diagnostic logs you choose to attach (these may include app version, OS, and anonymized speed test results).
          </p>

          <h2 id="s3"><span className="num">03</span>How we use it</h2>
          <div className="data-table">
            {[
              { data: 'Speed test results', purpose: 'Show you your history; regional benchmarks (anonymized)', basis: 'Contract / Legitimate interest' },
              { data: 'Email address', purpose: 'Account authentication; billing notifications; product updates (opt-in only)', basis: 'Contract' },
              { data: 'Crash logs', purpose: 'Fix bugs and improve stability', basis: 'Legitimate interest' },
              { data: 'Device model + OS', purpose: 'Optimize the app for your hardware', basis: 'Legitimate interest' },
              { data: 'Subscription status', purpose: 'Unlock features you\'ve paid for', basis: 'Contract' },
              { data: 'Marketing opt-in email', purpose: 'Product updates, new features, tips (unsubscribe anytime)', basis: 'Consent' },
            ].map((row, i) => (
              <div key={i} className="data-table-row" style={{ display: 'grid', gridTemplateColumns: '1.2fr 2fr 1fr', gap: 16, alignItems: 'start', borderTop: i === 0 ? 'none' : undefined }}>
                <div style={{ fontWeight: 600, color: 'var(--text)' }}>{row.data}</div>
                <div style={{ color: 'var(--muted)', lineHeight: 1.55, fontSize: 13 }}>{row.purpose}</div>
                <div style={{ color: 'var(--cyan)', fontSize: 11, fontFamily: 'var(--font-mono, monospace)', letterSpacing: '0.05em' }}>{row.basis}</div>
              </div>
            ))}
          </div>

          <h2 id="s4"><span className="num">04</span>What we don&apos;t do</h2>
          <p className="muted">
            • We do not read, intercept, or log your internet traffic (websites visited, files downloaded, messages sent).<br />
            • We do not sell your personal data to anyone, ever.<br />
            • We do not serve ads inside Veloxa.<br />
            • We do not track your location beyond country-level for regional pricing.<br />
            • We do not build advertising profiles about you.<br />
            • We do not share your data with your ISP.
          </p>

          <h2 id="s5"><span className="num">05</span>Data sharing</h2>
          <p>We share data with a small number of sub-processors to operate the service:</p>
          <p className="muted">
            • <strong style={{ color: 'var(--text)' }}>Sentry</strong> — anonymous crash reporting. No personal data.<br />
            • <strong style={{ color: 'var(--text)' }}>Resend</strong> — transactional email delivery (billing receipts, trial reminders). They receive your email address for delivery only.<br />
            • <strong style={{ color: 'var(--text)' }}>Cloudflare R2</strong> — file storage for data exports. Encrypted at rest.<br />
            • <strong style={{ color: 'var(--text)' }}>Neon / Railway</strong> — managed Postgres database hosting. All data encrypted at rest.<br />
            • <strong style={{ color: 'var(--text)' }}>Apple / Google</strong> — process subscription payments and provide IAP receipts. We never see your payment details.
          </p>
          <p>All sub-processors are contractually bound to process data only as instructed by us and to maintain appropriate security standards.</p>

          <h2 id="s6"><span className="num">06</span>Advertising ID (IDFA / GAID)</h2>
          <p>We do not use your Advertising ID for advertising purposes. On iOS, we request App Tracking Transparency (ATT) consent only if you enable a feature that requires it (e.g., regional benchmarking). You can deny this request with no loss of core functionality.</p>
          <p>On Android, we do not request the Advertising ID at all.</p>

          <h2 id="s7"><span className="num">07</span>Data retention</h2>
          <p className="muted">
            • Free tier device data: never sent to us; stays until you uninstall the app.<br />
            • Pro account data: retained while your account is active + 30 days after deletion.<br />
            • Support emails: 2 years from last contact.<br />
            • Anonymized analytics (aggregated speed benchmarks): indefinitely.
          </p>
          <p>When you delete your account, we initiate deletion within 7 days and complete it within 30 days, except where we&apos;re legally required to retain billing records (typically 5–7 years for tax purposes).</p>

          <h2 id="s8"><span className="num">08</span>Your rights</h2>
          <p>Depending on where you live, you have the right to:</p>
          <p className="muted">
            • <strong style={{ color: 'var(--text)' }}>Access</strong> — request a copy of the personal data we hold about you.<br />
            • <strong style={{ color: 'var(--text)' }}>Rectification</strong> — correct inaccurate data.<br />
            • <strong style={{ color: 'var(--text)' }}>Deletion</strong> — ask us to delete your account and associated data.<br />
            • <strong style={{ color: 'var(--text)' }}>Export</strong> — download all your data in JSON format from within the app.<br />
            • <strong style={{ color: 'var(--text)' }}>Opt-out</strong> — unsubscribe from marketing emails at any time (link in every email).<br />
            • <strong style={{ color: 'var(--text)' }}>Objection</strong> — object to processing based on legitimate interest.
          </p>
          <p>To exercise any of these rights, email <a href="mailto:privacy@veloxa.app">privacy@veloxa.app</a>. We respond within 30 days.</p>

          <h2 id="s9"><span className="num">09</span>Children</h2>
          <p>Veloxa is not directed at children under 13. We do not knowingly collect personal data from children. If we discover that we have inadvertently collected data from a child, we will delete it promptly. Contact us at <a href="mailto:privacy@veloxa.app">privacy@veloxa.app</a> if you believe this has occurred.</p>

          <h2 id="s10"><span className="num">10</span>Security</h2>
          <p className="muted">
            • Passwords hashed with Argon2id (no plaintext storage).<br />
            • All data in transit encrypted with TLS 1.3.<br />
            • Speed history encrypted at rest with AES-256.<br />
            • Session tokens stored as SHA-256 hashes server-side.<br />
            • 2FA (TOTP) available for all accounts; mandatory for admin roles.<br />
            • No payment data stored — all payments processed by Apple/Google/Stripe.
          </p>
          <p>If you discover a security vulnerability, please email <a href="mailto:security@veloxa.app">security@veloxa.app</a>. We respond within 48 hours.</p>

          <h2 id="s11"><span className="num">11</span>UAE PDPL, GDPR, and CCPA</h2>
          <p>We comply with the UAE Personal Data Protection Law (PDPL Federal Decree-Law No. 45 of 2021), the EU General Data Protection Regulation (GDPR), and the California Consumer Privacy Act (CCPA).</p>
          <p>For EU/EEA residents: the legal basis for processing personal data is contract performance (subscription), consent (marketing), and legitimate interest (crash analytics, fraud prevention).</p>
          <p>For California residents: we do not sell personal data. You have the right to know, delete, and opt-out. To exercise CCPA rights, email <a href="mailto:privacy@veloxa.app">privacy@veloxa.app</a>.</p>

          <h2 id="s12"><span className="num">12</span>Changes to this policy</h2>
          <p>We&apos;ll notify you of material changes via email (if you have an account) and by updating this page with a new effective date. Continued use after the effective date means you accept the changes.</p>

          <div className="contact-card contact-card-pro" id="contact">
            <h3>Privacy questions?</h3>
            <p>Our data protection contact is available for any privacy-related questions or requests.</p>
            <div className="contact-lines">
              <div><span className="label">Privacy</span><a href="mailto:privacy@veloxa.app">privacy@veloxa.app</a></div>
              <div><span className="label">Security</span><a href="mailto:security@veloxa.app">security@veloxa.app</a></div>
              <div><span className="label">Post</span><span style={{ color: 'var(--muted)' }}>Corelink Solutions FZE · Ajman Free Zone · UAE</span></div>
            </div>
          </div>

          <div className="legal-nav">
            <Link href="/terms">Terms of Service</Link>
            <Link href="/pricing">Subscription Policy</Link>
            <Link href="/cookies">Cookie Policy</Link>
            <Link href="/support">Support</Link>
          </div>
        </div>
      </div>
    </>
  )
}
