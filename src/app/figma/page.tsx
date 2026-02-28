'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ExternalLink, Figma } from 'lucide-react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const figmaDesigns = [
  { title: 'Areeba — Design 1', url: 'https://www.figma.com/design/KQ4gtIggqpWbTy44psWlE6/Areeba?node-id=0-1&t=XDZCyFL7bnKS8Fqy-1' },
  { title: 'AREEBA — Design 2', url: 'https://www.figma.com/design/lT6a5AXtoPyQjINKIwAkN7/AREEBA?node-id=0-1&t=ShUJEkqP1crvHNOl-1' },
  { title: 'AREEBA — Design 3', url: 'https://www.figma.com/design/Bg65oUsCmjGXnChxBydpl2/AREEBA--?node-id=0-1&t=XWDQ2g2HGy8ntDUC-1' },
  { title: 'Areeba — Design 4', url: 'https://www.figma.com/design/6XDx7lC6QLY8hIvDWiQZiz/Areeba?node-id=0-1&t=MO8uJlrrbG9ios03-1' },
  { title: 'AREEBA — Design 5', url: 'https://www.figma.com/design/u7QBAvoB1K9OlafInlWes7/AREEBA?node-id=0-1&t=wW0UyhEb2V71u0ly-1' },
  { title: 'Areeba — Design 6', url: 'https://www.figma.com/design/uwpZ1JQcdAtP7MZPB5xYGB/Areeba?node-id=0-1&t=XOih41O9M9rz3gRo-1' },
  { title: 'Areeba — Design 7', url: 'https://www.figma.com/design/KQ4gtIggqpWbTy44psWlE6/Areeba?t=KTPWhZMRiE4mO9QE-1' },
]

export default function FigmaPage() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!sectionRef.current) return
      const ctx = gsap.context(() => {
        gsap.from('.figma-heading', {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
        })
        gsap.from('.figma-sub', {
          y: 20,
          opacity: 0,
          duration: 0.6,
          delay: 0.1,
          ease: 'power3.out',
        })
        const cards = sectionRef.current.querySelectorAll('.figma-card')
        gsap.from(cards, {
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
          y: 24,
          opacity: 0.6,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power3.out',
        })
      }, sectionRef)
      return () => ctx.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section ref={sectionRef} className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="figma-heading section-heading mb-4 text-zinc-100">Figma Designs</h1>
      <p className="figma-sub mb-14 text-zinc-500">
        UI/UX and front-end design work on Figma.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {figmaDesigns.map((design, i) => (
          <Card
            key={`${design.url}-${i}`}
            className="figma-card group overflow-hidden border-zinc-700/80 transition-all hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10"
          >
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Figma className="h-5 w-5 text-zinc-400 group-hover:text-accent transition-colors" />
                <CardTitle className="text-base text-zinc-200">{design.title}</CardTitle>
              </div>
              <CardDescription className="text-zinc-400">Open in Figma</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Link
                href={design.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
              >
                View design
                <ExternalLink className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
        <Badge variant="secondary" className="text-xs">Figma</Badge>
        <Link href="/certificates">
          <Button variant="outline" size="lg">
            Certificates
          </Button>
        </Link>
        <Link href="/contact">
          <Button size="lg">
            Contact
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </section>
  )
}
