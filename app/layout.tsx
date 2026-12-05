import { Analytics } from '@vercel/analytics/next'
import { DM_Serif_Display, Inter, Space_Grotesk } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const bodyFont = Inter({ variable: '--font-inter', subsets: ['latin'] })
const displayFont = Space_Grotesk({ variable: '--font-space-grotesk', subsets: ['latin'] })
const editorialFont = DM_Serif_Display({ variable: '--font-dm-serif', weight: '400', subsets: ['latin'] })

const siteUrl = 'https://v0-aquin.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  other: {
    'google-site-verification': 'QPi9R0bFBroj6xpoSYsacRcVUXlCOIFNcmi6sBn7M7Y',
  },
  title: 'Aquin Anil — Student & Aspiring Software Developer',
  description: 'Aquin Anil is a student and aspiring software developer from Kerala, India, interested in web development, cybersecurity, artificial intelligence, and software development.',
  keywords: [
    'Aquin Anil',
    'Aquin Anil developer',
    'developer portfolio',
    'aspiring software developer',
    'cybersecurity',
    'artificial intelligence',
    'web development projects',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Aquin Anil — Student & Aspiring Software Developer',
    description: 'A student and technology enthusiast from Kerala exploring web development, cybersecurity, artificial intelligence, and software development.',
    siteName: 'Aquin Anil',
  },
  twitter: {
    card: 'summary',
    title: 'Aquin Anil — Student & Aspiring Software Developer',
    description: 'A student and technology enthusiast from Kerala exploring web development, cybersecurity, artificial intelligence, and software development.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#090B0D',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${displayFont.variable} ${editorialFont.variable} antialiased`}>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Aquin Anil',
              url: siteUrl,
              jobTitle: 'Student and Aspiring Software Developer',
              description: 'Student and technology enthusiast interested in software development, cybersecurity, artificial intelligence, and web development.',
              knowsAbout: ['Software Development', 'Artificial Intelligence', 'Cybersecurity', 'Web Development'],
              sameAs: ['https://github.com/aquinanil79-web', 'https://www.linkedin.com/in/aquin-anil/'],
            }),
          }}
        />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
