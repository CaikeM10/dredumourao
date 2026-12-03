import { Analytics } from '@vercel/analytics/next'
import localFont from 'next/font/local'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geist = localFont({ src: './fonts/geist-latin-variable.woff2', weight: '100 900', style: 'normal', display: 'swap', variable: '--font-geist-sans' })
const geistMono = localFont({ src: './fonts/geist-mono-latin-variable.woff2', weight: '100 900', style: 'normal', display: 'swap', variable: '--font-geist-mono' })

// Prefer the configured public origin, then Vercel's production hostname.
// Never use a temporary preview hostname as the official sharing URL.
const metadataBase = new URL(
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000'),
)
const socialTitle = 'Dr. Edu Mourão | Cirurgião-Dentista'
const socialDescription = 'Cada sorriso, uma história. Conheça o Dr. Edu Mourão, agende sua consulta e encontre informações sobre seu atendimento odontológico.'
const socialImage = {
  url: new URL('/images/og-image.png', metadataBase).toString(),
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: 'Dr. Edu Mourão — Cirurgião-Dentista | CRO 15260. Cada sorriso, uma história.',
}

export const metadata: Metadata = {
  metadataBase,
  title: socialTitle,
  description: socialDescription,
  openGraph: {
    title: socialTitle,
    description: socialDescription,
    siteName: 'Dr. Edu Mourão',
    images: [socialImage],
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: socialTitle,
    description: socialDescription,
    images: [socialImage],
  },
  icons: {
    icon: '/images/dr-edu-logo.png',
    apple: '/images/dr-edu-logo.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0d0d0d',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className="bg-background">
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
