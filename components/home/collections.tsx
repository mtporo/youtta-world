'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { categories } from '@/lib/products'

export function Collections() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
      <Reveal className="flex items-end justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-luxe text-muted-foreground">
            Explore
          </p>
          <h2 className="mt-3 font-serif text-4xl font-light md:text-5xl">
            Featured Collections
          </h2>
        </div>
        <Link
          href="/shop"
          className="hidden items-center gap-1.5 text-[11px] font-medium uppercase tracking-luxe hover:opacity-60 md:flex"
        >
          View All <ArrowUpRight className="size-4" strokeWidth={1.5} />
        </Link>
      </Reveal>

      <div className="mt-10 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {categories.map((cat, i) => (
          <Reveal key={cat.name} delay={i * 0.08}>
            <Link href={cat.href} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                <Image
                  src={cat.image || '/placeholder.svg'}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
                  <div>
                    <h3 className="font-serif text-2xl">{cat.name}</h3>
                    <p className="text-xs text-white/75">{cat.description}</p>
                  </div>
                  <ArrowUpRight
                    className="size-5 translate-y-1 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                    strokeWidth={1.5}
                  />
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
