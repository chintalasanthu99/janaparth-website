import type { Metadata } from 'next'

import { Geist, Geist_Mono } from 'next/font/google'

import { Analytics } from '@vercel/analytics/next'

import './globals.css'

const geist = Geist({
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://janaparth.in'),

  title: {
    default: 'Janaparth Academy',
    template: '%s | Janaparth Academy',
  },

  description:
    'Janaparth Academy is a structured government exam learning platform offering video courses, PDF materials, preparation tracking, and guided learning workflows for aspirants.',

  keywords: [
    'government exam preparation',
    'APPSC preparation',
    'government jobs learning app',
    'competitive exams',
    'online learning platform',
    'video courses',
    'PDF learning materials',
    'exam preparation app',
    'APPSC ASO',
    'Forest Services preparation',
  ],

  authors: [
    {
      name: 'Janaparth Academy',
    },
  ],

  creator: 'Janaparth Academy',

  publisher: 'Janaparth Academy',

  applicationName: 'Janaparth Academy',

  category: 'education',

  alternates: {
    canonical: 'https://janaparth.in',
  },

  openGraph: {
    title: 'Janaparth Academy',

    description:
      'Structured learning platform for government exam aspirants with video learning, PDFs, and preparation workflows.',

    url: 'https://janaparth.in',

    siteName: 'Janaparth Academy',

    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Janaparth Academy',
      },
    ],

    locale: 'en_IN',

    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',

    title: 'Janaparth Academy',

    description:
      'Structured government exam preparation platform with video learning and guided workflows.',

    images: ['/og-image.png'],
  },

  icons: {
    icon: '/favicon.ico',
    apple: '/apple-icon.png',
  },

  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">

     <body
  className={`${geist.className} font-sans antialiased bg-background text-foreground`}
>
        {children}

        {process.env.NODE_ENV === 'production' && (
          <Analytics />
        )}
      </body>

    </html>
  )
}