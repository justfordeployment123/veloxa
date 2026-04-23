import Link from 'next/link'

const avatars = [
  { initial: 'M', gradient: 'linear-gradient(135deg, #00E0FF, #6B4CFF)' },
  { initial: 'S', gradient: 'linear-gradient(135deg, #6B4CFF, #FF3D7F)' },
  { initial: 'A', gradient: 'linear-gradient(135deg, #00FFA3, #00E0FF)' },
  { initial: 'R', gradient: 'linear-gradient(135deg, #FFB72B, #FF3D7F)' },
  { initial: 'K', gradient: 'linear-gradient(135deg, #6B4CFF, #00E0FF)' },
]

export default function Hero() {
  return (
    <section className="hero-premium">
      {/* Background layers */}
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />
      <div className="hero-grid-bg" />

      <div className="hero-inner-pro">
        {/* ─── LEFT: Content ─── */}
        <div>
          {/* Live status badge */}
          <div className="hero-live-badge">
            <span className="live-pulse" />
            <span className="live-label">LIVE</span>
            <span className="live-sep">·</span>
            <span className="tnum" style={{ color: 'var(--text)', fontWeight: 600 }}>47,328</span>
            <span>networks scanned today</span>
          </div>

          {/* Massive headline */}
          <h1 className="hero-title-xl">
            Finally know<br />
            <span className="grad-shimmer">what your WiFi is doing.</span>
          </h1>

          <p className="hero-subtitle-pro">
            Veloxa tests your speed, maps every device on your network, and pings you the instant something new connects. Built for the people tired of guessing why Netflix keeps buffering.
          </p>

          {/* CTAs */}
          <div className="hero-ctas">
            <Link href="#cta" className="cta-primary-xl">
              Download Free
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
            <Link href="#features" className="cta-secondary-xl">
              <span className="play-icon">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              See how it works
            </Link>
          </div>

          {/* Social proof */}
          <div className="social-proof">
            <div className="avatar-stack">
              {avatars.map((a) => (
                <div key={a.initial} className="avatar" style={{ background: a.gradient }}>
                  {a.initial}
                </div>
              ))}
            </div>
            <div className="social-proof-text">
              <div className="social-proof-stars">
                ★★★★★<span className="score">4.8</span>
              </div>
              <div className="social-proof-count">
                40,000+ households · iOS &amp; Android
              </div>
            </div>
          </div>
        </div>

        {/* ─── RIGHT: Phone showcase ─── */}
        <div className="phone-showcase">
          <div className="phone-glow" />

          {/* Phone */}
          <div className="phone-premium">
            <div className="phone">
              <div className="screen">
                <div className="statusbar">
                  <span>9:41</span>
                  <div className="right">
                    <svg width="16" height="12"><use href="#sb-sig" /></svg>
                    <svg width="16" height="12"><use href="#sb-wifi" /></svg>
                    <svg width="16" height="12"><use href="#sb-bat" /></svg>
                  </div>
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0 20px' }}>
                  <div style={{ padding: '4px 0 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.03em' }}>Speed Test</div>
                    <span style={{ color: 'var(--cyan)', fontSize: 13 }}>Stop</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span className="pill pill-cyan">
                      <span className="dot-live" style={{ background: 'var(--cyan)', boxShadow: '0 0 8px var(--cyan)' }} />
                      Testing Download
                    </span>

                    {/* Gauge */}
                    <svg width="210" height="210" viewBox="0 0 240 240" style={{ marginTop: 10 }}>
                      <circle cx="120" cy="120" r="100" fill="none" stroke="var(--line)" strokeWidth="6" />
                      <circle
                        className="gauge-arc-anim"
                        cx="120" cy="120" r="100"
                        fill="none" stroke="url(#gaugeGrad)"
                        strokeWidth="6" strokeLinecap="round"
                        strokeDasharray="471" strokeDashoffset="133"
                        transform="rotate(135 120 120)"
                      />
                      <g className="gauge-needle-anim">
                        <line x1="120" y1="120" x2="180" y2="80" stroke="var(--cyan)" strokeWidth="3" strokeLinecap="round" />
                      </g>
                      <circle className="gauge-center-pulse" cx="120" cy="120" r="6" fill="var(--cyan)" />
                    </svg>

                    <div style={{ marginTop: -122, textAlign: 'center', pointerEvents: 'none' }}>
                      <div className="speed-counter tnum">
                        <span>487</span>
                        <span>512</span>
                        <span>491</span>
                        <span>524</span>
                        <span>458</span>
                        <span>502</span>
                        <span>495</span>
                      </div>
                      <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 10, letterSpacing: '0.22em', color: 'var(--muted)', textTransform: 'uppercase', marginTop: 4 }}>Mbps Down</div>
                    </div>

                    <div style={{ height: 100 }} />

                    {/* Metric cards */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, width: '100%' }}>
                      <div className="card-v" style={{ textAlign: 'center', padding: '10px 6px' }}>
                        <div style={{ fontSize: 9, color: 'var(--muted)', fontFamily: 'var(--font-mono, monospace)', letterSpacing: '0.15em' }}>PING</div>
                        <div style={{ fontSize: 15, fontWeight: 700, marginTop: 3 }} className="tnum">18<span style={{ fontSize: 9, color: 'var(--muted)', fontWeight: 500 }}>ms</span></div>
                      </div>
                      <div className="card-v" style={{ textAlign: 'center', padding: '10px 6px', background: 'rgba(0,224,255,0.08)', border: '.5px solid rgba(0,224,255,0.4)' }}>
                        <div style={{ fontSize: 9, color: 'var(--cyan)', fontFamily: 'var(--font-mono, monospace)', letterSpacing: '0.15em' }}>DOWN</div>
                        <div className="speed-counter sm tnum" style={{ marginTop: 3 }}>
                          <span>487</span>
                          <span>512</span>
                          <span>491</span>
                          <span>524</span>
                          <span>458</span>
                          <span>502</span>
                          <span>495</span>
                        </div>
                      </div>
                      <div className="card-v" style={{ textAlign: 'center', padding: '10px 6px', opacity: 0.45 }}>
                        <div style={{ fontSize: 9, color: 'var(--muted)', fontFamily: 'var(--font-mono, monospace)', letterSpacing: '0.15em' }}>UP</div>
                        <div style={{ fontSize: 15, fontWeight: 700, marginTop: 3, color: 'var(--muted)' }}>—</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="home-indicator" />
            </div>
          </div>

        </div>
      </div>

      {/* ─── TRUST STRIP ─── */}
      <div className="trusted-by">
        <div className="label">As featured in</div>
        <div className="trust-logos">
          <span className="trust-logo">TechCrunch</span>
          <span className="trust-logo">Product Hunt</span>
          <span className="trust-logo">The Verge</span>
          <span className="trust-logo">Wired</span>
          <span className="trust-logo">9to5Mac</span>
        </div>
      </div>
    </section>
  )
}
