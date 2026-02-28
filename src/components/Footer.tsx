import Link from 'next/link'
import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '@/lib/profile'
import { socials } from '@/lib/socials'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-zinc-800/50 bg-surface/50 py-6">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-zinc-500">
          © {year} {profile.name}. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <div className="flex gap-4">
            <Link
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-accent transition-colors"
            >
              <Github className="h-4 w-4" aria-label="GitHub" />
            </Link>
            <Link
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-accent transition-colors"
            >
              <Linkedin className="h-4 w-4" aria-label="LinkedIn" />
            </Link>
            <Link
              href={`mailto:${socials.email}`}
              className="text-zinc-500 hover:text-accent transition-colors"
            >
              <Mail className="h-4 w-4" aria-label="Email" />
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm text-zinc-500">
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <Link href="/about" className="hover:text-accent transition-colors">
              About
            </Link>
            <Link href="/skills" className="hover:text-accent transition-colors">
              Skills
            </Link>
            <Link href="/projects" className="hover:text-accent transition-colors">
              Projects
            </Link>
            <Link href="/figma" className="hover:text-accent transition-colors">
              Figma
            </Link>
            <Link href="/certificates" className="hover:text-accent transition-colors">
              Certificates
            </Link>
            <Link href="/contact" className="hover:text-accent transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
