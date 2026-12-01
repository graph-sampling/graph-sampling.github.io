import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-space-grotesk',
})
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
})

export const metadata: Metadata = {
  title: 'Distributed Graph Sampling — Apache Spark Edition',
  description:
    'An extensible, open-source Python library of distributed graph sampling methods on Apache Spark GraphFrames. One function call, a plugin architecture, and scale beyond a single machine.',
  keywords: [
    'graph sampling',
    'Apache Spark',
    'GraphFrames',
    'distributed computing',
    'big data',
    'Python',
  ],
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a1230',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plexMono.variable} bg-background`}
    >
      <body className="overflow-x-clip font-sans antialiased">{children}</body>
    </html>
  )
}
