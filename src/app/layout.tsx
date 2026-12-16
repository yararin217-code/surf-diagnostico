import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://surfista.yaramoreno.com'),
  title: '¿Qué surfista eres en tu casa? | Yara Moreno: The Cool Mom',
  description:
    'Test de 3 minutos sobre la conexión con tu adolescente. Responde y descubre qué surfista eres en tu casa.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans bg-white">{children}</body>
    </html>
  )
}
