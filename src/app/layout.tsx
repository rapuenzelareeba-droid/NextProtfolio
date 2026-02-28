import type { Metadata } from 'next'
import './globals.css'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { profile } from '@/lib/profile'

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.title}`,
  description: `Portfolio of ${profile.name} — ${profile.tagline}. Skills, projects, certificates, and contact.`,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
