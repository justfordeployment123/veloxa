'use client'
import Link from 'next/link'
import { useState } from 'react'

type Plan = {
  name: string
  nameColor: string
  featured?: boolean
  badge?: string
  monthly: { price: string; per: string; sub: React.ReactNode }
  annual: { price: string; per: string; sub: React.ReactNode }
  desc: string
  features: string[]
  missing?: string[]
  cta: string
}

const plans: Plan[] = [
  {
    name: 'Free',
    nameColor: 'var(--muted)',
    monthly: { price: '$0', per: 'forever', sub: <>No account · No card</> },
    annual: { price: '$0', per: 'forever', sub: <>No account · No card</> },
    desc: 'Everything casual home users need.',
    features: ['Unlimited speed tests', 'Basic device scan', '7-day history (on device)', 'Block Guide'],
    missing: ['Background watchdog', 'Cross-device sync'],
    cta: 'Download Free',
  },
  {
    name: 'Pro',
    nameColor: 'var(--cyan)',
    featured: true,
    badge: 'Most Popular',
    monthly: { price: '$6.99', per: '/mo', sub: <>Billed monthly · 3-day trial</> },
    annual: { price: '$29.99', per: '/yr', sub: <><span className="save-txt">Save 64%</span> · $2.49/mo</> },
    desc: 'Everything. Zero limits.',
    features: ['Everything in Free', 'Unlimited history · cloud-synced', 'Background watchdog', 'PDF & JSON exports', 'Works on all your devices', 'No ads · priority support'],
    cta: 'Start Free Trial',
  },
  {
    name: 'Lifetime',
    nameColor: 'var(--muted)',
    monthly: { price: '$79.99', per: 'once', sub: <>Pay once · Use forever</> },
    annual: { price: '$79.99', per: 'once', sub: <>Pay once · Use forever</> },
    desc: 'Hate subscriptions? Pay once.',
    features: ['Everything in Pro Annual', 'All future v1.x updates', 'One-time payment', 'Works on all your devices', 'Cloud-synced history', 'Priority support'],
    cta: 'Buy Once · Own Forever',
  },
  {
    name: 'Business',
    nameColor: 'var(--violet)',
    monthly: { price: '$49', per: '/mo', sub: <>5 seats · 50 devices</> },
    annual: { price: '$490', per: '/yr', sub: <><span className="save-txt">Save 17%</span> · 5 seats · 50 devices</> },
    desc: 'IT teams & MSPs.',
    features: ['Everything in Pro', 'Web admin dashboard', '5 seats & roles', 'REST API & webhooks', 'SSO & 2FA', 'Branded reports'],
    cta: 'Start Business Trial',
  },
]

export default function Pricing() {
  const [cycle, setCycle] = useState<'monthly' | 'annual'>('annual')

  return (
    <section id="pricing" className="section-bg-soft" style={{ padding: '96px 0' }}>
      <div className="container">
        <div className="section-intro">
          <div className="section-eyebrow-glass">Pricing</div>
          <h2 className="section-title-xl">
            Free works for most.<br />
            <span className="grad">Pro is there if you want more.</span>
          </h2>
          <p className="section-sub-pro">
            Start free, no card required. Upgrade only when you need the power features. Cancel anytime — we make it as easy to leave as it is to join.
          </p>

          <div className="pricing-toggle" role="group">
            <button
              onClick={() => setCycle('monthly')}
              className={cycle === 'monthly' ? 'active' : ''}
              type="button"
            >
              Monthly
            </button>
            <button
              onClick={() => setCycle('annual')}
              className={cycle === 'annual' ? 'active' : ''}
              type="button"
            >
              Annual
              <span className="save-pill">−64%</span>
            </button>
          </div>
        </div>

        <div className="plans-premium">
          {plans.map((p) => {
            const price = cycle === 'monthly' ? p.monthly : p.annual
            return (
              <div key={p.name} className={`plan-pro${p.featured ? ' featured' : ''}`}>
                {p.badge && (
                  <div className="plan-badge-pro">
                    <svg width="10" height="10" style={{ color: '#FFB72B' }}><use href="#ei-star" /></svg>
                    {p.badge}
                  </div>
                )}
                <div className="plan-name-pro" style={{ color: p.nameColor }}>{p.name}</div>
                <div className="plan-price-pro">
                  <span className="amt">{price.price}</span>
                  <span className="per">{price.per}</span>
                </div>
                <div className="plan-price-sub-pro">{price.sub}</div>
                <div className="plan-desc-pro">{p.desc}</div>
                <ul className="plan-features-pro">
                  {p.features.map((f) => (
                    <li key={f}>
                      <span className="check-icon">
                        <svg width="10" height="10" style={{ color: 'var(--mint)' }}><use href="#ei-check" /></svg>
                      </span>
                      {f}
                    </li>
                  ))}
                  {p.missing?.map((f) => (
                    <li key={f} className="muted">
                      <span className="x-icon">
                        <svg width="9" height="9" style={{ color: 'var(--muted2)' }}><use href="#ei-cross" /></svg>
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="#cta" className="btn-plan-pro">{p.cta}</Link>
              </div>
            )
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: 32, fontSize: 13, color: 'var(--muted)' }}>
          Also available: Pro Weekly ($3.99/wk).{' '}
          <Link href="/pricing" style={{ color: 'var(--cyan)' }}>Full comparison →</Link>
        </div>
      </div>
    </section>
  )
}
