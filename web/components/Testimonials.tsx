const testimonials = [
  {
    stars: 5,
    quote: "Found out my neighbor had been on my WiFi for six months. Veloxa caught it the day I installed it. The Block Guide walked me through my exact router model — gone in 30 seconds.",
    initial: 'J',
    gradient: 'linear-gradient(135deg, #00E0FF, #6B4CFF)',
    name: 'Jordan K.',
    role: 'Software Engineer · Dubai',
  },
  {
    stars: 5,
    quote: "Finally a speed test that doesn't lie. Matches what I actually get on streaming and downloads, not those inflated ISP numbers. The jitter metric alone is worth the subscription.",
    initial: 'P',
    gradient: 'linear-gradient(135deg, #00FFA3, #00E0FF)',
    name: 'Priya S.',
    role: 'Product Designer · Bengaluru',
  },
  {
    stars: 5,
    quote: "We run Veloxa Business across 40 offices. The web dashboard gives our IT team exactly what they need — no fluff, no tracking nonsense. Cleanest SaaS I've bought in years.",
    initial: 'M',
    gradient: 'linear-gradient(135deg, #6B4CFF, #FF3D7F)',
    name: 'Marcus A.',
    role: 'IT Director · London',
  },
]

export default function Testimonials() {
  return (
    <section style={{ padding: '96px 0' }}>
      <div className="container">
        <div className="section-intro">
          <div className="section-eyebrow-glass">What people say</div>
          <h2 className="section-title-xl">
            Loved by 40,000+<br />
            <span className="grad">households and teams.</span>
          </h2>
          <p className="section-sub-pro">
            From curious homeowners to IT directors managing fleets — Veloxa is the network tool they recommend.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testi-card">
              <span className="testi-quote-mark" aria-hidden="true">&ldquo;</span>
              <div className="testi-stars">{'★'.repeat(t.stars)}</div>
              <p className="testi-quote">&ldquo;{t.quote}&rdquo;</p>
              <div className="testi-author">
                <div className="testi-avatar" style={{ background: t.gradient }}>
                  {t.initial}
                </div>
                <div>
                  <div className="testi-author-name">{t.name}</div>
                  <div className="testi-author-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
