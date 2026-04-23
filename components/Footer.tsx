import Link from 'next/link'

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <Link href="/" className="footer-brand">
          <svg width="32" height="26"><use href="#vicon" /></svg>
          <span className="brand-name">velo<span className="x">x</span>a</span>
        </Link>
        <div className="footer-links">
          <Link href="/pricing">Pricing</Link>
          <Link href="/support">Support</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="mailto:hi@veloxa.app">Contact</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <div>© 2026 Corelink Solutions FZE · Ajman Free Zone, UAE</div>
        <div style={{ display: 'flex', gap: 16 }}>
          <span style={{ color: 'var(--mint)' }}>● Operational</span>
          <span>v1.0.0</span>
        </div>
      </div>
    </footer>
  )
}
