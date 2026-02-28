'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Github, Linkedin, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { profile } from '@/lib/profile'
import { socials } from '@/lib/socials'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="section-heading mb-4 text-zinc-100">Contact</h1>
      <p className="mb-12 text-zinc-500">
        Send a message and I&apos;ll get back to you.
      </p>

      <div className="mb-10 flex flex-wrap items-center justify-center gap-6">
        <Link
          href={socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-lg border border-zinc-700/80 bg-zinc-900/60 px-4 py-3 text-zinc-300 transition-colors hover:border-accent/50 hover:text-accent"
        >
          <Github className="h-5 w-5" aria-hidden />
          <span className="text-sm font-medium">GitHub</span>
        </Link>
        <Link
          href={socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-lg border border-zinc-700/80 bg-zinc-900/60 px-4 py-3 text-zinc-300 transition-colors hover:border-accent/50 hover:text-accent"
        >
          <Linkedin className="h-5 w-5" aria-hidden />
          <span className="text-sm font-medium">LinkedIn</span>
        </Link>
        <Link
          href={`mailto:${socials.email}`}
          className="flex items-center gap-2 rounded-lg border border-zinc-700/80 bg-zinc-900/60 px-4 py-3 text-zinc-300 transition-colors hover:border-accent/50 hover:text-accent"
        >
          <Mail className="h-5 w-5" aria-hidden />
          <span className="text-sm font-medium">Email</span>
        </Link>
      </div>

      <p className="mb-8 text-center text-sm text-zinc-500">
        {profile.name} · {profile.pronouns} · {socials.email}
      </p>

      <div className="mx-auto max-w-xl">
        {submitted ? (
          <Card className="p-6 text-center md:p-8">
            <p className="text-lg text-zinc-100">
              Thanks for your message! I&apos;ll reply as soon as I can.
            </p>
          </Card>
        ) : (
          <Card className="space-y-6 p-6 md:p-8">
            <form onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-zinc-300">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full rounded-lg border border-zinc-700 bg-dark px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-zinc-300">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-lg border border-zinc-700 bg-dark px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-zinc-300">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full resize-none rounded-lg border border-zinc-700 bg-dark px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  placeholder="Your message..."
                />
              </div>
              <Button type="submit" size="lg" className="mt-2 w-full">
                Send message
              </Button>
            </form>
          </Card>
        )}
      </div>
    </section>
  )
}
