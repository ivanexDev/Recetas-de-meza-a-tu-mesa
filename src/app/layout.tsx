import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { fraunces, inter } from '@/lib/fonts'
import './globals.css'

export const metadata: Metadata = {
  title: 'Recetas de Meza a tu mesa — Recetas con lo que tienes en casa',
  description:
    'Escribe los ingredientes que tienes en casa y descubre tres recetas con IA: una recomendación principal y dos alternativas, con pasos, tiempos y nutrición.',
  applicationName: 'Recetas de Meza a tu mesa',
  openGraph: {
    title: 'Recetas de Meza a tu mesa — Recetas con lo que tienes en casa',
    description:
      'Escribe los ingredientes que tienes en casa y descubre tres recetas con IA: una recomendación principal y dos alternativas.',
    locale: 'es_ES',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#faf7f2',
}

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="es" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="bg-canvas font-sans text-ink antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:inline-flex focus:h-11 focus:items-center focus:rounded-full focus:bg-ink focus:px-4 focus:text-sm focus:font-semibold focus:text-white"
        >
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  )
}
