'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import Spline from '@splinetool/react-spline'
import { Button } from '@/components/ui/button'
import { profile } from '@/lib/profile'

gsap.registerPlugin(useGSAP)

export default function Home() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [avatarError, setAvatarError] = useState(false)
  const splineSceneUrl = process.env.NEXT_PUBLIC_SPLINE_SCENE_URL
  const hasSplineScene =
    typeof splineSceneUrl === 'string' && splineSceneUrl.trim().length > 0

  useGSAP(
    () => {
      if (!containerRef.current) return

      const ctx = gsap.context(() => {
        gsap.from('.hero-badge', {
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: 'power3.out',
        })
        gsap.from('.hero-title', {
          y: 40,
          opacity: 0,
          duration: 0.9,
          delay: 0.1,
          ease: 'power3.out',
        })
        gsap.from('.hero-text', {
          y: 30,
          opacity: 0,
          duration: 0.8,
          delay: 0.25,
          ease: 'power3.out',
        })
        gsap.from('.hero-actions', {
          y: 20,
          opacity: 0,
          duration: 0.7,
          delay: 0.4,
          ease: 'power3.out',
        })
        gsap.from('.hero-avatar', {
          x: 40,
          opacity: 0,
          duration: 1,
          delay: 0.3,
          ease: 'power3.out',
        })
      }, containerRef)

      return () => ctx.revert()
    },
    { scope: containerRef }
  )

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div
        ref={containerRef}
        className="grid items-center gap-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
      >
        <div className="space-y-8">
          <p className="hero-badge inline-flex items-center rounded-full border border-zinc-700 bg-zinc-900/60 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Portfolio
          </p>

          <div>
            <h1 className="hero-title text-balance text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl md:text-6xl">
              Crafting clean, modern
              <span className="block text-accent">web experiences.</span>
            </h1>
          </div>

          <p className="hero-text max-w-xl text-lg text-zinc-400">
            I build responsive, interactive interfaces using Next.js, TypeScript, and
            beautiful UI components. Scroll around, explore my skills, and say hi.
          </p>

          <div className="hero-actions flex flex-wrap items-center gap-4">
            <Link href="/about">
              <Button size="lg" variant="default">
                About me
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline">
                Let&apos;s talk
              </Button>
            </Link>
          </div>
        </div>

        <div className="relative h-[320px] w-full md:h-[380px]">
          <div className="absolute inset-0 rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950/80 shadow-[0_0_80px_rgba(224,124,76,0.20)] overflow-hidden">
            {hasSplineScene ? (
              <Spline scene={splineSceneUrl as string} />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs text-zinc-500">
                3D preview will appear here once NEXT_PUBLIC_SPLINE_SCENE_URL is
                configured.
              </div>
            )}
          </div>

          <div className="hero-avatar pointer-events-none absolute -bottom-10 -left-4 flex items-end gap-3 rounded-3xl border border-zinc-800/80 bg-zinc-950/90 p-3 backdrop-blur md:-left-10">
            <div className="relative h-16 w-16 overflow-hidden rounded-2xl border border-zinc-800/80">
              {avatarError ? (
                <div className="flex h-full w-full items-center justify-center bg-zinc-900 text-sm font-semibold text-zinc-200">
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
                  sizes="64px"
                  className="object-cover"
                  onError={() => setAvatarError(true)}
                />
              )}
            </div>
            <div className="space-y-0.5 text-sm">
              <p className="font-medium text-zinc-100">{profile.name}</p>
              <p className="text-xs text-zinc-500">{profile.tagline}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
