import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import localFont from 'next/font/local'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

// IBM Plex Sans Arabic for Arabic text
const ibmPlexArabic = localFont({
  src: [
    { path: '../public/fonts/IBMPlexSansArabic-Regular.woff2',  weight: '400', style: 'normal' },
    { path: '../public/fonts/IBMPlexSansArabic-Medium.woff2',   weight: '500', style: 'normal' },
    { path: '../public/fonts/IBMPlexSansArabic-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: '../public/fonts/IBMPlexSansArabic-Bold.woff2',     weight: '700', style: 'normal' },
  ],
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
