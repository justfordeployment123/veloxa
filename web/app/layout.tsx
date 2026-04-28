import type { Metadata } from 'next'
import { Sora, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import SvgDefs from '@/components/SvgDefs'

const sora = Sora({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-sora',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Veloxa — Speed · Signal · Security for Your WiFi',
  description: 'Veloxa tests your speed, finds every device on your network, and tells you the moment something new shows up.',
  keywords: ['wifi speed test', 'network monitor', 'signal strength', 'device scanner'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${jetbrainsMono.variable}`}>
      <body style={{ fontFamily: 'var(--font-sora), Sora, sans-serif' }}>
        <SvgDefs />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
