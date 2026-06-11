'use client'

import { Star } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const reviews = [
  {
    name: 'Amara O.',
    location: 'London, UK',
    rating: 5,
    text: 'The Atlas overcoat is the single best garment I own. The wool is extraordinary and the cut is perfect — endlessly complimented.',
    product: 'Atlas Wool Overcoat',
  },
  {
    name: 'Daniel K.',
    location: 'New York, US',
    rating: 5,
    text: 'Finally a brand that understands restraint. Everything fits beautifully and the quality genuinely rivals houses at twice the price.',
    product: 'Pleated Wool Trouser',
  },
  {
    name: 'Sofia M.',
    location: 'Milan, IT',
    rating: 5,
    text: 'The cashmere knit feels like a cloud and the slip dress drapes like liquid. Youtta World has become my entire wardrobe.',
    product: 'Cashmere Fisherman Knit',
  },
]

export function Reviews() {
  return (
    <section className="border-y border-border">
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
        <Reveal className="text-center">
          <p className="text-[11px] uppercase tracking-luxe text-muted-foreground">
            Loved by the community
          </p>
          <h2 className="mt-3 font-serif text-4xl font-light md:text-5xl">
            What members are saying
          </h2>
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-foreground text-foreground" />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              4.9 average from 2,400+ verified reviews
            </span>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3 md:gap-6">
          {reviews.map((review, i) => (
            <Reveal key={review.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col border border-border bg-card p-7">
                <div className="flex gap-0.5">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} className="size-3.5 fill-foreground text-foreground" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 font-serif text-xl font-light leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-5">
                  <p className="text-sm font-medium">{review.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {review.location} · Verified buyer
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-wide text-muted-foreground">
                    {review.product}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
