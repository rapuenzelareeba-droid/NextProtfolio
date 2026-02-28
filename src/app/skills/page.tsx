'use client'

import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const frontendSkills = [
  'HTML5 / Semantic Markup',
  'CSS3 / SCSS',
  'JavaScript (ES6+)',
  'TypeScript',
  'Responsive Layouts',
  'Accessible UI (a11y basics)',
  'Dark & Light mode design',
]

const animationSkills = [
  'GSAP (timelines, scroll animations)',
  'Smooth page transitions',
  'Micro-interactions & hover states',
  'Animations that respect performance',
]

const backendSkills = [
  'Node.js',
  'Express.js',
  'REST API design',
  'MongoDB (Mongoose basics)',
  'Postman for API testing',
]

const toolsSkills = [
  'WordPress (customizing themes)',
  'Git & GitHub',
  'VS Code / Cursor',
  'Figma → Frontend handoff',
  'Basic SEO',
]

export default function SkillsPage() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      const ctx = gsap.context(() => {
        gsap.from('.skills-heading', {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
        })
        gsap.from('.skills-sub', {
          y: 20,
          opacity: 0,
          duration: 0.6,
          delay: 0.1,
          ease: 'power3.out',
        })
        const cards = section.querySelectorAll('.skills-card')
        gsap.from(cards, {
          scrollTrigger: { trigger: section, start: 'top 75%' },
          y: 40,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
        })
      }, section)

      return () => ctx.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section ref={sectionRef} className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="skills-heading section-heading mb-4 text-zinc-100">Skills</h1>
      <p className="skills-sub mb-10 text-zinc-500">
        Technologies and tools I use to craft modern web experiences.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="skills-card border-zinc-700/80 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950/80">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Badge variant="secondary">Frontend</Badge>
              Core web skills
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-zinc-300">
              {frontendSkills.map((skill) => (
                <li key={skill} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="skills-card border-zinc-700/80">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Badge variant="outline">Animation</Badge>
              GSAP & interactions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-zinc-300">
              {animationSkills.map((skill) => (
                <li key={skill} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="skills-card border-zinc-700/80">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Badge variant="secondary">Backend</Badge>
              APIs & data
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-zinc-300">
              {backendSkills.map((skill) => (
                <li key={skill} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="skills-card border-zinc-700/80">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Badge>Tools</Badge>
              Platforms & workflow
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-zinc-300">
              {toolsSkills.map((skill) => (
                <li key={skill} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

