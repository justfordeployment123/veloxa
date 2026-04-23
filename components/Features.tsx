const features = [
  {
    num: '01',
    icon: 'f-speed',
    title: 'Speed tests you can trust',
    desc: 'Parallel connections to the nearest server measure what your ISP is actually giving you. Download, upload, ping, jitter, loss — within 3% of the real number.',
    stat: { num: '3%', label: 'margin of error vs. real-world throughput' },
  },
  {
    num: '02',
    icon: 'f-devices',
    title: 'See every device',
    desc: "A quick scan reveals everything connected to your network — phones, laptops, TVs, the smart fridge your brother-in-law set up. Each one with its vendor, IP, and signal strength.",
    stat: { num: '< 5s', label: 'full LAN scan on most networks' },
  },
  {
    num: '03',
    icon: 'f-shield',
    title: 'Know the second someone joins',
    desc: "Watchdog runs in the background and pings you when an unfamiliar device shows up. When you want to block one, we show you exactly how to do it in your router.",
    stat: { num: '24/7', label: 'background monitoring on Android' },
  },
]

export default function Features() {
  return (
    <section id="features" className="section-bg-soft" style={{ padding: '96px 0' }}>
      <div className="container">
        <div className="section-intro">
          <div className="section-eyebrow-glass">What it does</div>
          <h2 className="section-title-xl">
            Speed. Signal. Security.<br />
            <span className="grad">All in one place.</span>
          </h2>
          <p className="section-sub-pro">
            Three things you actually need, done well. No bloat, no dark patterns, no fake &ldquo;one-tap block&rdquo; buttons that don&apos;t actually block anything.
          </p>
        </div>

        <div className="features-premium">
          {features.map((f) => (
            <div key={f.num} className="feat-card-pro">
              <span className="feat-num">{f.num}</span>
              <div className="feat-icon-xl">
                <svg width="26" height="26" style={{ stroke: 'var(--cyan)', fill: 'none', strokeWidth: 1.8 }}>
                  <use href={`#${f.icon}`} />
                </svg>
              </div>
              <h3 className="feat-title-pro">{f.title}</h3>
              <p className="feat-desc-pro">{f.desc}</p>
              <div className="feat-stat">
                <span className="num tnum">{f.stat.num}</span>
                <span className="label">{f.stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
