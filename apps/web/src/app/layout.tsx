import type { Metadata } from 'next'
import { Inter, IBM_Plex_Sans_Arabic } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

// IBM Plex Sans Arabic loaded directly from Google Fonts — no local files needed
const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Nudge — نظام الحجز والاشتراكات',
    template: '%s | Nudge',
  },
  description: 'برنامج الحجز والاشتراكات الأذكى لمشروعك. موقع احترافي، دفع اونلاين، واتساب أوتوماتيك، وتقارير متكاملة.',
  metadataBase: new URL('https://nudge.app'),
  keywords: ['حجز اونلاين', 'نادي رياضي', 'صالون', 'اشتراكات', 'برنامج حجز', 'WhatsApp'],
  authors: [{ name: 'Nudge' }],
  creator: 'Nudge',
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    url: 'https://nudge.app',
    siteName: 'Nudge',
    title: 'Nudge — نظام الحجز والاشتراكات',
    description: 'برنامج الحجز والاشتراكات الأذكى لمشروعك',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Nudge' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nudge — نظام الحجز والاشتراكات',
    description: 'برنامج الحجز والاشتراكات الأذكى لمشروعك',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${inter.variable} ${ibmPlexArabic.variable} font-arabic antialiased`}>
        {children}
      </body>
    </html>
  )
}
