'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Reveal } from '@/components/reveal'

export function BrandStory() {
  return (
    <section id="story" className="bg-secondary">
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28 lg:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden bg-muted">
            <Image
              src="/brand-story.png"
              alt="The Youtta World atelier"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-[11px] uppercase tracking-luxe text-muted-foreground">
            Our Philosophy
          </p>
          <h2 className="mt-4 text-balance font-serif text-4xl font-light leading-tight md:text-5xl">
            Designed to be worn for a lifetime, not a season.
          </h2>
          <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
            Youtta World was founded on a simple conviction — that true luxury is
            restraint. We work with a small circle of family-run mills and ateliers
            across Europe to craft garments defined by their material integrity and
            quiet confidence.
          </p>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Every piece is engineered for longevity, refined through countless
            fittings, and finished by hand. No noise. No excess. Only the essential,
            made exceptionally well.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-12 gap-y-6">
            <div>
              <p className="font-serif text-3xl">12</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">
                European ateliers
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl">100%</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">
                Traceable materials
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl">40k+</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">
                Members worldwide
              </p>
            </div>
          </div>
          <Link
            href="/shop"
            className="mt-9 inline-block border border-foreground px-9 py-3.5 text-[11px] font-medium uppercase tracking-luxe transition-colors hover:bg-foreground hover:text-background"
          >
            Discover the House
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
