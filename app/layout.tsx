import { Analytics } from '@vercel/analytics/next'
import localFont from 'next/font/local'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geist = localFont({ src: './fonts/geist-latin-variable.woff2', weight: '100 900', style: 'normal', display: 'swap', variable: '--font-geist-sans' })
const geistMono = localFont({ src: './fonts/geist-mono-latin-variable.woff2', weight: '100 900', style: 'normal', display: 'swap', variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Dr. Edu Mourão | Cirurgião-Dentista',
  description: 'Conheça o Dr. Edu Mourão, informações profissionais, agendamento de consultas e localização da clínica.',
  openGraph: {
    title: 'Dr. Edu Mourão | Cirurgião-Dentista',
    description: 'Cada sorriso, uma história.',
    images: ['/images/dr-edu-logo.png'],
    type: 'website',
    locale: 'pt_BR',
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
