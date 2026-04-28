'use client'
import { useState } from 'react'
import Link from 'next/link'

type SectionId =
  | 'overview'
  | 'analytics'
  | 'users'
  | 'subscriptions'
  | 'networks'
  | 'alerts'
  | 'tickets'
  | 'team'
  | 'audit'
  | 'settings'

const sections: { id: SectionId; label: string; icon: React.ReactNode; badge?: string; badgeKind?: string }[] = [
  { id: 'overview', label: 'Overview', icon: <IconGrid /> },
  { id: 'analytics', label: 'Analytics', icon: <IconChart /> },
  { id: 'users', label: 'Users', icon: <IconUsers /> },
  { id: 'subscriptions', label: 'Subscriptions', icon: <IconCard /> },
  { id: 'networks', label: 'Network Scans', icon: <IconRadar /> },
  { id: 'alerts', label: 'Alerts', icon: <IconBell />, badge: '3', badgeKind: 'red' },
  { id: 'tickets', label: 'Support', icon: <IconChat />, badge: '12', badgeKind: 'mint' },
  { id: 'team', label: 'Team', icon: <IconTeam /> },
  { id: 'audit', label: 'Audit Log', icon: <IconShield /> },
  { id: 'settings', label: 'Settings', icon: <IconCog /> },
]

const pageTitles: Record<SectionId, { title: string; crumb: string }> = {
  overview: { title: 'Overview', crumb: 'Admin / Overview' },
  analytics: { title: 'Analytics', crumb: 'Admin / Analytics' },
  users: { title: 'User accounts', crumb: 'Admin / Users' },
  subscriptions: { title: 'Subscriptions & Billing', crumb: 'Admin / Subscriptions' },
  networks: { title: 'Network Scans', crumb: 'Admin / Scans' },
  alerts: { title: 'System Alerts', crumb: 'Admin / Alerts' },
  tickets: { title: 'Support Tickets', crumb: 'Admin / Support' },
  team: { title: 'Team & Roles', crumb: 'Admin / Team' },
  audit: { title: 'Audit Log', crumb: 'Admin / Audit' },
  settings: { title: 'Platform Settings', crumb: 'Admin / Settings' },
}

export default function AdminPage() {
  const [section, setSection] = useState<SectionId>('overview')

  return (
    <div className="admin-shell">
      <Sidebar active={section} onSelect={setSection} />
      <div className="admin-main">
        <Topbar title={pageTitles[section].title} crumb={pageTitles[section].crumb} />
        <div className="admin-content">
          {section === 'overview' && <OverviewSection />}
          {section === 'analytics' && <AnalyticsSection />}
          {section === 'users' && <UsersSection />}
          {section === 'subscriptions' && <SubscriptionsSection />}
          {section === 'networks' && <NetworksSection />}
          {section === 'alerts' && <AlertsSection />}
          {section === 'tickets' && <TicketsSection />}
          {section === 'team' && <TeamSection />}
          {section === 'audit' && <AuditSection />}
          {section === 'settings' && <SettingsSection />}
        </div>
      </div>
    </div>
  )
}

function Sidebar({ active, onSelect }: { active: SectionId; onSelect: (s: SectionId) => void }) {
  return (
    <aside className="admin-sidebar">
      <Link href="/" className="admin-brand">
        <div className="brand-mark">
          <svg width="18" height="15"><use href="#vicon" /></svg>
        </div>
        <div className="brand-text">
          <div className="brand-name">velo<span className="x">x</span>a</div>
          <div className="brand-sub">Admin</div>
        </div>
      </Link>

      <div className="admin-nav-section">Workspace</div>
      {sections.slice(0, 5).map((s) => (
        <button
          key={s.id}
          className={`admin-nav-item ${active === s.id ? 'active' : ''}`}
          onClick={() => onSelect(s.id)}
        >
          <span className="nav-icon">{s.icon}</span>
          <span className="nav-label">{s.label}</span>
          {s.badge && <span className={`nav-meta ${s.badgeKind === 'mint' ? 'mint' : ''}`}>{s.badge}</span>}
        </button>
      ))}

      <div className="admin-nav-section">Operations</div>
      {sections.slice(5, 7).map((s) => (
        <button
          key={s.id}
          className={`admin-nav-item ${active === s.id ? 'active' : ''}`}
          onClick={() => onSelect(s.id)}
        >
          <span className="nav-icon">{s.icon}</span>
          <span className="nav-label">{s.label}</span>
          {s.badge && <span className={`nav-meta ${s.badgeKind === 'mint' ? 'mint' : ''}`}>{s.badge}</span>}
        </button>
      ))}

      <div className="admin-nav-section">Organization</div>
      {sections.slice(7).map((s) => (
        <button
          key={s.id}
          className={`admin-nav-item ${active === s.id ? 'active' : ''}`}
          onClick={() => onSelect(s.id)}
        >
          <span className="nav-icon">{s.icon}</span>
          <span className="nav-label">{s.label}</span>
        </button>
      ))}

      <div className="admin-user-card">
        <div className="admin-user-avatar">FT</div>
        <div className="user-meta">
          <span className="user-name">Fizan Tariq</span>
          <span className="user-role">Owner</span>
        </div>
      </div>
    </aside>
  )
}

function Topbar({ title, crumb }: { title: string; crumb: string }) {
  return (
    <header className="admin-topbar">
      <div className="admin-topbar-left">
        <div className="admin-page-title">
          <span className="crumb">{crumb}</span>
          <h1>{title}</h1>
        </div>
        <div className="admin-search">
          <svg className="search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input type="text" placeholder="Search users, tickets, subscriptions…" />
          <span className="search-kbd">⌘K</span>
        </div>
      </div>
      <div className="admin-topbar-actions">
        <button className="admin-icon-btn" aria-label="Notifications">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />
          </svg>
          <span className="dot" />
        </button>
        <button className="admin-icon-btn" aria-label="Help">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01" />
          </svg>
        </button>
        <button className="admin-btn admin-btn-primary">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          New
        </button>
      </div>
    </header>
  )
}

/* ──────────── OVERVIEW ──────────── */
function OverviewSection() {
  const kpis = [
    { label: 'Active users', value: '40,218', trend: '+12.4%', up: true, icon: <IconUsers /> },
    { label: 'Monthly revenue', value: '$184,290', trend: '+8.2%', up: true, icon: <IconCard /> },
    { label: 'Scans today', value: '47,328', trend: '+24.1%', up: true, icon: <IconRadar /> },
    { label: 'Open tickets', value: '12', trend: '−4', up: true, icon: <IconChat /> },
  ]

  return (
    <>
      <div className="kpi-grid">
        {kpis.map((k) => (
          <div key={k.label} className="kpi-card">
            <div className="kpi-head">
              <div className="kpi-label">{k.label}</div>
              <div className="kpi-icon">{k.icon}</div>
            </div>
            <div className="kpi-value tnum">{k.value}</div>
            <div>
              <span className={`kpi-trend ${k.up ? 'up' : 'down'}`}>
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  {k.up ? <polyline points="6 15 12 9 18 15" /> : <polyline points="6 9 12 15 18 9" />}
                </svg>
                {k.trend}
              </span>
              <span className="kpi-trend-label">vs last 7d</span>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-grid-2">
        <div className="admin-panel">
          <div className="admin-panel-head">
            <h3>Revenue &amp; signups</h3>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="admin-btn">7d</button>
              <button className="admin-btn active">30d</button>
              <button className="admin-btn">90d</button>
            </div>
          </div>
          <div className="admin-panel-body">
            <div className="chart-legend">
              <span className="chart-legend-item"><span className="chart-legend-dot" style={{ background: 'var(--cyan)' }} />Revenue (USD)</span>
              <span className="chart-legend-item"><span className="chart-legend-dot" style={{ background: 'var(--violet)' }} />New signups</span>
            </div>
            <AreaChart />
          </div>
        </div>

        <div className="admin-panel">
          <div className="admin-panel-head">
            <h3>Devices by platform</h3>
            <span className="head-meta">Last 24h</span>
          </div>
          <div className="admin-panel-body">
            <DeviceDonut />
          </div>
        </div>
      </div>

      <div className="admin-grid-2">
        <div className="admin-panel">
          <div className="admin-panel-head">
            <h3>Recent signups</h3>
            <a href="#" style={{ fontSize: 12, fontFamily: 'var(--font-mono, monospace)', color: 'var(--cyan)' }}>View all →</a>
          </div>
          <table className="admin-table">
            <thead>
              <tr><th>User</th><th>Plan</th><th>Country</th><th>Joined</th></tr>
            </thead>
            <tbody>
              {recentUsers.slice(0, 6).map((u) => (
                <tr key={u.email}>
                  <td>
                    <div className="user-cell">
                      <div className="admin-avatar" style={{ background: u.gradient }}>{u.initial}</div>
                      <div style={{ minWidth: 0 }}>
                        <div className="name">{u.name}</div>
                        <div className="email">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className={`admin-pill ${u.plan}`}><span className="pill-dot" />{u.plan}</span></td>
                  <td style={{ color: 'var(--admin-muted)', fontFamily: 'var(--font-mono, monospace)', fontSize: 12 }}>{u.country}</td>
                  <td style={{ color: 'var(--admin-muted)', fontFamily: 'var(--font-mono, monospace)', fontSize: 12 }}>{u.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="admin-panel">
          <div className="admin-panel-head">
            <h3>Activity</h3>
            <span className="head-meta" style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--mint)' }} />
              Streaming
            </span>
          </div>
          <div className="admin-panel-body">
            <div className="activity-list">
              {activities.map((a, i) => (
                <div key={i} className="activity-row">
                  <div className="activity-dot" style={{ background: a.color }} />
                  <div className="activity-body">
                    <div className="activity-msg" dangerouslySetInnerHTML={{ __html: a.msg }} />
                    <div className="activity-meta">{a.time} · {a.source}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

/* ──────────── ANALYTICS ──────────── */
function AnalyticsSection() {
  const [range, setRange] = useState<'7d' | '30d' | '90d' | '12m'>('30d')

  return (
    <>
      <div className="admin-section-title">
        <div>
          <h2>Analytics</h2>
          <div className="sub">Growth, retention, and engagement across all plans.</div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {(['7d', '30d', '90d', '12m'] as const).map((r) => (
            <button key={r} className={`admin-btn ${range === r ? 'active' : ''}`} onClick={() => setRange(r)}>{r}</button>
          ))}
          <button className="admin-btn">Export</button>
        </div>
      </div>

      <div className="kpi-grid">
        {[
          { label: 'New users', value: '3,842', trend: '+18.2%', up: true },
          { label: 'Activation rate', value: '64.1%', trend: '+2.4pp', up: true },
          { label: 'D30 retention', value: '41.8%', trend: '+1.1pp', up: true },
          { label: 'LTV', value: '$38.20', trend: '+4.6%', up: true },
        ].map((k) => (
          <div key={k.label} className="kpi-card">
            <div className="kpi-head">
              <div className="kpi-label">{k.label}</div>
            </div>
            <div className="kpi-value tnum">{k.value}</div>
            <div>
              <span className={`kpi-trend ${k.up ? 'up' : 'down'}`}>{k.trend}</span>
              <span className="kpi-trend-label">vs previous</span>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-panel" style={{ marginBottom: 16 }}>
        <div className="admin-panel-head">
          <h3>Daily active users</h3>
          <span className="head-meta">Last 30 days</span>
        </div>
        <div className="admin-panel-body">
          <BarsChart />
        </div>
      </div>

      <div className="admin-grid-2">
        <div className="admin-panel">
          <div className="admin-panel-head">
            <h3>Funnel — Free → Pro trial → Paid</h3>
            <span className="head-meta">Last 30d</span>
          </div>
          <div className="admin-panel-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { stage: 'Installed', count: '18,240', pct: 100 },
                { stage: 'Ran first scan', count: '14,920', pct: 82 },
                { stage: 'Viewed pricing', count: '6,112', pct: 34 },
                { stage: 'Started trial', count: '3,184', pct: 17 },
                { stage: 'Converted to paid', count: '1,942', pct: 11 },
              ].map((f) => (
                <div key={f.stage}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 6 }}>
                    <span>{f.stage}</span>
                    <span style={{ fontFamily: 'var(--font-mono, monospace)', color: 'var(--admin-muted)' }}>{f.count} · {f.pct}%</span>
                  </div>
                  <div className="progress-track"><div className="progress-fill" style={{ width: `${f.pct}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="admin-panel">
          <div className="admin-panel-head">
            <h3>Top feature usage</h3>
            <span className="head-meta">Events / day</span>
          </div>
          <div className="admin-panel-body">
            <table className="admin-table" style={{ margin: '-20px -20px 0 -20px', width: 'calc(100% + 40px)' }}>
              <thead>
                <tr><th>Feature</th><th>Users</th><th>Events</th></tr>
              </thead>
              <tbody>
                {[
                  { f: 'Speed Test', u: '38,120', e: '284,440' },
                  { f: 'Device Scanner', u: '22,844', e: '184,002' },
                  { f: 'Watchdog', u: '18,412', e: '142,888' },
                  { f: 'Block Guide', u: '7,221', e: '18,482' },
                  { f: 'Speed History', u: '12,408', e: '72,101' },
                ].map((r) => (
                  <tr key={r.f}>
                    <td style={{ fontWeight: 500 }}>{r.f}</td>
                    <td style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 12, color: 'var(--admin-muted)' }}>{r.u}</td>
                    <td style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 12, color: 'var(--cyan)' }}>{r.e}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}

/* ──────────── USERS ──────────── */
function UsersSection() {
  const [filter, setFilter] = useState<'all' | 'pro' | 'biz' | 'free' | 'trial'>('all')
  const filtered = filter === 'all' ? recentUsers : recentUsers.filter((u) => u.plan === filter)

  return (
    <>
      <div className="admin-section-title">
        <div>
          <h2>{recentUsers.length.toLocaleString()} users</h2>
          <div className="sub">Across all plans, regions, and account types.</div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="admin-btn">Export CSV</button>
          <button className="admin-btn admin-btn-primary">Invite user</button>
        </div>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-head">
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {([
              ['all', 'All'],
              ['pro', 'Pro'],
              ['biz', 'Business'],
              ['trial', 'Trial'],
              ['free', 'Free'],
            ] as const).map(([id, label]) => (
              <button
                key={id}
                className={`admin-btn ${filter === id ? 'active' : ''}`}
                onClick={() => setFilter(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <span className="head-meta">{filtered.length} results</span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Plan</th>
                <th>Status</th>
                <th>Country</th>
                <th>MRR</th>
                <th>Joined</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.email}>
                  <td>
                    <div className="user-cell">
                      <div className="admin-avatar" style={{ background: u.gradient }}>{u.initial}</div>
                      <div style={{ minWidth: 0 }}>
                        <div className="name">{u.name}</div>
                        <div className="email">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className={`admin-pill ${u.plan}`}><span className="pill-dot" />{u.plan}</span></td>
                  <td><span className={`admin-pill ${u.status}`}><span className="pill-dot" />{u.status}</span></td>
                  <td style={{ color: 'var(--admin-muted)', fontFamily: 'var(--font-mono, monospace)', fontSize: 12 }}>{u.country}</td>
                  <td style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 12.5 }}>{u.mrr}</td>
                  <td style={{ color: 'var(--admin-muted)', fontFamily: 'var(--font-mono, monospace)', fontSize: 12 }}>{u.joined}</td>
                  <td><button className="admin-btn admin-btn-icon-only">⋯</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

/* ──────────── SUBSCRIPTIONS ──────────── */
function SubscriptionsSection() {
  const stats = [
    { label: 'MRR', value: '$184,290', trend: '+8.2%', up: true },
    { label: 'ARR (projected)', value: '$2.21M', trend: '+14.8%', up: true },
    { label: 'Churn rate', value: '2.1%', trend: '−0.4pp', up: true },
    { label: 'Failed payments', value: '24', trend: '+3', up: false },
  ]

  return (
    <>
      <div className="kpi-grid">
        {stats.map((k) => (
          <div key={k.label} className="kpi-card">
            <div className="kpi-head"><div className="kpi-label">{k.label}</div></div>
            <div className="kpi-value tnum">{k.value}</div>
            <div>
              <span className={`kpi-trend ${k.up ? 'up' : 'down'}`}>{k.trend}</span>
              <span className="kpi-trend-label">vs last 30d</span>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-panel" style={{ marginBottom: 16 }}>
        <div className="admin-panel-head">
          <h3>Revenue by plan</h3>
          <span className="head-meta">Last 30 days</span>
        </div>
        <div className="admin-panel-body">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { label: 'Pro Annual', pct: 52, amount: '$95,830' },
              { label: 'Pro Monthly', pct: 28, amount: '$51,480' },
              { label: 'Business', pct: 15, amount: '$27,640' },
              { label: 'Pro Weekly', pct: 3, amount: '$5,522' },
              { label: 'Pro Lifetime', pct: 2, amount: '$3,818' },
            ].map((r) => (
              <div key={r.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 6 }}>
                  <span style={{ fontWeight: 500 }}>{r.label}</span>
                  <span style={{ fontFamily: 'var(--font-mono, monospace)', color: 'var(--admin-muted)' }}>{r.amount} · {r.pct}%</span>
                </div>
                <div className="progress-track"><div className="progress-fill" style={{ width: `${r.pct}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-head">
          <h3>Recent transactions</h3>
          <a href="#" style={{ fontSize: 12, fontFamily: 'var(--font-mono, monospace)', color: 'var(--cyan)' }}>View all →</a>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="admin-table">
            <thead>
              <tr><th>User</th><th>Plan</th><th>Amount</th><th>Gateway</th><th>Status</th><th>Date</th></tr>
            </thead>
            <tbody>
              {transactions.map((t, i) => (
                <tr key={i}>
                  <td>
                    <div className="user-cell">
                      <div className="admin-avatar" style={{ background: t.gradient }}>{t.initial}</div>
                      <div style={{ minWidth: 0 }}>
                        <div className="name">{t.name}</div>
                        <div className="email">{t.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className={`admin-pill ${t.plan}`}>{t.plan}</span></td>
                  <td style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 12.5, fontWeight: 600 }}>{t.amount}</td>
                  <td style={{ color: 'var(--admin-muted)', fontSize: 12 }}>{t.gateway}</td>
                  <td><span className={`admin-pill ${t.status === 'succeeded' ? 'active' : t.status === 'refunded' ? 'trial' : 'paused'}`}><span className="pill-dot" />{t.status}</span></td>
                  <td style={{ color: 'var(--admin-muted)', fontFamily: 'var(--font-mono, monospace)', fontSize: 12 }}>{t.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

/* ──────────── NETWORKS ──────────── */
function NetworksSection() {
  return (
    <>
      <div className="kpi-grid">
        {[
          { label: 'Scans today', value: '47,328', trend: '+24.1%', up: true },
          { label: 'Devices found', value: '312,049', trend: '+18%', up: true },
          { label: 'Avg scan time', value: '8.4s', trend: '−0.2s', up: true },
          { label: 'Unusual alerts', value: '142', trend: '+12', up: false },
        ].map((k) => (
          <div key={k.label} className="kpi-card">
            <div className="kpi-head"><div className="kpi-label">{k.label}</div></div>
            <div className="kpi-value tnum">{k.value}</div>
            <div>
              <span className={`kpi-trend ${k.up ? 'up' : 'down'}`}>{k.trend}</span>
              <span className="kpi-trend-label">vs yesterday</span>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-grid-2">
        <div className="admin-panel">
          <div className="admin-panel-head">
            <h3>Scans by region</h3>
            <span className="head-meta">Top 8</span>
          </div>
          <div className="admin-panel-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { region: 'United States', scans: '14,829', pct: 78 },
                { region: 'India', scans: '8,412', pct: 58 },
                { region: 'United Kingdom', scans: '5,120', pct: 42 },
                { region: 'Germany', scans: '4,088', pct: 38 },
                { region: 'UAE', scans: '3,214', pct: 32 },
                { region: 'Australia', scans: '2,440', pct: 26 },
                { region: 'Brazil', scans: '2,119', pct: 22 },
                { region: 'Singapore', scans: '1,587', pct: 18 },
              ].map((r) => (
                <div key={r.region}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 5 }}>
                    <span>{r.region}</span>
                    <span style={{ fontFamily: 'var(--font-mono, monospace)', color: 'var(--admin-muted)', fontSize: 11.5 }}>{r.scans}</span>
                  </div>
                  <div className="progress-track" style={{ height: 4 }}>
                    <div className="progress-fill" style={{ width: `${r.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="admin-panel">
          <div className="admin-panel-head">
            <h3>Top router brands</h3>
            <span className="head-meta">Detected</span>
          </div>
          <div className="admin-panel-body">
            <table className="admin-table" style={{ margin: '-20px -20px 0 -20px', width: 'calc(100% + 40px)' }}>
              <thead>
                <tr><th>Brand</th><th>Networks</th><th>Share</th></tr>
              </thead>
              <tbody>
                {[
                  { name: 'TP-Link', count: '18,420', share: '32%' },
                  { name: 'Netgear', count: '12,110', share: '21%' },
                  { name: 'Asus', count: '9,884', share: '17%' },
                  { name: 'Eero', count: '6,220', share: '11%' },
                  { name: 'Linksys', count: '4,018', share: '7%' },
                  { name: 'Other', count: '6,982', share: '12%' },
                ].map((r) => (
                  <tr key={r.name}>
                    <td style={{ fontWeight: 500 }}>{r.name}</td>
                    <td style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 12, color: 'var(--admin-muted)' }}>{r.count}</td>
                    <td style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 12, color: 'var(--cyan)' }}>{r.share}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}

/* ──────────── ALERTS ──────────── */
function AlertsSection() {
  const alerts = [
    { sev: 'critical', title: 'Payment gateway: Stripe (EU) elevated error rate', body: '4xx responses up 14% in the last 15 minutes. 24 failed charges, 3 customer reports.', time: '4m ago' },
    { sev: 'warning', title: 'Speed test server AMS-3 at 82% capacity', body: 'Consider routing EU traffic to FRA-1 until auto-scale triggers.', time: '12m ago' },
    { sev: 'warning', title: 'Watchdog false-positive rate above threshold on Android 14', body: '2.8% false-positive rate vs 1.1% baseline. Review detection heuristics.', time: '38m ago' },
    { sev: 'info', title: 'Daily signup report ready', body: '1,284 new users yesterday — 8.2% up from the previous day. Top country: India (214).', time: '2h ago' },
    { sev: 'info', title: 'Deployed release v1.4.2 to production', body: 'Rollout completed with zero error spikes. Includes fix for router-detection edge case.', time: '4h ago' },
    { sev: 'critical', title: 'Cert renewal overdue: admin.veloxa.app', body: 'Certificate expires in 36 hours. Manual renewal required if auto-renew does not trigger.', time: '6h ago' },
  ]

  return (
    <>
      <div className="admin-section-title">
        <div>
          <h2>System alerts</h2>
          <div className="sub">Live operational signals across infrastructure, billing, and product.</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="admin-btn">Mark all read</button>
          <button className="admin-btn">Configure channels</button>
        </div>
      </div>
      <div>
        {alerts.map((a, i) => (
          <div key={i} className={`alert-row ${a.sev}`}>
            <div className="sev-dot" />
            <div>
              <div className="alert-title">{a.title}</div>
              <div className="alert-body">{a.body}</div>
            </div>
            <div className="alert-time">{a.time}</div>
          </div>
        ))}
      </div>
    </>
  )
}

/* ──────────── TICKETS ──────────── */
function TicketsSection() {
  const tickets = [
    { id: 'TKT-4820', subject: 'Trial did not cancel — was charged', user: 'Jordan K.', email: 'jordan.k@icloud.com', priority: 'high', status: 'open', age: '2h' },
    { id: 'TKT-4819', subject: 'Watchdog notifications missing on iPhone 15', user: 'Priya S.', email: 'priya@veloxa.app', priority: 'normal', status: 'open', age: '4h' },
    { id: 'TKT-4818', subject: 'Business dashboard — invite link expired', user: 'Marcus A.', email: 'marcus@acme.co', priority: 'high', status: 'waiting', age: '6h' },
    { id: 'TKT-4817', subject: 'Refund request for Lifetime plan (outside 14d)', user: 'Taylor W.', email: 'taylor.w@gmail.com', priority: 'low', status: 'open', age: '9h' },
    { id: 'TKT-4816', subject: 'Speed test shows 0 Mbps on Pixel 8', user: 'Ravi D.', email: 'ravi.d@gmail.com', priority: 'normal', status: 'open', age: '11h' },
    { id: 'TKT-4815', subject: 'Cannot connect to Eero router for Block Guide', user: 'Amina K.', email: 'amina@outlook.com', priority: 'normal', status: 'waiting', age: '1d' },
    { id: 'TKT-4814', subject: 'Data export JSON file won\'t download', user: 'Luca M.', email: 'luca.m@pm.me', priority: 'low', status: 'open', age: '1d' },
  ]

  return (
    <>
      <div className="admin-section-title">
        <div>
          <h2>{tickets.length} open tickets</h2>
          <div className="sub">Average first response: 3h 42m · SLA: 24h</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="admin-btn">All queues</button>
          <button className="admin-btn admin-btn-primary">New reply</button>
        </div>
      </div>
      <div className="admin-panel">
        <div style={{ overflowX: 'auto' }}>
          <table className="admin-table">
            <thead>
              <tr><th>Ticket</th><th>Subject</th><th>User</th><th>Priority</th><th>Status</th><th>Age</th></tr>
            </thead>
            <tbody>
              {tickets.map((t) => (
                <tr key={t.id}>
                  <td style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 12, color: 'var(--cyan)' }}>{t.id}</td>
                  <td style={{ fontWeight: 500, maxWidth: 340, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.subject}</td>
                  <td>
                    <div className="user-cell">
                      <div style={{ minWidth: 0 }}>
                        <div className="name">{t.user}</div>
                        <div className="email">{t.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`admin-pill ${t.priority === 'high' ? 'paused' : t.priority === 'normal' ? 'trial' : 'free'}`}>
                      <span className="pill-dot" />{t.priority}
                    </span>
                  </td>
                  <td>
                    <span className={`admin-pill ${t.status === 'open' ? 'active' : 'trial'}`}>
                      <span className="pill-dot" />{t.status}
                    </span>
                  </td>
                  <td style={{ color: 'var(--admin-muted)', fontFamily: 'var(--font-mono, monospace)', fontSize: 12 }}>{t.age}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

/* ──────────── TEAM ──────────── */
function TeamSection() {
  const team = [
    { name: 'Fizan Tariq', email: 'fizan@veloxa.app', initial: 'FT', gradient: 'linear-gradient(135deg, #00E0FF, #6B4CFF)', role: 'Owner', status: 'active', last: 'now' },
    { name: 'Sofia Rahman', email: 'sofia@veloxa.app', initial: 'SR', gradient: 'linear-gradient(135deg, #00FFA3, #00E0FF)', role: 'Admin', status: 'active', last: '12m ago' },
    { name: 'David Chen', email: 'david@veloxa.app', initial: 'DC', gradient: 'linear-gradient(135deg, #6B4CFF, #FF3D7F)', role: 'Developer', status: 'active', last: '2h ago' },
    { name: 'Amira Hassan', email: 'amira@veloxa.app', initial: 'AH', gradient: 'linear-gradient(135deg, #FFB72B, #FF3D7F)', role: 'Support Lead', status: 'active', last: '1h ago' },
    { name: 'Leo Park', email: 'leo@veloxa.app', initial: 'LP', gradient: 'linear-gradient(135deg, #00E0FF, #00FFA3)', role: 'Support', status: 'active', last: '4m ago' },
    { name: 'Nora Lindgren', email: 'nora@veloxa.app', initial: 'NL', gradient: 'linear-gradient(135deg, #FF3D7F, #6B4CFF)', role: 'Analyst', status: 'invited', last: '—' },
  ]

  const roles = [
    { name: 'Owner', count: 1, desc: 'Full access. Can manage billing, team, and destructive operations.' },
    { name: 'Admin', count: 2, desc: 'All operational features. Cannot change ownership or close account.' },
    { name: 'Developer', count: 1, desc: 'API keys, feature flags, deployments, logs.' },
    { name: 'Support', count: 2, desc: 'Read users, reply to tickets, issue refunds within limits.' },
    { name: 'Analyst', count: 1, desc: 'Read-only access to analytics and reports.' },
  ]

  return (
    <>
      <div className="admin-section-title">
        <div>
          <h2>{team.length} team members</h2>
          <div className="sub">Manage admin accounts and role-based permissions.</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="admin-btn">Manage roles</button>
          <button className="admin-btn admin-btn-primary">Invite member</button>
        </div>
      </div>

      <div className="admin-grid-2">
        <div className="admin-panel">
          <div className="admin-panel-head">
            <h3>Members</h3>
            <span className="head-meta">{team.filter((m) => m.status === 'active').length} active</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr><th>Member</th><th>Role</th><th>Status</th><th>Last active</th><th></th></tr>
              </thead>
              <tbody>
                {team.map((m) => (
                  <tr key={m.email}>
                    <td>
                      <div className="user-cell">
                        <div className="admin-avatar" style={{ background: m.gradient }}>{m.initial}</div>
                        <div style={{ minWidth: 0 }}>
                          <div className="name">{m.name}</div>
                          <div className="email">{m.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontSize: 12.5, color: 'var(--admin-text)' }}>{m.role}</td>
                    <td>
                      <span className={`admin-pill ${m.status === 'active' ? 'active' : 'trial'}`}>
                        <span className="pill-dot" />{m.status}
                      </span>
                    </td>
                    <td style={{ color: 'var(--admin-muted)', fontFamily: 'var(--font-mono, monospace)', fontSize: 12 }}>{m.last}</td>
                    <td><button className="admin-btn admin-btn-icon-only">⋯</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="admin-panel">
          <div className="admin-panel-head">
            <h3>Roles</h3>
            <span className="head-meta">{roles.length} defined</span>
          </div>
          <div className="admin-panel-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {roles.map((r) => (
                <div key={r.name} style={{ padding: '12px 14px', borderRadius: 8, border: '1px solid var(--admin-border)', background: 'var(--admin-surface-2)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{r.name}</span>
                    <span style={{ fontSize: 11, color: 'var(--admin-muted)', fontFamily: 'var(--font-mono, monospace)' }}>{r.count} member{r.count === 1 ? '' : 's'}</span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--admin-muted)', lineHeight: 1.5 }}>{r.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

/* ──────────── AUDIT LOG ──────────── */
function AuditSection() {
  const entries = [
    { actor: 'Fizan Tariq', email: 'fizan@veloxa.app', action: 'rotated API key', target: 'vlx_pk_live_••••7A2f', ip: '185.24.180.12', time: '2m ago' },
    { actor: 'Sofia Rahman', email: 'sofia@veloxa.app', action: 'updated feature flag', target: 'watchdog_v2 → 100%', ip: '91.204.77.3', time: '28m ago' },
    { actor: 'David Chen', email: 'david@veloxa.app', action: 'deployed release', target: 'v1.4.2 → production', ip: '73.182.1.44', time: '4h ago' },
    { actor: 'Amira Hassan', email: 'amira@veloxa.app', action: 'refunded transaction', target: 'TXN-88401 ($29.99)', ip: '197.48.9.122', time: '6h ago' },
    { actor: 'Fizan Tariq', email: 'fizan@veloxa.app', action: 'invited member', target: 'nora@veloxa.app (Analyst)', ip: '185.24.180.12', time: '9h ago' },
    { actor: 'Sofia Rahman', email: 'sofia@veloxa.app', action: 'updated pricing', target: 'Pro Annual: $29.99 → $34.99 (US A/B)', ip: '91.204.77.3', time: '1d ago' },
    { actor: 'Leo Park', email: 'leo@veloxa.app', action: 'closed ticket', target: 'TKT-4789', ip: '222.18.40.9', time: '1d ago' },
    { actor: 'David Chen', email: 'david@veloxa.app', action: 'rolled back deploy', target: 'v1.4.1 ← v1.4.2', ip: '73.182.1.44', time: '2d ago' },
  ]

  return (
    <>
      <div className="admin-section-title">
        <div>
          <h2>Audit log</h2>
          <div className="sub">Every privileged action performed in the admin console.</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="admin-btn">Filter</button>
          <button className="admin-btn">Export CSV</button>
        </div>
      </div>
      <div className="admin-panel">
        <div style={{ overflowX: 'auto' }}>
          <table className="admin-table">
            <thead>
              <tr><th>Actor</th><th>Action</th><th>Target</th><th>IP</th><th>Time</th></tr>
            </thead>
            <tbody>
              {entries.map((e, i) => (
                <tr key={i}>
                  <td>
                    <div className="user-cell">
                      <div style={{ minWidth: 0 }}>
                        <div className="name">{e.actor}</div>
                        <div className="email">{e.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: 12.5 }}>{e.action}</td>
                  <td><span className="code-inline">{e.target}</span></td>
                  <td style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 11.5, color: 'var(--admin-muted)' }}>{e.ip}</td>
                  <td style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 12, color: 'var(--admin-muted)' }}>{e.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

/* ──────────── SETTINGS ──────────── */
function SettingsSection() {
  const [tab, setTab] = useState<'flags' | 'api' | 'workspace' | 'danger'>('flags')
  const [flags, setFlags] = useState({
    watchdogV2: true,
    regionalBenchmarks: true,
    marketingOptIn: false,
    priceExperiment: true,
    legacySupport: false,
  })

  const toggle = (k: keyof typeof flags) => setFlags((f) => ({ ...f, [k]: !f[k] }))

  return (
    <>
      <div className="admin-tabs">
        {([
          ['flags', 'Feature flags'],
          ['api', 'API keys'],
          ['workspace', 'Workspace'],
          ['danger', 'Danger zone'],
        ] as const).map(([id, label]) => (
          <button key={id} className={`admin-tab ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === 'flags' && (
        <div className="admin-panel">
          <div className="admin-panel-head">
            <h3>Feature flags</h3>
            <span className="head-meta">Production</span>
          </div>
          <div className="admin-panel-body">
            {[
              { k: 'watchdogV2', name: 'Watchdog v2 rollout', desc: 'Gradual rollout of the new rule engine. Currently at 100% of Pro users, 18% of Free.' },
              { k: 'regionalBenchmarks', name: 'Regional speed benchmarks', desc: 'Show users how their speed compares to their region. Uses anonymized aggregate data.' },
              { k: 'marketingOptIn', name: 'Marketing opt-in default', desc: 'Default marketing email consent to checked at signup. Off by GDPR default.' },
              { k: 'priceExperiment', name: 'Annual price experiment (US)', desc: 'A/B test $29.99 vs $34.99 for Pro Annual in the US market.' },
              { k: 'legacySupport', name: 'Legacy iOS 14 support', desc: 'Maintain compatibility with iOS 14. Adds 1.2MB to bundle size.' },
            ].map((f) => (
              <div key={f.k} className="setting-row">
                <div className="setting-info">
                  <div className="name">{f.name}</div>
                  <div className="desc">{f.desc}</div>
                </div>
                <button
                  className={`toggle ${flags[f.k as keyof typeof flags] ? 'on' : ''}`}
                  onClick={() => toggle(f.k as keyof typeof flags)}
                  aria-label={f.name}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'api' && (
        <div className="admin-panel">
          <div className="admin-panel-head">
            <h3>API keys</h3>
            <button className="admin-btn admin-btn-primary">Create key</button>
          </div>
          <div className="admin-panel-body">
            {[
              { name: 'Production · web', key: 'vlx_pk_live_••••7A2f', used: '4h ago' },
              { name: 'Production · mobile', key: 'vlx_pk_live_••••9D3c', used: '2m ago' },
              { name: 'Analytics readonly', key: 'vlx_pk_readonly_••••1B8e', used: '1d ago' },
            ].map((k) => (
              <div key={k.name} className="setting-row">
                <div className="setting-info">
                  <div className="name">{k.name}</div>
                  <div style={{ marginTop: 6 }}><span className="code-inline">{k.key}</span></div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{ fontSize: 11, color: 'var(--admin-muted)', fontFamily: 'var(--font-mono, monospace)' }}>used {k.used}</span>
                  <button className="admin-btn">Rotate</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'workspace' && (
        <div className="admin-panel">
          <div className="admin-panel-head"><h3>Workspace</h3></div>
          <div className="admin-panel-body" style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 520 }}>
            <div>
              <label className="field-label">Legal entity</label>
              <input className="admin-input" defaultValue="Corelink Solutions FZE" />
            </div>
            <div>
              <label className="field-label">Support email</label>
              <input className="admin-input" defaultValue="support@veloxa.app" />
            </div>
            <div>
              <label className="field-label">Billing email</label>
              <input className="admin-input" defaultValue="billing@veloxa.app" />
            </div>
            <div>
              <label className="field-label">Default currency</label>
              <input className="admin-input" defaultValue="USD" />
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <button className="admin-btn admin-btn-primary">Save changes</button>
              <button className="admin-btn">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {tab === 'danger' && (
        <div className="admin-panel">
          <div className="admin-panel-head"><h3>Danger zone</h3></div>
          <div className="admin-panel-body">
            <div className="setting-row">
              <div className="setting-info">
                <div className="name" style={{ color: 'var(--red)' }}>Purge test users</div>
                <div className="desc">Remove all users marked with the <span className="code-inline">test=true</span> flag. Irreversible.</div>
              </div>
              <button className="admin-btn admin-btn-danger">Purge</button>
            </div>
            <div className="setting-row">
              <div className="setting-info">
                <div className="name" style={{ color: 'var(--red)' }}>Rotate master secret</div>
                <div className="desc">Forces re-auth on all sessions and invalidates all API keys. Requires 2FA.</div>
              </div>
              <button className="admin-btn admin-btn-danger">Rotate</button>
            </div>
            <div className="setting-row">
              <div className="setting-info">
                <div className="name" style={{ color: 'var(--red)' }}>Export &amp; close workspace</div>
                <div className="desc">Export all data and permanently close the Veloxa admin workspace. Cannot be undone.</div>
              </div>
              <button className="admin-btn admin-btn-danger">Close workspace</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

/* ──────────── CHARTS ──────────── */
function AreaChart() {
  const revenue = [32, 38, 35, 45, 52, 48, 58, 62, 55, 68, 72, 78, 74, 82, 88, 84, 92, 96, 88, 102, 110, 104, 118, 124, 116, 130, 138, 132, 144, 150]
  const signups = [18, 22, 20, 26, 32, 28, 34, 38, 32, 42, 46, 50, 44, 54, 58, 52, 62, 66, 58, 72, 78, 72, 84, 88, 82, 94, 100, 94, 106, 112]

  const width = 640
  const height = 200
  const pad = 10
  const maxY = Math.max(...revenue, ...signups) * 1.08
  const toPath = (data: number[]) => {
    const dx = (width - pad * 2) / (data.length - 1)
    return data.map((v, i) => `${i === 0 ? 'M' : 'L'} ${pad + i * dx} ${height - pad - (v / maxY) * (height - pad * 2)}`).join(' ')
  }
  const toArea = (data: number[]) => `${toPath(data)} L ${width - pad} ${height - pad} L ${pad} ${height - pad} Z`

  return (
    <div className="chart-wrap">
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" preserveAspectRatio="none">
        <defs>
          <linearGradient id="cyan-grad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#00E0FF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#00E0FF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="violet-grad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#6B4CFF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#6B4CFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((r) => (
          <line key={r} x1={pad} x2={width - pad} y1={height * r} y2={height * r} stroke="#1B2236" strokeDasharray="2 4" />
        ))}
        <path d={toArea(revenue)} fill="url(#cyan-grad)" />
        <path d={toPath(revenue)} fill="none" stroke="#00E0FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d={toArea(signups)} fill="url(#violet-grad)" />
        <path d={toPath(signups)} fill="none" stroke="#6B4CFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

function BarsChart() {
  const data = [
    28, 32, 30, 34, 38, 42, 36, 40, 44, 48, 46, 52, 55, 50, 58, 62, 60, 66, 70, 68, 74, 78, 76, 82, 88, 85, 92, 96, 94, 100,
  ]
  const width = 720
  const height = 200
  const pad = 10
  const barGap = 3
  const barW = (width - pad * 2 - barGap * (data.length - 1)) / data.length
  const maxY = Math.max(...data) * 1.1

  return (
    <div className="chart-wrap">
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" preserveAspectRatio="none">
        <defs>
          <linearGradient id="bar-grad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#00E0FF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#00E0FF" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((r) => (
          <line key={r} x1={pad} x2={width - pad} y1={height * r} y2={height * r} stroke="#1B2236" strokeDasharray="2 4" />
        ))}
        {data.map((v, i) => {
          const h = (v / maxY) * (height - pad * 2)
          return (
            <rect
              key={i}
              x={pad + i * (barW + barGap)}
              y={height - pad - h}
              width={barW}
              height={h}
              fill="url(#bar-grad)"
              rx="2"
            />
          )
        })}
      </svg>
    </div>
  )
}

function DeviceDonut() {
  const data = [
    { label: 'iOS', pct: 58, color: '#00E0FF' },
    { label: 'Android', pct: 34, color: '#6B4CFF' },
    { label: 'iPadOS', pct: 6, color: '#00FFA3' },
    { label: 'Other', pct: 2, color: '#FFB72B' },
  ]
  const R = 58
  const C = 2 * Math.PI * R
  let offset = 0

  return (
    <div className="donut-wrap">
      <svg width="152" height="152" viewBox="0 0 152 152">
        <circle cx="76" cy="76" r={R} fill="none" stroke="#1B2236" strokeWidth="12" />
        {data.map((d, i) => {
          const len = (d.pct / 100) * C
          const dash = `${len} ${C - len}`
          const dashOffset = -offset
          offset += len
          return (
            <circle
              key={i}
              cx="76" cy="76" r={R} fill="none"
              stroke={d.color} strokeWidth="12"
              strokeDasharray={dash}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 76 76)"
              strokeLinecap="butt"
            />
          )
        })}
        <text x="76" y="72" textAnchor="middle" fontSize="20" fontWeight="700" fill="var(--admin-text)" style={{ letterSpacing: '-0.02em' }}>40K</text>
        <text x="76" y="90" textAnchor="middle" fontSize="9" fill="var(--admin-muted)" style={{ letterSpacing: '0.16em', fontFamily: 'var(--font-mono, monospace)', textTransform: 'uppercase' }}>devices</text>
      </svg>
      <div className="donut-legend">
        {data.map((d) => (
          <div key={d.label} className="donut-item">
            <span className="lhs"><span className="swatch" style={{ background: d.color }} />{d.label}</span>
            <span className="rhs">{d.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ──────────── MOCK DATA ──────────── */
const recentUsers = [
  { name: 'Jordan Kadir', email: 'jordan.k@icloud.com', initial: 'J', gradient: 'linear-gradient(135deg, #00E0FF, #6B4CFF)', plan: 'pro', status: 'active', country: 'UAE', mrr: '$6.99', joined: '2h ago' },
  { name: 'Priya Sharma', email: 'priya@veloxa.app', initial: 'P', gradient: 'linear-gradient(135deg, #00FFA3, #00E0FF)', plan: 'pro', status: 'active', country: 'IN', mrr: '$29.99', joined: '5h ago' },
  { name: 'Marcus Allen', email: 'marcus@acme.co', initial: 'M', gradient: 'linear-gradient(135deg, #6B4CFF, #FF3D7F)', plan: 'biz', status: 'active', country: 'UK', mrr: '$149.00', joined: '8h ago' },
  { name: 'Taylor Wong', email: 'taylor.w@gmail.com', initial: 'T', gradient: 'linear-gradient(135deg, #FFB72B, #FF3D7F)', plan: 'trial', status: 'trial', country: 'US', mrr: '$0.00', joined: '12h ago' },
  { name: 'Ravi Desai', email: 'ravi.d@gmail.com', initial: 'R', gradient: 'linear-gradient(135deg, #00E0FF, #00FFA3)', plan: 'free', status: 'active', country: 'IN', mrr: '$0.00', joined: '1d ago' },
  { name: 'Amina Khalil', email: 'amina@outlook.com', initial: 'A', gradient: 'linear-gradient(135deg, #FF3D7F, #6B4CFF)', plan: 'pro', status: 'active', country: 'EG', mrr: '$6.99', joined: '1d ago' },
  { name: 'Luca Moretti', email: 'luca.m@pm.me', initial: 'L', gradient: 'linear-gradient(135deg, #6B4CFF, #00E0FF)', plan: 'pro', status: 'paused', country: 'IT', mrr: '$0.00', joined: '2d ago' },
  { name: 'Sofia Álvarez', email: 'sofia.a@protonmail.com', initial: 'S', gradient: 'linear-gradient(135deg, #00FFA3, #FFB72B)', plan: 'biz', status: 'active', country: 'ES', mrr: '$399.00', joined: '2d ago' },
  { name: 'Kenji Tanaka', email: 'kenji@tanaka.jp', initial: 'K', gradient: 'linear-gradient(135deg, #FF3D7F, #FFB72B)', plan: 'pro', status: 'active', country: 'JP', mrr: '$29.99', joined: '3d ago' },
  { name: 'Olivia Brooks', email: 'olivia.b@gmail.com', initial: 'O', gradient: 'linear-gradient(135deg, #00E0FF, #FF3D7F)', plan: 'free', status: 'active', country: 'AU', mrr: '$0.00', joined: '3d ago' },
  { name: 'Ahmed Hassan', email: 'ahmed.h@veloxa.app', initial: 'A', gradient: 'linear-gradient(135deg, #00E0FF, #6B4CFF)', plan: 'trial', status: 'trial', country: 'UAE', mrr: '$0.00', joined: '4d ago' },
  { name: 'Emma Dubois', email: 'emma.d@gmail.com', initial: 'E', gradient: 'linear-gradient(135deg, #FFB72B, #00FFA3)', plan: 'pro', status: 'active', country: 'FR', mrr: '$6.99', joined: '4d ago' },
]

const transactions = [
  { name: 'Jordan Kadir', email: 'jordan.k@icloud.com', initial: 'J', gradient: 'linear-gradient(135deg, #00E0FF, #6B4CFF)', plan: 'pro', amount: '$6.99', gateway: 'Apple IAP', status: 'succeeded', date: '4m ago' },
  { name: 'Marcus Allen', email: 'marcus@acme.co', initial: 'M', gradient: 'linear-gradient(135deg, #6B4CFF, #FF3D7F)', plan: 'biz', amount: '$149.00', gateway: 'Stripe', status: 'succeeded', date: '28m ago' },
  { name: 'Priya Sharma', email: 'priya@veloxa.app', initial: 'P', gradient: 'linear-gradient(135deg, #00FFA3, #00E0FF)', plan: 'pro', amount: '$29.99', gateway: 'Google Play', status: 'succeeded', date: '52m ago' },
  { name: 'Taylor Wong', email: 'taylor.w@gmail.com', initial: 'T', gradient: 'linear-gradient(135deg, #FFB72B, #FF3D7F)', plan: 'pro', amount: '$6.99', gateway: 'Apple IAP', status: 'failed', date: '1h ago' },
  { name: 'Kenji Tanaka', email: 'kenji@tanaka.jp', initial: 'K', gradient: 'linear-gradient(135deg, #FF3D7F, #FFB72B)', plan: 'pro', amount: '$29.99', gateway: 'Apple IAP', status: 'succeeded', date: '2h ago' },
  { name: 'Sofia Álvarez', email: 'sofia.a@protonmail.com', initial: 'S', gradient: 'linear-gradient(135deg, #00FFA3, #FFB72B)', plan: 'biz', amount: '$399.00', gateway: 'Stripe', status: 'succeeded', date: '3h ago' },
  { name: 'Olivia Brooks', email: 'olivia.b@gmail.com', initial: 'O', gradient: 'linear-gradient(135deg, #00E0FF, #FF3D7F)', plan: 'pro', amount: '$79.99', gateway: 'Apple IAP', status: 'refunded', date: '4h ago' },
]

const activities = [
  { msg: '<strong>Marcus A.</strong> upgraded to Business Pro ($149/mo)', time: '2m ago', source: 'Stripe', color: '#00E0FF' },
  { msg: '<strong>Watchdog v2</strong> rolled out to 100% of Pro users', time: '14m ago', source: 'Deploy', color: '#6B4CFF' },
  { msg: '<strong>Priya S.</strong> started a Pro Annual trial', time: '22m ago', source: 'Google Play', color: '#00FFA3' },
  { msg: '<strong>12 new tickets</strong> assigned to the support queue', time: '34m ago', source: 'Helpdesk', color: '#FFB72B' },
  { msg: '<strong>Stripe</strong> reported 4 failed charges in the EU region', time: '41m ago', source: 'Stripe', color: '#FF3D7F' },
  { msg: '<strong>47,328</strong> scans completed today across 120 countries', time: '1h ago', source: 'Edge', color: '#00E0FF' },
  { msg: '<strong>Kenji T.</strong> renewed Pro Annual ($29.99)', time: '2h ago', source: 'Apple IAP', color: '#00FFA3' },
]

/* ──────────── ICONS ──────────── */
function IconGrid() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>
}
function IconChart() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18" /><path d="M7 14l4-4 4 4 5-5" /></svg>
}
function IconUsers() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
}
function IconCard() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg>
}
function IconRadar() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
}
function IconBell() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" /></svg>
}
function IconChat() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" /></svg>
}
function IconTeam() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 11h-6M19 8v6" /></svg>
}
function IconShield() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
}
function IconCog() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" /></svg>
}
