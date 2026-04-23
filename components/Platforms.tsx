const rows = [
  { label: 'Speed Testing', sub: 'Download, upload, ping, jitter, loss', ios: 'yes', android: 'yes' },
  { label: 'LAN Device Scan', sub: 'Discover every device on your network', ios: 'yes', android: 'yes' },
  { label: 'Background Watchdog', sub: 'Continuous scanning while app closed', ios: 'partial:On-open', android: '5-min cycle' },
  { label: 'Signal Strength', sub: 'Real-time dBm monitoring', ios: 'partial:Approx.', android: 'Exact' },
  { label: 'Block via Router Guide', sub: 'Router-aware step-by-step instructions', ios: 'yes', android: 'yes' },
  { label: 'MAC Address Lookup', sub: 'Vendor ID per device', ios: 'no:— Restricted', android: 'partial:Android <10' },
]

function Cell({ value }: { value: string }) {
  if (value === 'yes') {
    return (
      <span style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        width: 28, height: 28, borderRadius: '50%',
        background: 'rgba(0,255,163,0.12)', border: '1px solid rgba(0,255,163,0.3)',
      }}>
        <svg width="14" height="14" style={{ color: 'var(--mint)' }}><use href="#ei-check" /></svg>
      </span>
    )
  }
  if (value.startsWith('partial:')) {
    return (
      <span style={{
        color: 'var(--amber)', fontWeight: 600, fontSize: 12,
        padding: '4px 10px', background: 'rgba(255,183,43,0.08)',
        border: '1px solid rgba(255,183,43,0.22)', borderRadius: 999,
        display: 'inline-flex', alignItems: 'center', gap: 6,
      }}>
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--amber)', boxShadow: '0 0 6px var(--amber)' }} />
        {value.replace('partial:', '')}
      </span>
    )
  }
  if (value.startsWith('no:')) {
    return (
      <span style={{ color: 'var(--muted2)', fontSize: 12 }}>{value.replace('no:', '')}</span>
    )
  }
  return (
    <span style={{
      color: 'var(--mint)', fontWeight: 600, fontSize: 12,
      padding: '4px 10px', background: 'rgba(0,255,163,0.08)',
      border: '1px solid rgba(0,255,163,0.22)', borderRadius: 999,
      display: 'inline-flex', alignItems: 'center', gap: 6,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--mint)', boxShadow: '0 0 6px var(--mint)' }} />
      {value}
    </span>
  )
}

export default function Platforms() {
  return (
    <section id="platforms" style={{ padding: '96px 0' }}>
      <div className="container">
        <div className="section-intro">
          <div className="section-eyebrow-glass">Platforms</div>
          <h2 className="section-title-xl">
            Works on your phone.<br />
            <span className="grad">Honest about the limits.</span>
          </h2>
          <p className="section-sub-pro">
            iOS and Android each have their own rules about what apps can see and do. We don&apos;t fight them — we tell you what works on your phone and what doesn&apos;t.
          </p>
        </div>

        <div className="platforms-header-chips">
          <div className="platform-chip">
            <span className="plat-icon-circle">
              <svg width="14" height="14" style={{ color: 'var(--cyan)' }}><use href="#ei-apple" /></svg>
            </span>
            iOS 15+
          </div>
          <div className="platform-chip">
            <span className="plat-icon-circle">
              <svg width="14" height="14" style={{ color: 'var(--cyan)' }}><use href="#ei-android" /></svg>
            </span>
            Android 9+
          </div>
        </div>

        <div className="compare-pro">
          <div className="compare-pro-head">
            <div>Feature</div>
            <div className="platform">
              <svg width="16" height="16"><use href="#ei-apple" /></svg>
              iOS
            </div>
            <div className="platform">
              <svg width="16" height="16"><use href="#ei-android" /></svg>
              Android
            </div>
          </div>
          {rows.map((row) => (
            <div key={row.label} className="compare-pro-row">
              <div>
                <span className="label">{row.label}</span>
                <small>{row.sub}</small>
              </div>
              <div><Cell value={row.ios} /></div>
              <div><Cell value={row.android} /></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
