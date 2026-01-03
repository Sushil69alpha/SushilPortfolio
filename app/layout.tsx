import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import CustomCursor from '@/components/CustomCursor'

export const metadata: Metadata = {
  title: 'Sushil Kumar B | Software & AI Engineer',
  description: 'Software & AI Engineer | Computer Science Graduate. Building practical AI-driven and full-stack solutions with real-world impact.',
  keywords: ['Software Engineer', 'AI Engineer', 'Full Stack Developer', 'Machine Learning', 'Computer Science'],
  authors: [{ name: 'Sushil Kumar B' }],
  openGraph: {
    title: 'Sushil Kumar B | Software & AI Engineer',
    description: 'Software & AI Engineer | Computer Science Graduate',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <CustomCursor />
        <Navigation />
        {children}
      </body>
    </html>
  )
}

