'use client'
import Link from 'next/link'

export default function Nav() {
  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'rgba(10,14,24,0.8)',
      backdropFilter: 'blur(20px) saturate(1.2)',
      WebkitBackdropFilter: 'blur(20px) saturate(1.2)',
      borderBottom: '1px solid rgba(31,42,68,.5)',
    }}>
      <div style={{
        maxWidth: '1240px',
        margin: '0 auto',
        padding: '16px 28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: 'inherit' }}>
          <svg width="32" height="26"><use href="#vicon" /></svg>
          <span className="brand-name">velo<span className="x">x</span>a</span>
        </Link>

        <div style={{ display: 'flex', gap: 28, alignItems: 'center' }} className="nav-links-desktop">
          <Link href="/#features" style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>Features</Link>
          <Link href="/#platforms" style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>Platforms</Link>
          <Link href="/#screenshots" style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>Screens</Link>
          <Link href="/pricing" style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>Pricing</Link>
        </div>

        <Link href="/#cta" className="btn-primary">Get Started →</Link>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .nav-links-desktop { display: none !important; }
        }
        .nav-links-desktop a:hover { color: var(--text) !important; }
      `}</style>
    </nav>
  )
}
