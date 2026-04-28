import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms of Service — Veloxa',
  description: 'Veloxa Terms of Service. The rules for using our app and services.',
}

export default function TermsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-orb page-orb-1" />
        <div className="page-orb page-orb-2" />
        <div className="page-grid-bg" />
        <div className="page-hero-inner">
          <div className="eyebrow">Legal</div>
          <h1 className="page-title">
            Terms of{' '}
            <span className="grad-shimmer">Service.</span>
          </h1>
          <p className="page-lead">
            The rules for using Veloxa. Written plainly so you actually know what you&apos;re agreeing to.
          </p>
          <div className="page-meta">Last updated: April 18, 2026 · Effective: April 18, 2026</div>
        </div>
      </section>

      <div className="page-body">
        <aside className="toc toc-pro">
          <div className="toc-label">On this page</div>
          {[
            ['#s1', '01', 'Acceptance'],
            ['#s2', '02', 'Who can use Veloxa'],
            ['#s3', '03', 'What Veloxa does'],
            ['#s4', '04', 'What Veloxa does not do'],
            ['#s5', '05', 'Your account'],
            ['#s6', '06', 'Subscriptions'],
            ['#s7', '07', 'Acceptable use'],
            ['#s8', '08', 'Our IP'],
            ['#s9', '09', 'Disclaimer'],
            ['#s10', '10', 'Liability'],
            ['#s11', '11', 'Governing law'],
            ['#s12', '12', 'Changes'],
            ['#contact', '13', 'Contact'],
          ].map(([href, num, label]) => (
            <a key={href} href={href}><span className="num">{num}</span>{label}</a>
          ))}
        </aside>

        <div className="content">
          <div className="tldr tldr-pro">
            <div className="tldr-label">The short version</div>
            <div className="tldr-grid">
              {[
                { yes: true, text: 'You can use Veloxa if you\'re 13+ and not banned' },
                { yes: true, text: 'Free tier works with no account required' },
                { yes: true, text: 'We own the app; you own your data' },
                { yes: true, text: 'We can suspend accounts that abuse the service' },
                { yes: false, text: 'Don\'t reverse-engineer or resell Veloxa' },
                { yes: false, text: 'Don\'t use it to scan networks you don\'t own' },
                { yes: false, text: 'We\'re not liable if the speed test is inaccurate' },
                { yes: false, text: 'Disputes governed by UAE law' },
              ].map((item, i) => (
                <div key={i} className={`tldr-item ${item.yes ? 'yes' : 'no'}`}>
                  <svg width="16" height="16" style={{ flexShrink: 0, marginTop: 2, color: item.yes ? 'var(--mint)' : 'var(--muted2)' }}>
                    <use href={item.yes ? '#ei-check' : '#ei-cross'} />
                  </svg>
                  {item.text}
                </div>
              ))}
            </div>
          </div>

          <h2 id="s1"><span className="num">01</span>Acceptance</h2>
          <p>By downloading, installing, or using Veloxa, you agree to these Terms. If you don&apos;t agree, don&apos;t use the app. These Terms form a binding agreement between you and Corelink Solutions FZE (&ldquo;we,&rdquo; &ldquo;us,&rdquo; &ldquo;our&rdquo;).</p>
          <p>Using Veloxa also means you accept our <Link href="/privacy">Privacy Policy</Link>, <Link href="/cookies">Cookie Policy</Link>, and for paid plans, our <Link href="/pricing">Subscription Policy</Link>.</p>

          <h2 id="s2"><span className="num">02</span>Who can use Veloxa</h2>
          <p>You must be at least 13 years old. If you&apos;re under 18, you need permission from a parent or legal guardian. You may not use Veloxa if we&apos;ve previously terminated your account for violating these Terms.</p>
          <p>Veloxa is available worldwide, but we make no representation that it complies with local laws in every jurisdiction. If local law prohibits you from using network scanning apps, don&apos;t use Veloxa.</p>

          <h2 id="s3"><span className="num">03</span>What Veloxa does</h2>
          <p>Veloxa is a mobile application that:</p>
          <p className="muted">
            • Measures internet connection speed (download, upload, ping, jitter, packet loss).<br />
            • Scans the local area network (LAN) you&apos;re connected to and lists discovered devices.<br />
            • Monitors network activity and sends alerts when new devices join your network.<br />
            • Provides guidance on how to block devices via your router&apos;s admin panel.
          </p>
          <div className="highlight-box">
            <strong>Veloxa operates on your local network only.</strong> We do not intercept, read, decrypt, or store any internet traffic (websites, messages, passwords, files) passing through your connection.
          </div>

          <h2 id="s4"><span className="num">04</span>What Veloxa does not do</h2>
          <p className="muted">
            • Veloxa does not block devices — only your router can do that. We provide instructions.<br />
            • Veloxa does not guarantee the accuracy of speed tests to within any specific margin.<br />
            • Veloxa does not provide legal, security, or professional network administration advice.<br />
            • Veloxa does not access or monitor networks you are not connected to.
          </p>

          <h2 id="s5"><span className="num">05</span>Your account</h2>
          <p>For the Free tier, no account is needed. For paid plans, you create an account using email+password, Apple Sign In, or Google Sign In.</p>
          <p>You are responsible for:</p>
          <p className="muted">
            • Keeping your login credentials confidential.<br />
            • All activity that occurs under your account.<br />
            • Notifying us immediately at <a href="mailto:support@veloxa.app">support@veloxa.app</a> if you suspect unauthorized access.
          </p>
          <p>We can terminate your account if you violate these Terms. Account deletion requests are handled within 14 days, with a 14-day grace period if you change your mind.</p>

          <h2 id="s6"><span className="num">06</span>Subscriptions</h2>
          <p>Paid features are governed by our <Link href="/pricing">Subscription Policy</Link>, which covers billing, trials, cancellation, and refunds. That document is incorporated into these Terms by reference.</p>
          <p>In summary: subscriptions auto-renew, trials don&apos;t charge you if you cancel in time, and refunds go through Apple or Google except for Business plans.</p>

          <h2 id="s7"><span className="num">07</span>Acceptable use</h2>
          <p>You agree not to use Veloxa to:</p>
          <p className="muted">
            • Scan networks you do not own or have explicit permission to scan.<br />
            • Attempt to discover vulnerabilities in other people&apos;s networks or devices.<br />
            • Reverse-engineer, decompile, or disassemble the Veloxa app.<br />
            • Scrape, resell, or commercialize Veloxa data or services without our written permission.<br />
            • Attempt to overload or disrupt our speed test servers.<br />
            • Create multiple free accounts to circumvent usage limits.
          </p>
          <p>Violation of these rules may result in immediate account suspension and, where applicable, legal action.</p>

          <h2 id="s8"><span className="num">08</span>Our intellectual property</h2>
          <p>The Veloxa app, brand, logo, name, design, and underlying technology are owned by Corelink Solutions FZE and protected by copyright, trademark, and other intellectual property laws.</p>
          <p>We grant you a limited, non-exclusive, non-transferable license to use the app for your personal, non-commercial use. This license does not include the right to sublicense, sell, copy, modify, or create derivative works from Veloxa.</p>
          <p>Your own data (speed test results, device names you&apos;ve assigned, notes) belongs to you. We process it as described in our Privacy Policy.</p>

          <h2 id="s9"><span className="num">09</span>Disclaimer of warranties</h2>
          <p>Veloxa is provided &ldquo;as is&rdquo; and &ldquo;as available.&rdquo; We make no warranties, express or implied, including:</p>
          <p className="muted">
            • That the app will be error-free or uninterrupted.<br />
            • That speed test results will be accurate to any specific tolerance.<br />
            • That the device scanner will detect all devices on your network.<br />
            • That Watchdog alerts will be delivered without delay.
          </p>
          <div className="highlight-box warn">
            <strong>Do not rely on Veloxa as your sole security measure.</strong> If you suspect a serious network intrusion, contact your ISP and, if appropriate, local authorities.
          </div>

          <h2 id="s10"><span className="num">10</span>Limitation of liability</h2>
          <p>To the maximum extent permitted by law, Corelink Solutions FZE shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of Veloxa, including but not limited to:</p>
          <p className="muted">
            • Loss of data or business.<br />
            • Inaccurate speed measurements relied upon for business decisions.<br />
            • Failure to detect an unauthorized device on your network.<br />
            • Delays in Watchdog notifications.
          </p>
          <p>Our total liability to you for any claim arising from these Terms shall not exceed the amount you paid us in the 12 months prior to the claim, or $50 USD, whichever is greater.</p>

          <h2 id="s11"><span className="num">11</span>Governing law</h2>
          <p>These Terms are governed by the laws of the United Arab Emirates, specifically the regulations of the Ajman Free Zone where Corelink Solutions FZE is incorporated.</p>
          <p>Any disputes will first be attempted to be resolved through good-faith negotiation. If not resolved within 30 days, disputes will be submitted to arbitration under the rules of the Dubai International Arbitration Centre (DIAC), conducted in English.</p>

          <h2 id="s12"><span className="num">12</span>Changes to these Terms</h2>
          <p>We may update these Terms. We&apos;ll notify you of material changes via email (if you have an account) and by posting the updated version here with a new effective date. Continued use of Veloxa after the effective date means you accept the revised Terms.</p>
          <p>If you disagree with changes, your remedy is to stop using Veloxa and, if applicable, cancel your subscription before the effective date.</p>

          <div className="contact-card contact-card-pro" id="contact">
            <h3>Questions about these Terms?</h3>
            <p>We&apos;re happy to explain anything in plain English. Email us.</p>
            <div className="contact-lines">
              <div><span className="label">Legal</span><a href="mailto:legal@veloxa.app">legal@veloxa.app</a></div>
              <div><span className="label">Support</span><a href="mailto:support@veloxa.app">support@veloxa.app</a></div>
              <div><span className="label">Post</span><span style={{ color: 'var(--muted)' }}>Corelink Solutions FZE · Ajman Free Zone · UAE</span></div>
            </div>
          </div>

          <div className="legal-nav">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/pricing">Subscription Policy</Link>
            <Link href="/cookies">Cookie Policy</Link>
            <Link href="/support">Support</Link>
          </div>
        </div>
      </div>
    </>
  )
}
