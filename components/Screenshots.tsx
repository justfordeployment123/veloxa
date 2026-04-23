const screens = [
  {
    label: 'Home',
    title: 'Your network, in one look',
    desc: "What you're connected to, how strong the signal is, and a big button to run a test.",
    glow: 'rgba(0,224,255,0.14)',
    render: HomeScreen,
  },
  {
    label: 'Speed Test',
    title: 'All the numbers that matter',
    desc: "Not just download speed — also jitter, ping, and packet loss, so you know if it's really the WiFi or something else.",
    glow: 'rgba(107,76,255,0.14)',
    render: ResultsScreen,
  },
  {
    label: 'Watchdog',
    title: 'A heads-up when it matters',
    desc: 'Checks your network every few minutes. Sends you a push the moment an unfamiliar device shows up.',
    glow: 'rgba(0,255,163,0.12)',
    render: WatchdogScreen,
  },
  {
    label: 'Block Guide',
    title: 'How blocking actually works',
    desc: 'No app can block a device on your WiFi — only your router can. We show you exactly how, for your specific router.',
    glow: 'rgba(255,61,127,0.12)',
    render: BlockGuideScreen,
  },
]

export default function Screenshots() {
  return (
    <section id="screenshots" style={{ padding: '96px 0' }}>
      <div className="container">
        <div className="section-intro">
          <div className="section-eyebrow-glass">A look inside</div>
          <h2 className="section-title-xl">
            Here&apos;s what it<br />
            <span className="grad">looks like.</span>
          </h2>
          <p className="section-sub-pro">
            Four of the screens you&apos;ll spend the most time in — home, speed results, watchdog, and the Block Guide that walks you through your router step-by-step.
          </p>
        </div>

        <div className="screenshots-intro">
          {screens.map((s) => {
            const Render = s.render
            return (
              <div key={s.label} className="ss-item-pro" style={{ ['--ss-glow' as string]: s.glow }}>
                <Render />
                <div className="ss-caption-pro">
                  <div className="ss-chip">{s.label}</div>
                  <div className="ss-title">{s.title}</div>
                  <div className="ss-desc">{s.desc}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─── Small phone mockup wrapper ─── */
function SmallPhone({ children }: { children: React.ReactNode }) {
  return (
    <div className="phone sm">
      <div className="screen">
        <div className="statusbar">
          <span>9:41</span>
          <div className="right">
            <svg width="14" height="10"><use href="#sb-sig" /></svg>
            <svg width="14" height="10"><use href="#sb-wifi" /></svg>
            <svg width="14" height="10"><use href="#sb-bat" /></svg>
          </div>
        </div>
        {children}
      </div>
      <div className="home-indicator" />
    </div>
  )
}

function HomeScreen() {
  return (
    <SmallPhone>
      <div style={{ flex: 1, padding: '4px 16px 8px', overflow: 'hidden' }}>
        <div style={{ padding: '4px 0 10px' }}>
          <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 9, letterSpacing: '0.15em', color: 'var(--muted)', textTransform: 'uppercase' }}>Good morning</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 }}>
            <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.03em' }}>Mohamed</div>
            <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg,var(--cyan),var(--violet))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 11, color: '#000' }}>M</div>
          </div>
        </div>
        <div className="card-v" style={{ background: 'linear-gradient(135deg,rgba(0,224,255,0.08),rgba(107,76,255,0.04))', border: '.5px solid rgba(0,224,255,0.2)', padding: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 10, color: 'var(--mint)', fontWeight: 600 }}><span className="dot-live" />Connected</div>
            <span style={{ fontSize: 9, color: 'var(--muted)', fontFamily: 'var(--font-mono, monospace)' }}>5 GHz</span>
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em' }}>Corelink_Office_5G</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 10 }}>
            {[{ k: 'Signal', v: 'Excellent', c: 'var(--mint)' }, { k: 'Devices', v: '12' }, { k: 'Uptime', v: '47h' }].map((m) => (
              <div key={m.k}>
                <div style={{ fontSize: 8, color: 'var(--muted)', fontFamily: 'var(--font-mono, monospace)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{m.k}</div>
                <div style={{ fontSize: 11, fontWeight: 600, marginTop: 2, color: m.c || 'inherit' }} className="tnum">{m.v}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ margin: '10px 0', padding: 11, borderRadius: 11, background: 'linear-gradient(135deg,var(--cyan),var(--violet))', color: '#000', fontWeight: 600, fontSize: 12, textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <svg width="12" height="12" style={{ color: '#000' }}><use href="#ei-bolt" /></svg>Run Speed Test
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <div className="card-v" style={{ padding: 10 }}>
            <div style={{ fontSize: 8, color: 'var(--muted)', fontFamily: 'var(--font-mono, monospace)', letterSpacing: '0.1em' }}>LAST DOWN</div>
            <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4, color: 'var(--cyan)' }} className="tnum">487<span style={{ fontSize: 9, color: 'var(--muted)', marginLeft: 3, fontWeight: 500 }}>Mbps</span></div>
          </div>
          <div className="card-v" style={{ padding: 10 }}>
            <div style={{ fontSize: 8, color: 'var(--muted)', fontFamily: 'var(--font-mono, monospace)', letterSpacing: '0.1em' }}>LAST UP</div>
            <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4, color: 'var(--violet)' }} className="tnum">92<span style={{ fontSize: 9, color: 'var(--muted)', marginLeft: 3, fontWeight: 500 }}>Mbps</span></div>
          </div>
        </div>
      </div>
    </SmallPhone>
  )
}

function ResultsScreen() {
  return (
    <SmallPhone>
      <div style={{ flex: 1, padding: '4px 16px 8px', overflow: 'hidden' }}>
        <div style={{ padding: '4px 0 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.03em' }}>Results</div>
          <span style={{ color: 'var(--cyan)', fontSize: 12 }}>Share</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span className="pill pill-green"><svg width="10" height="10" style={{ color: 'var(--mint)' }}><use href="#ei-check" /></svg>Complete</span>
          <span style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--font-mono, monospace)' }}>14s</span>
        </div>
        <div className="card-v" style={{ padding: 16, background: 'linear-gradient(135deg,rgba(0,224,255,0.1),transparent)', border: '.5px solid rgba(0,224,255,0.2)' }}>
          <div style={{ fontSize: 9, color: 'var(--muted)', fontFamily: 'var(--font-mono, monospace)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Download</div>
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-0.035em', marginTop: 3, background: 'linear-gradient(135deg,var(--cyan),var(--violet))', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', lineHeight: 1 }} className="tnum">487<span style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, marginLeft: 4 }}>Mbps</span></div>
        </div>
        <div className="card-v" style={{ padding: 16, marginTop: 8, background: 'linear-gradient(135deg,rgba(107,76,255,0.1),transparent)', border: '.5px solid rgba(107,76,255,0.2)' }}>
          <div style={{ fontSize: 9, color: 'var(--muted)', fontFamily: 'var(--font-mono, monospace)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Upload</div>
          <div style={{ fontSize: 34, fontWeight: 800, marginTop: 3, color: 'var(--violet)', lineHeight: 1 }} className="tnum">92<span style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, marginLeft: 4 }}>Mbps</span></div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6, marginTop: 10 }}>
          {[{ k: 'PING', v: '18 ms' }, { k: 'JITTER', v: '2.4 ms' }, { k: 'LOSS', v: '0%', c: 'var(--mint)' }].map((m) => (
            <div key={m.k} className="card-v" style={{ padding: 9 }}>
              <div style={{ fontSize: 8, color: 'var(--muted)', fontFamily: 'var(--font-mono, monospace)', letterSpacing: '0.1em' }}>{m.k}</div>
              <div style={{ fontSize: 13, fontWeight: 700, marginTop: 2, color: m.c || 'inherit' }} className="tnum">{m.v}</div>
            </div>
          ))}
        </div>
        <div className="card-v" style={{ marginTop: 10, padding: '10px 12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 9, color: 'var(--muted)', fontFamily: 'var(--font-mono, monospace)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Quality</span>
            <span className="pill pill-green">Excellent</span>
          </div>
        </div>
      </div>
    </SmallPhone>
  )
}

function WatchdogScreen() {
  return (
    <SmallPhone>
      <div style={{ flex: 1, padding: '4px 16px 8px', overflow: 'hidden' }}>
        <div style={{ padding: '4px 0 10px' }}>
          <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 9, letterSpacing: '0.15em', color: 'var(--muted)', textTransform: 'uppercase' }}>Real-time monitoring</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 }}>
            <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.03em' }}>Watchdog</div>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(0,255,163,0.15)', border: '.5px solid rgba(0,255,163,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span className="dot-live" />
            </div>
          </div>
        </div>
        <div className="card-v" style={{ textAlign: 'center', padding: 16, background: 'linear-gradient(135deg,rgba(0,255,163,0.08),rgba(0,224,255,0.04))', border: '.5px solid rgba(0,255,163,0.2)' }}>
          <div style={{ width: 48, height: 48, margin: '0 auto', borderRadius: '50%', background: 'rgba(0,255,163,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="22" height="22" style={{ stroke: 'var(--mint)', fill: 'none', strokeWidth: 2 }}><use href="#f-shield" /></svg>
          </div>
          <div style={{ fontSize: 17, fontWeight: 700, marginTop: 8, letterSpacing: '-0.02em' }}>Network Secure</div>
          <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 2 }}>No threats detected in 24h</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginTop: 10 }}>
          {[
            { k: 'DEVICES', v: '12', c: 'var(--cyan)' },
            { k: 'SCANS / DAY', v: '847' },
            { k: 'ALERTS · 7d', v: '3', c: 'var(--amber)' },
            { k: 'BLOCKED', v: '1', c: 'var(--red)' },
          ].map((m) => (
            <div key={m.k} className="card-v" style={{ padding: 10 }}>
              <div style={{ fontSize: 8, color: 'var(--muted)', fontFamily: 'var(--font-mono, monospace)', letterSpacing: '0.1em' }}>{m.k}</div>
              <div style={{ fontSize: 18, fontWeight: 700, marginTop: 3, color: m.c || 'inherit' }} className="tnum">{m.v}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 10, padding: 10, background: 'rgba(255,61,127,0.04)', border: '.5px solid rgba(255,61,127,0.2)', borderRadius: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ width: 28, height: 28, borderRadius: 9, background: 'rgba(255,61,127,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="15" height="15" style={{ stroke: 'var(--red)', fill: 'none', strokeWidth: 1.8 }}><use href="#d-unknown" /></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 600 }}>New device connected</div>
            <div style={{ fontSize: 9, color: 'var(--muted)', marginTop: 1 }}>Unknown · 3 min ago</div>
          </div>
        </div>
      </div>
    </SmallPhone>
  )
}

function BlockGuideScreen() {
  return (
    <SmallPhone>
      <div style={{ flex: 1, padding: '4px 16px 8px', overflow: 'hidden' }}>
        <div style={{ padding: '2px 0 6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: 'var(--cyan)', fontSize: 12 }}>{'< Device'}</span>
          <span style={{ color: 'var(--cyan)', fontSize: 12 }}>Done</span>
        </div>
        <div style={{ padding: '2px 0 10px' }}>
          <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 9, letterSpacing: '0.15em', color: 'var(--muted)', textTransform: 'uppercase' }}>Step-by-step</div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.03em', marginTop: 2 }}>Block via Router</div>
        </div>
        <div className="card-v" style={{ padding: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 30, height: 30, borderRadius: 9, background: 'rgba(255,61,127,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="15" height="15" style={{ stroke: 'var(--red)', fill: 'none', strokeWidth: 1.8 }}><use href="#d-unknown" /></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 600 }}>Unknown Device</div>
            <div style={{ fontSize: 9, color: 'var(--muted)', fontFamily: 'var(--font-mono, monospace)' }}>192.168.1.88</div>
          </div>
        </div>
        <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 8, letterSpacing: '0.2em', color: 'var(--muted)', textTransform: 'uppercase', margin: '10px 0 4px' }}>Router detected</div>
        <div className="card-v" style={{ padding: 10, background: 'linear-gradient(135deg,rgba(0,224,255,0.05),transparent)', border: '.5px solid rgba(0,224,255,0.2)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 30, height: 30, borderRadius: 9, background: 'rgba(0,224,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="15" height="15" style={{ stroke: 'var(--cyan)', fill: 'none', strokeWidth: 1.8 }}><use href="#d-router" /></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 600 }}>TP-Link Archer AX55</div>
            <div style={{ fontSize: 9, color: 'var(--muted)', fontFamily: 'var(--font-mono, monospace)' }}>192.168.1.1</div>
          </div>
          <span style={{ fontSize: 8, color: 'var(--mint)', fontFamily: 'var(--font-mono, monospace)', letterSpacing: '0.1em' }}>AUTO</span>
        </div>
        <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 8, letterSpacing: '0.2em', color: 'var(--muted)', textTransform: 'uppercase', margin: '10px 0 4px' }}>Steps</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {[
            { n: 1, title: 'Open router admin', sub: '192.168.1.1 in browser', active: true },
            { n: 2, title: 'Go to Access Control', sub: 'Security → Access Control', active: false },
            { n: 3, title: 'Add to blocklist', sub: 'Copy IP · paste · save', active: false },
          ].map((s) => (
            <div key={s.n} className="card-v" style={{ padding: '9px 10px', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <div style={{ width: 18, height: 18, borderRadius: '50%', background: s.active ? 'linear-gradient(135deg,var(--cyan),var(--violet))' : 'var(--card2)', border: s.active ? 'none' : '.5px solid var(--line2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.active ? '#000' : 'var(--text)', fontWeight: 800, fontSize: 10, flexShrink: 0 }} className="tnum">{s.n}</div>
              <div style={{ fontSize: 10, lineHeight: 1.4 }}>
                <strong style={{ fontWeight: 600 }}>{s.title}</strong><br />
                <span style={{ color: 'var(--muted)' }}>{s.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SmallPhone>
  )
}
