'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { ProductCard } from '@/components/product/product-card'
import { QuickView } from '@/components/product/quick-view'
import { products, type Product } from '@/lib/products'

export function Bestsellers() {
  const [quick, setQuick] = useState<Product | null>(null)
  const featured = products.filter((p) => p.bestseller).slice(0, 4)

  return (
    <section className="px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-10 flex items-end justify-between gap-6 md:mb-14">
          <div>
            <p className="mb-3 text-[10px] uppercase tracking-luxe text-muted-foreground">
              Most Wanted
            </p>
            <h2 className="font-serif text-3xl font-light leading-none md:text-5xl">
              Best Sellers
            </h2>
          </div>
          <Link
            href="/shop?collection=Best Sellers"
            className="group hidden items-center gap-2 text-[11px] uppercase tracking-luxe hover:opacity-70 md:flex"
          >
            View all
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
          </Link>
        </Reveal>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
          {featured.map((product, i) => (
            <Reveal key={product.slug} delay={i * 0.08}>
              <ProductCard product={product} onQuickView={setQuick} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center md:hidden">
          <Link
            href="/shop?collection=Best Sellers"
            className="border border-foreground px-8 py-3.5 text-[11px] uppercase tracking-luxe"
          >
            View all
          </Link>
        </div>
      </div>

      <QuickView product={quick} onClose={() => setQuick(null)} />
    </section>
  )
}
