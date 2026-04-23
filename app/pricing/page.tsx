import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Pricing — Veloxa',
  description: 'Subscription Policy. Here\'s exactly how Veloxa\'s paid plans work — no fine print, no traps.',
}

const plans = [
  { name: 'Free', price: '$0', renews: 'Never', trial: 'N/A', trialYes: false },
  { name: 'Pro · Weekly', price: '$3.99', renews: 'Every 7 days', trial: '3 days free', trialYes: true },
  { name: 'Pro · Monthly', price: '$6.99', renews: 'Every month', trial: '3 days free', trialYes: true },
  { name: 'Pro · Annual', price: '$29.99', renews: 'Every 12 months', trial: '3 days free', trialYes: true },
  { name: 'Pro · Lifetime', price: '$79.99', renews: 'Never — pay once', trial: 'No trial', trialYes: false },
  { name: 'Business', price: '$49+/mo', renews: 'Annual contract', trial: '14 days free', trialYes: true },
]

const iosSteps = [
  { title: 'Open Settings on your device', desc: 'Not the Veloxa app — your iPhone\'s main Settings app.' },
  { title: 'Tap your name at the top, then "Subscriptions"', desc: 'This shows all your active Apple ID subscriptions.' },
  { title: 'Find "Veloxa" and tap it', desc: 'You\'ll see your current plan and renewal date.' },
  { title: 'Tap "Cancel Subscription"', desc: 'Confirm. You\'ll see the date your Pro access ends. Done.' },
]

const androidSteps = [
  { title: 'Open the Google Play Store app', desc: 'On the device where you subscribed.' },
  { title: 'Tap your profile icon → "Payments & subscriptions" → "Subscriptions"', desc: 'Lists every subscription linked to your Google account.' },
  { title: 'Tap "Veloxa"', desc: 'Then "Cancel subscription" at the bottom.' },
  { title: 'Pick a reason (optional) and confirm', desc: 'Your access continues until the billing period ends.' },
]

export default function PricingPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-orb page-orb-1" />
        <div className="page-orb page-orb-2" />
        <div className="page-grid-bg" />
        <div className="page-hero-inner">
          <div className="eyebrow">Subscription Policy</div>
          <h1 className="page-title">
            Paid plans,{' '}
            <span className="grad-shimmer">no surprises.</span>
          </h1>
          <p className="page-lead">
            Here&apos;s exactly how Veloxa&apos;s paid plans work — how you&apos;re billed, how trials convert, how to cancel, and how refunds get handled. No fine print, no traps.
          </p>
          <div className="page-meta">Last updated: April 18, 2026 · Effective immediately</div>

          <div className="page-stats">
            <div className="page-stat"><div className="num tnum">$0</div><div className="label">Free forever</div></div>
            <div className="page-stat"><div className="num tnum">3d</div><div className="label">Free trial</div></div>
            <div className="page-stat"><div className="num tnum">1-tap</div><div className="label">Cancel</div></div>
            <div className="page-stat"><div className="num tnum">∞</div><div className="label">Lifetime option</div></div>
          </div>
        </div>
      </section>

      <div className="page-body">
        <aside className="toc toc-pro">
          <div className="toc-label">On this page</div>
          {[
            ['#s1', '01', 'How subscriptions work'],
            ['#s2', '02', 'Plans & pricing'],
            ['#s3', '03', 'Free trials'],
            ['#s4', '04', 'Auto-renewal'],
            ['#s5', '05', 'Cancelling'],
            ['#s6', '06', 'Refunds'],
            ['#s7', '07', 'Lifetime plans'],
            ['#s8', '08', 'Business plans'],
            ['#s9', '09', 'Price changes'],
            ['#contact', '10', 'Contact'],
          ].map(([href, num, label]) => (
            <a key={href} href={href}>
              <span className="num">{num}</span>{label}
            </a>
          ))}
        </aside>

        <div className="content">
          <div className="tldr tldr-pro">
            <div className="tldr-label">The short version</div>
            <div className="tldr-grid">
              {[
                { yes: true, text: 'Try Pro free for 3 days — no charge if you cancel' },
                { yes: true, text: 'Cancel anytime in Apple ID or Google Play settings' },
                { yes: true, text: 'Cancelling keeps you Pro until the end of the period' },
                { yes: true, text: 'Lifetime is a one-time payment — no recurring charges' },
                { yes: false, text: 'Refunds go through Apple or Google, not us' },
                { yes: false, text: 'We don\'t offer pro-rated refunds mid-period' },
                { yes: false, text: 'No hidden fees, no surprise charges' },
                { yes: false, text: 'No data held hostage if you cancel' },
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

          <h2 id="s1"><span className="num">01</span>How subscriptions work</h2>
          <p>Veloxa&apos;s paid plans (Pro Weekly, Monthly, Annual, Lifetime) are sold through the Apple App Store on iOS and Google Play on Android. When you subscribe:</p>
          <p className="muted">• Apple or Google charges your card, not us.<br />
            • They handle taxes based on your region.<br />
            • We receive a notification that you&apos;re now a paid user, and unlock Pro features in your account.<br />
            • We see that you paid, but we never see your card number.</p>
          <p>Business plans are different — those are invoiced by Corelink Solutions FZE directly. See Section 8.</p>

          <h2 id="s2"><span className="num">02</span>Plans &amp; pricing</h2>
          <p>Prices in USD. Regional prices vary slightly because Apple and Google set local equivalents in your currency.</p>
          <div className="data-table">
            <div className="data-table-head" style={{ display: 'grid', gridTemplateColumns: '1fr 110px 110px 120px', gap: 16 }}>
              <div>Plan</div><div>Price</div><div>Renews</div><div>Free trial</div>
            </div>
            {plans.map((p) => (
              <div key={p.name} className="data-table-row" style={{ display: 'grid', gridTemplateColumns: '1fr 110px 110px 120px', gap: 16 }}>
                <div style={{ fontWeight: 600 }}>{p.name}</div>
                <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 13, color: 'var(--cyan)', fontVariantNumeric: 'tabular-nums' }}>{p.price}</div>
                <div style={{ color: 'var(--muted)', fontSize: 12 }}>{p.renews}</div>
                <div style={{ fontSize: 12, color: p.trialYes ? 'var(--mint)' : 'var(--muted2)', fontWeight: p.trialYes ? 600 : 400 }}>{p.trial}</div>
              </div>
            ))}
          </div>
          <p className="muted">VAT, sales tax, and GST are added at checkout based on your country. For UAE residents, that&apos;s 5% VAT. For EU residents, 19–25% depending on country.</p>

          <h2 id="s3"><span className="num">03</span>Free trials</h2>
          <p>Pro Weekly, Monthly, and Annual all come with a 3-day free trial on first-time signup. Here&apos;s exactly what happens:</p>
          <p className="muted">
            • <strong style={{ color: 'var(--text)' }}>Day 1:</strong> You start the trial. No charge. You get full Pro access.<br />
            • <strong style={{ color: 'var(--text)' }}>Day 2:</strong> Still free. You can cancel in Settings anytime.<br />
            • <strong style={{ color: 'var(--text)' }}>Day 3:</strong> Last full day of trial. We send you a reminder email.<br />
            • <strong style={{ color: 'var(--text)' }}>Day 4 (24h before trial ends):</strong> Apple or Google auto-charges you the first period.
          </p>
          <div className="highlight-box">
            <strong>If you cancel during the trial, you won&apos;t be charged.</strong> You keep Pro access until the original trial end date, then drop to Free. No tricks, no &ldquo;oops-we-charged-you-anyway&rdquo; surprises.
          </div>
          <p>You only get one trial per Apple ID or Google account. If you cancel and re-subscribe later, you&apos;ll be charged immediately — no second trial.</p>

          <h2 id="s4"><span className="num">04</span>Auto-renewal</h2>
          <p>Weekly, Monthly, and Annual subscriptions renew automatically at the end of each billing period. Lifetime does not renew (it&apos;s a one-time payment).</p>
          <p>Your card gets charged 24 hours before the current period ends. We never renew without attempting to charge — if your card fails, we&apos;ll retry for 7 days and email you. If we still can&apos;t charge, your subscription pauses and you drop to Free.</p>
          <div className="highlight-box warn">
            <strong>Important:</strong> Auto-renewal is how subscriptions work by default on Apple and Google. This isn&apos;t a Veloxa thing — it&apos;s a platform thing. You can turn it off at any time through your Apple ID or Google Play settings (Section 5 shows you how).
          </div>

          <h2 id="s5"><span className="num">05</span>Cancelling</h2>
          <p>You can cancel anytime. Cancelling stops future charges but keeps your Pro access until the end of your current billing period. Here&apos;s how:</p>

          <h3 style={{ fontSize: 16, fontWeight: 700, margin: '28px 0 12px', letterSpacing: '-0.01em' }}>On iPhone / iPad</h3>
          <div className="steps">
            {iosSteps.map((s, i) => (
              <div key={i} className="step">
                <div className="step-num">{i + 1}</div>
                <div className="step-body">
                  <div className="title">{s.title}</div>
                  <div className="desc">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <h3 style={{ fontSize: 16, fontWeight: 700, margin: '28px 0 12px', letterSpacing: '-0.01em' }}>On Android</h3>
          <div className="steps">
            {androidSteps.map((s, i) => (
              <div key={i} className="step">
                <div className="step-num">{i + 1}</div>
                <div className="step-body">
                  <div className="title">{s.title}</div>
                  <div className="desc">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <p>If you subscribed through our website (Business plans only), cancel from the admin dashboard under Billing. Or email <a href="mailto:billing@veloxa.app">billing@veloxa.app</a>.</p>

          <h2 id="s6"><span className="num">06</span>Refunds</h2>
          <p>Refund rules depend on where you bought your subscription:</p>
          <div className="highlight-box">
            <strong>App Store purchases (iOS) —</strong> Apple handles all refunds. Go to reportaproblem.apple.com, sign in with your Apple ID, find the Veloxa charge, and click &ldquo;Request a Refund.&rdquo; Apple usually responds within 48 hours. We have no say in their decision.
          </div>
          <div className="highlight-box">
            <strong>Google Play purchases (Android) —</strong> Google handles refunds within 48 hours of purchase. After that, you have to email us (<a href="mailto:billing@veloxa.app">billing@veloxa.app</a>) and we&apos;ll request a refund on your behalf. Google still makes the final decision.
          </div>
          <p>For our part, we&apos;ll always support a refund request if:</p>
          <p className="muted">
            • You were charged accidentally (e.g. trial cancellation didn&apos;t register).<br />
            • The app was genuinely broken for the period you paid for.<br />
            • You were charged after a failed cancellation (not your fault).
          </p>
          <p>We won&apos;t support refund requests if:</p>
          <p className="muted">
            • You used the app for most of the billing period and then changed your mind.<br />
            • You misunderstood what the free tier includes.<br />
            • You&apos;re trying to reverse a Lifetime payment more than 14 days after purchase.
          </p>

          <h2 id="s7"><span className="num">07</span>Lifetime plans</h2>
          <p>Pro Lifetime is a $79.99 one-time payment. It gives you all Pro features for as long as the app exists.</p>
          <p className="muted">
            • Covers all v1.x updates — every feature, every improvement, forever within the v1 generation.<br />
            • If we release a major v2.0, existing Lifetime holders get a <strong style={{ color: 'var(--text)' }}>50% upgrade discount</strong>.<br />
            • Transferable across devices linked to your Apple ID / Google account.<br />
            • Non-refundable after 14 days.<br />
            • If we shut down Veloxa entirely within 24 months of your Lifetime purchase, we&apos;ll refund 50% proportionally.
          </p>

          <h2 id="s8"><span className="num">08</span>Business plans</h2>
          <p>Business plans are sold directly by Corelink Solutions FZE, not through Apple or Google. They include:</p>
          <p className="muted">
            • <strong style={{ color: 'var(--text)' }}>Business Starter</strong> — $49/month, 5 seats, 50 devices monitored.<br />
            • <strong style={{ color: 'var(--text)' }}>Business Pro</strong> — $149/month, 20 seats, 250 devices.<br />
            • <strong style={{ color: 'var(--text)' }}>Business Scale</strong> — $399/month, 50 seats, 1,000 devices.
          </p>
          <p>Business plans are billed annually in advance (you get 2 months free vs monthly billing). Invoicing in USD or AED. Net-30 terms available on request.</p>
          <p>Email <a href="mailto:sales@veloxa.app">sales@veloxa.app</a> to request a Business Service Agreement.</p>

          <h2 id="s9"><span className="num">09</span>Price changes</h2>
          <p>If we change prices: <strong style={{ color: 'var(--cyan)' }}>you keep your current price for one full renewal cycle after we announce the change.</strong></p>
          <p>We&apos;ll email you at least 30 days before any price change that affects you, with the new price and the date it takes effect. If you don&apos;t want to pay the new price, you can cancel before renewal with zero friction.</p>

          <div className="contact-card contact-card-pro" id="contact">
            <h3>Billing issues or questions?</h3>
            <p>We handle billing questions directly even though payments go through Apple or Google. Email us and we&apos;ll help.</p>
            <div className="contact-lines">
              <div><span className="label">Billing</span><a href="mailto:billing@veloxa.app">billing@veloxa.app</a></div>
              <div><span className="label">Support</span><a href="mailto:support@veloxa.app">support@veloxa.app</a></div>
              <div><span className="label">Business</span><a href="mailto:sales@veloxa.app">sales@veloxa.app</a></div>
              <div><span className="label">Post</span><span style={{ color: 'var(--muted)' }}>Corelink Solutions FZE · Ajman Free Zone · UAE</span></div>
            </div>
          </div>

          <div className="legal-nav">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/cookies">Cookie Policy</Link>
            <Link href="/support">Support</Link>
          </div>
        </div>
      </div>
    </>
  )
}
