'use client'

import Image from 'next/image'
import Link from 'next/link'
import { InstagramIcon } from '@/components/icons/brand-icons'
import { Reveal } from '@/components/reveal'

const posts = [
  { src: '/ig-1.png', alt: 'Street style in neutral beige' },
  { src: '/ig-2.png', alt: 'Cream knit at the cafe' },
  { src: '/ig-3.png', alt: 'Coordinated neutral outfits' },
  { src: '/ig-4.png', alt: 'Camel coat against concrete' },
]

export function InstagramFeed() {
  return (
    <section className="px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-10 text-center">
          <p className="mb-3 text-[10px] uppercase tracking-luxe text-muted-foreground">
            @youtta.world
          </p>
          <h2 className="font-serif text-3xl font-light md:text-5xl">Worn By You</h2>
          <p className="mx-auto mt-4 max-w-md text-pretty text-sm text-muted-foreground">
            Tag us for a chance to be featured. A community defined by considered taste.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
          {posts.map((post, i) => (
            <Reveal key={post.src} delay={i * 0.06}>
              <Link
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="group relative block aspect-square overflow-hidden bg-muted"
              >
                <Image
                  src={post.src || '/placeholder.svg'}
                  alt={post.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-foreground/0 text-background opacity-0 transition-all duration-300 group-hover:bg-foreground/30 group-hover:opacity-100">
                  <InstagramIcon className="size-6" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
