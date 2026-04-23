export default function FinalCTA() {
  return (
    <section id="cta" style={{ padding: '60px 0 100px' }}>
      <div className="container">
        <div className="cta-premium">
          <svg width="72" height="58" style={{ marginBottom: 24, filter: 'drop-shadow(0 8px 24px rgba(0, 224, 255, 0.3))' }}>
            <use href="#vicon" />
          </svg>

          <h2 className="cta-title">
            Get your WiFi{' '}
            <span style={{
              background: 'linear-gradient(120deg, #00E0FF 0%, #6B4CFF 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}>
              under control.
            </span>
          </h2>

          <p className="cta-sub">
            Grab Veloxa free — no account, no email, no hassle. Takes 30 seconds to install, and you&apos;ll know more about your network than you ever have.
          </p>

          <div className="cta-store-row">
            <a href="#" className="btn-store-pro">
              <svg width="26" height="26" style={{ color: '#fff' }}><use href="#ei-apple" /></svg>
              <div>
                <span className="store-sub">Download on the</span>
                <span className="store-name">App Store</span>
              </div>
            </a>
            <a href="#" className="btn-store-pro">
              <svg width="26" height="26" style={{ color: '#fff' }}><use href="#ei-play" /></svg>
              <div>
                <span className="store-sub">Get it on</span>
                <span className="store-name">Google Play</span>
              </div>
            </a>
          </div>

          <div className="cta-stats">
            <div className="cta-stat">
              <div className="num tnum">40K+</div>
              <div className="label">Active users</div>
            </div>
            <div className="cta-stat">
              <div className="num tnum">4.8★</div>
              <div className="label">App store rating</div>
            </div>
            <div className="cta-stat">
              <div className="num tnum">47K</div>
              <div className="label">Scans today</div>
            </div>
            <div className="cta-stat">
              <div className="num tnum">120+</div>
              <div className="label">Countries</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
