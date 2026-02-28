'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button } from '@/components/ui/button'
import { ExternalLink, Code2 } from 'lucide-react'
import { projects } from '@/lib/projects'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function ProjectsPage() {
  const sectionRef = useRef<HTMLElement>(null)
  const [flipped, setFlipped] = useState<number | null>(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return
      const ctx = gsap.context(() => {
        gsap.from('.projects-heading', {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
        })
        gsap.from('.projects-sub', {
          y: 20,
          opacity: 0,
          duration: 0.6,
          delay: 0.1,
          ease: 'power3.out',
        })
        const cards = section.querySelectorAll('.flip-card-wrap')
        gsap.from(cards, {
          scrollTrigger: { trigger: section, start: 'top 75%' },
          y: 50,
          opacity: 0,
          duration: 0.5,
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
      <h1 className="projects-heading section-heading mb-4 text-zinc-100">
        Frontend Projects
      </h1>
      <p className="projects-sub mb-14 text-zinc-500">
        Click a card to flip — built with React, Next.js, and modern web tools.
      </p>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <div
            key={project.title}
            className="flip-card-wrap perspective-1000"
            style={{ minHeight: '280px' }}
          >
            <button
              type="button"
              onClick={() => setFlipped(flipped === i ? null : i)}
              className="flip-card h-full w-full cursor-pointer rounded-2xl border border-zinc-700/80 bg-surface/80 text-left transition-[transform] duration-500 [transform-style:preserve-3d] focus:outline-none focus:ring-2 focus:ring-accent/50"
              style={{
                transform: flipped === i ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              {/* Front */}
              <div className="flip-card-front absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-2xl border border-zinc-700/80 bg-gradient-to-b from-zinc-900 to-zinc-950/90 p-6 [backface-visibility:hidden]">
                <Code2 className="h-12 w-12 text-accent" aria-hidden />
                <h3 className="text-lg font-semibold text-zinc-100">
                  {project.title}
                </h3>
                <p className="text-center text-xs text-zinc-500">
                  Click to flip
                </p>
              </div>
              {/* Back */}
              <div className="flip-card-back absolute inset-0 flex flex-col justify-between rounded-2xl border border-zinc-700/80 bg-zinc-900/95 p-6 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <div>
                  <h3 className="mb-2 text-base font-semibold text-zinc-100">
                    {project.title}
                  </h3>
                  <p className="mb-3 text-sm text-zinc-400">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.url !== '#' && (
                    <Link href={project.url} className="inline-flex">
                      <Button size="sm" variant="default" className="gap-1">
                        View
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    </Link>
                  )}
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex"
                  >
                    <Button size="sm" variant="outline" className="gap-1">
                      GitHub
                      <ExternalLink className="h-3 w-3" />
                    </Button>
                  </Link>
                </div>
              </div>
            </button>
          </div>
        ))}
      </div>

      <div className="mt-14 text-center">
        <Link href="/contact">
          <Button size="lg">
            Get in touch
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </section>
  )
}
