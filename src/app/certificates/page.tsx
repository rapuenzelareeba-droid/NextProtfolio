'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ExternalLink, FileImage } from 'lucide-react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

function CertImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div className="flex aspect-[4/3] w-full items-center justify-center rounded-b-2xl bg-zinc-800/50 p-6 text-center">
        <div className="text-zinc-500">
          <FileImage className="mx-auto mb-2 h-10 w-10" />
          <p className="text-sm">Add image as {src.replace(/^\//, '')}</p>
        </div>
      </div>
    )
  }
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-b-2xl bg-zinc-900/50">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-contain p-2"
        onError={() => setFailed(true)}
      />
    </div>
  )
}

const ciscoCerts = [
  { title: 'HTML Essentials', img: '/certificates/cisco-html.png', issuer: 'Cisco Networking Academy · Saylani Welfare', date: 'Dec 2025' },
  { title: 'CSS Essentials', img: '/certificates/cisco-css.png', issuer: 'Cisco Networking Academy · Saylani Welfare', date: 'Dec 2025' },
  { title: 'JavaScript Essentials 1', img: '/certificates/cisco-js.png', issuer: 'Cisco Networking Academy · Saylani Welfare', date: 'Dec 2025' },
]

const internshipCerts = [
  { title: 'Web Development Internship', img: '/certificates/hex-internship.png', issuer: 'Hex Softwares Pvt. Ltd.', date: 'Nov 2025', type: 'Offer Letter' },
  { title: 'Frontend Development Internship', img: '/certificates/codealpha-internship.png', issuer: 'CodeAlpha', date: 'Oct–Nov 2025' },
  { title: 'Front End Development Internship', img: '/certificates/apexcify-internship.png', issuer: 'Apexcify Technologys', date: 'Nov–Dec 2025' },
]

export default function CertificatesPage() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return
      const ctx = gsap.context(() => {
        gsap.from('.cert-heading', {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
        })
        gsap.from('.cert-sub', {
          y: 20,
          opacity: 0,
          duration: 0.6,
          delay: 0.1,
          ease: 'power3.out',
        })
        const cards = section.querySelectorAll('.cert-card')
        gsap.from(cards, {
          scrollTrigger: { trigger: section, start: 'top 80%', end: 'bottom 20%' },
          y: 50,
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
      <h1 className="cert-heading section-heading mb-4 text-zinc-100">Certificates & Internships</h1>
      <p className="cert-sub mb-14 text-zinc-500">
        Courses and internships completed.
      </p>

      <div className="mb-16">
        <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold text-zinc-200">
          <Badge variant="secondary">Cisco</Badge>
          Cisco Networking Academy
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ciscoCerts.map((cert) => (
            <Card
              key={cert.title}
              className="cert-card overflow-hidden border-zinc-700/80 transition-shadow hover:shadow-lg hover:shadow-accent/10"
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{cert.title}</CardTitle>
                <p className="text-xs text-zinc-500">{cert.issuer} · {cert.date}</p>
              </CardHeader>
              <CardContent className="p-0">
                <CertImage src={cert.img} alt={cert.title} />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold text-zinc-200">
          <Badge>Internships</Badge>
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {internshipCerts.map((cert) => (
            <Card
              key={cert.title}
              className="cert-card overflow-hidden border-zinc-700/80 transition-shadow hover:shadow-lg hover:shadow-accent/10"
            >
              <CardHeader className="pb-2">
                <div className="flex flex-wrap items-center gap-2">
                  <CardTitle className="text-base">{cert.title}</CardTitle>
                  {cert.type && <Badge variant="outline">{cert.type}</Badge>}
                </div>
                <p className="text-xs text-zinc-500">{cert.issuer} · {cert.date}</p>
              </CardHeader>
              <CardContent className="p-0">
                <CertImage src={cert.img} alt={cert.title} />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center">
        <Link href="/contact">
          <Button variant="outline" size="lg">
            Get in touch
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </section>
  )
}
