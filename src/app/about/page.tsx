'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { profile } from '@/lib/profile'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const [avatarError, setAvatarError] = useState(false)

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return
      const ctx = gsap.context(() => {
        gsap.from('.about-heading', {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
        })
        gsap.from('.about-sub', {
          y: 20,
          opacity: 0,
          duration: 0.6,
          delay: 0.1,
          ease: 'power3.out',
        })
        const cards = section.querySelectorAll('.about-card')
        gsap.from(cards, {
          scrollTrigger: { trigger: section, start: 'top 75%' },
          y: 40,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
        })
      }, section)
      return () => ctx.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section ref={sectionRef} className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="about-heading section-heading mb-4 text-zinc-100">About</h1>
      <p className="about-sub mb-10 text-zinc-500">Get to know me better.</p>

      <div className="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-start">
        <div className="space-y-6">
          <Card className="about-card border-zinc-700/80">
            <CardHeader>
              <CardTitle>Who I am</CardTitle>
              <CardDescription>
                I&apos;m {profile.name.split(' ')[0]} — a frontend developer and student at GIAIC & SMIT, passionate about
                building fast, accessible, and user-friendly web experiences. I also write on Fiverr
                and enjoy turning ideas into reality with code.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="about-card border-zinc-700/80">
            <CardHeader>
              <CardTitle>What I do</CardTitle>
              <CardDescription>
                I focus on front-end and full-stack development with React, Next.js, TypeScript,
                GSAP, and Shadcn. I care about performance, design, and maintainable code, and
                I&apos;ve completed internships in web and frontend development.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="about-card border-zinc-700/80">
            <CardHeader>
              <CardTitle>Beyond code</CardTitle>
              <CardDescription>
                When I&apos;m not coding, I stay updated with tech trends, explore new tools, and
                help others learn. Check my{' '}
                <span className="font-semibold text-zinc-200">Certificates</span> and{' '}
                <span className="font-semibold text-zinc-200">Figma</span> work, and reach out on the
                Contact page.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <Card className="about-card mx-auto flex w-full max-w-sm flex-col items-center gap-4 border-zinc-700/80 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950/90">
          <div className="relative mt-2 h-40 w-40 overflow-hidden rounded-3xl border border-zinc-700/80">
            {avatarError ? (
              <div className="flex h-full w-full items-center justify-center bg-zinc-900 text-xl font-semibold text-zinc-200">
                {profile.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .toUpperCase()}
              </div>
            ) : (
              <Image
                src={profile.photo}
                alt={profile.name}
                fill
                sizes="160px"
                className="object-cover"
                onError={() => setAvatarError(true)}
              />
            )}
          </div>
          <div className="pb-2 text-center">
            <p className="text-base font-semibold text-zinc-100">{profile.name}</p>
            <p className="text-sm text-zinc-500">{profile.tagline}</p>
          </div>
        </Card>
      </div>
    </section>
  )
}
