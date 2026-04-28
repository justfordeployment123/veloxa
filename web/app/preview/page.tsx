import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Preview — Veloxa',
  description: 'A look at Veloxa\'s design, brand assets, and app screens.',
}

const palette = [
  { hex: '#00E0FF', label: 'Cyan', role: 'Primary accent' },
  { hex: '#6B4CFF', label: 'Violet', role: 'Secondary accent' },
  { hex: '#00FFA3', label: 'Mint', role: 'Success / live' },
  { hex: '#FF3D7F', label: 'Red', role: 'Alert / error' },
  { hex: '#FFB72B', label: 'Amber', role: 'Warning' },
  { hex: '#0A0E18', label: 'Ink', role: 'Background' },
  { hex: '#141C30', label: 'Card', role: 'Card surface' },
  { hex: '#E6EAF2', label: 'Paper', role: 'Primary text' },
]

const screens = [
  {
    label: 'Home',
    title: 'Your network dashboard',
    desc: 'Shows connected network, signal quality, device count, and quick access to speed test.',
    accent: 'var(--cyan)',
    rgb: '0,224,255',
  },
  {
    label: 'Speed Test',
    title: 'Full measurement suite',
    desc: 'Download, upload, ping, jitter, packet loss — with an animated gauge during the test.',
    accent: 'var(--violet)',
    rgb: '107,76,255',
  },
  {
    label: 'Watchdog',
    title: 'Real-time monitoring',
    desc: 'Active device count, scan frequency, alerts history, and live threat status.',
    accent: 'var(--mint)',
    rgb: '0,255,163',
  },
  {
    label: 'Device Scanner',
    title: 'Every device, identified',
    desc: 'IP, MAC prefix, vendor name, signal strength, and connection type per device.',
    accent: 'var(--cyan)',
    rgb: '0,224,255',
  },
  {
    label: 'Block Guide',
    title: 'Step-by-step router help',
    desc: 'Detects your router model and provides tailored blocking instructions.',
    accent: 'var(--red)',
    rgb: '255,61,127',
  },
  {
    label: 'Speed History',
    title: 'Trends over time',
    desc: 'Chart of past test results with filter by time range and connection type.',
    accent: 'var(--violet)',
    rgb: '107,76,255',
  },
]

export default function PreviewPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-orb page-orb-1" />
        <div className="page-orb page-orb-2" />
        <div className="page-grid-bg" />
        <div className="page-hero-inner">
          <div className="eyebrow">Signal Arc · v1.0 · Asset Preview</div>
          <h1 className="page-title">
            Veloxa{' '}
            <span className="grad-shimmer">Design System.</span>
          </h1>
          <p className="page-lead">
            Brand assets, color palette, typography, and app screen references for the Veloxa platform.
          </p>

          <div className="page-stats">
            <div className="page-stat"><div className="num tnum">8</div><div className="label">Brand colors</div></div>
            <div className="page-stat"><div className="num tnum">2</div><div className="label">Type families</div></div>
            <div className="page-stat"><div className="num tnum">6</div><div className="label">App screens</div></div>
            <div className="page-stat"><div className="num tnum">1024px</div><div className="label">Max icon</div></div>
          </div>
        </div>
      </section>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px 96px' }}>
        {/* Logo section */}
        <section style={{ marginTop: 32 }}>
          <div className="section-head-pro">
            <span className="eyebrow-mono">01</span>
            <h2>Logo &amp; Brand Mark</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }} className="logo-grid-resp">
            {[
              { bg: 'radial-gradient(circle at 50% 50%,#131A2A 0%, #07090F 100%)', label: 'Dark background', subLabel: 'Primary usage' },
              { bg: '#F5F7FA', label: 'Light background', subLabel: 'Alternative usage', light: true },
              { bg: '#0A0E18', bgImage: 'linear-gradient(rgba(0,224,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,224,255,.05) 1px, transparent 1px)', bgSize: '20px 20px', label: 'Grid background', subLabel: 'Technical context' },
            ].map((v, i) => (
              <div key={i} className="preview-tile">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', aspectRatio: '16/9', padding: 24, background: v.bg, backgroundImage: v.bgImage, backgroundSize: v.bgSize }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <svg width="48" height="40"><use href="#vicon" /></svg>
                    <span style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.025em', color: v.light ? '#0A0E18' : 'var(--text)' }}>
                      velo<span style={{ color: 'var(--cyan)' }}>x</span>a
                    </span>
                  </div>
                </div>
                <div style={{ padding: '14px 18px', borderTop: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12 }}>
                  <span style={{ fontFamily: 'var(--font-mono, monospace)', color: 'var(--text)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{v.label}</span>
                  <span style={{ color: 'var(--muted)', fontSize: 10, fontFamily: 'var(--font-mono, monospace)' }}>{v.subLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Icon only */}
        <section style={{ marginTop: 40 }}>
          <div className="section-head-pro">
            <span className="eyebrow-mono">02</span>
            <h2>Icon Mark</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 16 }} className="icon-grid-resp">
            {[64, 128, 192, 256, 512, 1024].map((size) => (
              <div key={size} className="preview-tile">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', aspectRatio: '1/1', padding: 20, background: 'radial-gradient(circle at 50% 50%,#131A2A 0%, #07090F 100%)' }}>
                  <div style={{ width: 48, height: 48, borderRadius: size >= 256 ? 16 : 12, background: 'linear-gradient(135deg,rgba(0,224,255,0.1),rgba(107,76,255,0.08))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="32" height="26"><use href="#vicon" /></svg>
                  </div>
                </div>
                <div style={{ padding: '10px 14px', borderTop: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: 'var(--font-mono, monospace)', color: 'var(--text)', fontSize: 11, letterSpacing: '0.1em' }}>{size}px</span>
                  <span style={{ color: 'var(--muted)', fontSize: 10, fontFamily: 'var(--font-mono, monospace)' }}>PNG</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Color palette */}
        <section style={{ marginTop: 48 }}>
          <div className="section-head-pro">
            <span className="eyebrow-mono">03</span>
            <h2>Color Palette</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px,1fr))', gap: 14 }}>
            {palette.map((c) => (
              <div key={c.hex} className="glass-card" style={{ padding: 18, display: 'flex', alignItems: 'center', gap: 14 }}>
                <div className="preview-swatch" style={{ background: c.hex }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <span style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 13, color: 'var(--text)', fontWeight: 600 }}>{c.hex}</span>
                  <span style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 600 }}>{c.label}</span>
                  <span style={{ fontSize: 10, color: 'var(--muted2)' }}>{c.role}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section style={{ marginTop: 48 }}>
          <div className="section-head-pro">
            <span className="eyebrow-mono">04</span>
            <h2>Typography</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }} className="type-grid-resp">
            <div className="glass-card" style={{ padding: 30 }}>
              <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 10, color: 'var(--cyan)', letterSpacing: '0.22em', textTransform: 'uppercase', marginBottom: 18, fontWeight: 700 }}>Primary — Sora</div>
              <div style={{ fontSize: 48, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1, background: 'linear-gradient(135deg, var(--cyan), var(--violet))', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>Aa</div>
              <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { w: 800, s: 32, l: 'Display / Hero' },
                  { w: 700, s: 20, l: 'Heading' },
                  { w: 600, s: 16, l: 'Subheading' },
                  { w: 400, s: 15, l: 'Body' },
                  { w: 300, s: 13, l: 'Caption' },
                ].map((t) => (
                  <div key={t.l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 10, borderBottom: '1px dashed var(--line)' }}>
                    <span style={{ fontWeight: t.w, fontSize: t.s, letterSpacing: '-0.02em' }}>Veloxa</span>
                    <span style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--font-mono, monospace)', letterSpacing: '0.08em' }}>{t.w} · {t.s}px · {t.l}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-card" style={{ padding: 30 }}>
              <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 10, color: 'var(--violet)', letterSpacing: '0.22em', textTransform: 'uppercase', marginBottom: 18, fontWeight: 700 }}>Monospace — JetBrains Mono</div>
              <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 48, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1, color: 'var(--text)' }}>Aa</div>
              <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { s: 14, l: 'Labels & tags' },
                  { s: 12, l: 'Metadata' },
                  { s: 11, l: 'Eyebrows' },
                  { s: 10, l: 'Micro labels' },
                ].map((t) => (
                  <div key={t.l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 10, borderBottom: '1px dashed var(--line)' }}>
                    <span style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: t.s, color: 'var(--text)' }}>SPEED TEST · 487 MBPS</span>
                    <span style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--font-mono, monospace)', letterSpacing: '0.08em' }}>{t.s}px · {t.l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* App screens reference */}
        <section style={{ marginTop: 48 }}>
          <div className="section-head-pro">
            <span className="eyebrow-mono">05</span>
            <h2>App Screen Index</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }} className="screens-grid-resp">
            {screens.map((s) => (
              <div key={s.label} className="preview-tile">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', aspectRatio: '16/9', padding: 24, background: `radial-gradient(circle at 50% 50%, rgba(${s.rgb},.16) 0%, #07090F 100%)`, position: 'relative' }}>
                  <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, transparent, rgba(${s.rgb},.04))`, pointerEvents: 'none' }} />
                  <div style={{ width: 68, height: 68, borderRadius: 20, background: `linear-gradient(135deg, rgba(${s.rgb},.22), rgba(${s.rgb},.06))`, border: `1px solid rgba(${s.rgb},.35)`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 12px 32px -8px rgba(${s.rgb},.25)` }}>
                    <svg width="30" height="30" style={{ fill: 'none', stroke: s.accent, strokeWidth: 1.8 }}>
                      <use href={s.label === 'Speed Test' || s.label === 'Speed History' ? '#f-speed' : s.label === 'Watchdog' || s.label === 'Block Guide' ? '#f-shield' : '#f-devices'} />
                    </svg>
                  </div>
                </div>
                <div style={{ padding: '18px 20px', borderTop: '1px solid var(--line)' }}>
                  <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 10, color: s.accent, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 6, fontWeight: 700 }}>{s.label}</div>
                  <div style={{ fontWeight: 700, fontSize: 15, letterSpacing: '-0.01em', marginBottom: 6 }}>{s.title}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--muted)', lineHeight: 1.55 }}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div style={{ marginTop: 80, padding: '32px 0 0', borderTop: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
          <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>
            <strong style={{ color: 'var(--text)', fontWeight: 700 }}>Veloxa · Signal Arc v1.0</strong> · Asset Pack by Corelink Solutions FZE<br />
            For licensing inquiries: <a href="mailto:hi@veloxa.app">hi@veloxa.app</a>
          </div>
          <Link href="/" className="btn-primary btn-lg">Back to Home →</Link>
        </div>

        <style>{`
          @media(max-width:820px){
            .logo-grid-resp,.icon-grid-resp,.screens-grid-resp{grid-template-columns:repeat(2,1fr)!important}
            .type-grid-resp{grid-template-columns:1fr!important}
          }
          @media(max-width:500px){
            .logo-grid-resp,.screens-grid-resp{grid-template-columns:1fr!important}
            .icon-grid-resp{grid-template-columns:repeat(3,1fr)!important}
          }
        `}</style>
      </div>
    </>
  )
}
