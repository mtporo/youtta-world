'use client'

import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { SlidersHorizontal, ChevronDown } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { ProductCard } from '@/components/product/product-card'
import { QuickView } from '@/components/product/quick-view'
import {
  products as hardcodedProducts,
  allCategories,
  type Product,
  type Category,
} from '@/lib/products'

type SortKey = 'featured' | 'newest' | 'price-asc' | 'price-desc'

const sortOptions: { key: SortKey; label: string }[] = [
  { key: 'featured', label: 'Featured' },
  { key: 'newest', label: 'Newest' },
  { key: 'price-asc', label: 'Price: Low to High' },
  { key: 'price-desc', label: 'Price: High to Low' },
]

function normalizeSanityProduct(p: any): Product {
  return {
    slug: p.slug,
    name: p.name,
    price: p.price,
    salePrice: p.salePrice,
    category: p.category,
    collections: [p.category],
    description: p.description || '',
    details: [],
    materials: p.materials || '',
    care: '',
    sizes: p.sizes || [],
    colors: (p.colors || []).map((c: string) => ({ name: c, hex: '#000000' })),
    images: p.images || [],
    rating: 4.8,
    reviewCount: 0,
    bestseller: p.isBestseller,
    isNew: p.isNew,
    createdAt: 0,
  }
}

export function ShopView() {
  const searchParams = useSearchParams()
  const initial = searchParams.get('collection') as Category | null

  const [active, setActive] = useState<Category | 'All'>('All')
  const [sort, setSort] = useState<SortKey>('featured')
  const [sortOpen, setSortOpen] = useState(false)
  const [quick, setQuick] = useState<Product | null>(null)
  const [products, setProducts] = useState<Product[]>(hardcodedProducts)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch('/api/products')
        const data = await res.json()
        if (data && data.length > 0) {
          setProducts(data.map(normalizeSanityProduct))
        }
      } catch {
        // fallback to hardcoded
      } finally {
        setLoading(false)
      }
    }
    loadProducts()
  }, [])

  useEffect(() => {
    if (initial && allCategories.includes(initial)) {
      setActive(initial)
    } else {
      setActive('All')
    }
  }, [initial])

  const filtered = useMemo(() => {
    let list =
      active === 'All'
        ? [...products]
        : products.filter((p) => p.collections.includes(active) || p.category === active)

    switch (sort) {
      case 'newest':
        list.sort((a, b) => b.createdAt - a.createdAt)
        break
      case 'price-asc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list.sort((a, b) => b.price - a.price)
        break
      default:
        list.sort((a, b) => Number(b.bestseller ?? 0) - Number(a.bestseller ?? 0))
    }
    return list
  }, [active, sort, products])

  return (
    <div className="px-5 pb-24 pt-28 md:px-10 md:pt-36">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-10 text-center md:mb-14">
          <p className="mb-3 text-[10px] uppercase tracking-luxe text-muted-foreground">
            New Collection 2026
          </p>
          <h1 className="font-serif text-4xl font-light md:text-6xl">
            {active === 'All' ? 'The Full Wardrobe' : active}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-pretty text-sm text-muted-foreground">
            Considered essentials and statement pieces, designed in-house and made to endure.
          </p>
        </Reveal>

        {/* Category pills */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {(['All', ...allCategories] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat as Category | 'All')}
              className={`border px-4 py-2 text-[11px] uppercase tracking-luxe transition-colors ${
                active === cat
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border text-muted-foreground hover:border-foreground hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div className="mb-10 flex items-center justify-between border-y border-border py-4">
          <span className="text-xs uppercase tracking-wide text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? 'Item' : 'Items'}
          </span>

          <div className="relative">
            <button
              onClick={() => setSortOpen((v) => !v)}
              className="flex items-center gap-2 text-[11px] uppercase tracking-luxe hover:opacity-70"
            >
              <SlidersHorizontal className="size-4" strokeWidth={1.5} />
              {sortOptions.find((o) => o.key === sort)?.label}
              <ChevronDown
                className={`size-4 transition-transform ${sortOpen ? 'rotate-180' : ''}`}
                strokeWidth={1.5}
              />
            </button>
            {sortOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setSortOpen(false)}
                  aria-hidden="true"
                />
                <div className="absolute right-0 top-full z-20 mt-2 w-52 border border-border bg-background py-1 shadow-lg">
                  {sortOptions.map((o) => (
                    <button
                      key={o.key}
                      onClick={() => {
                        setSort(o.key)
                        setSortOpen(false)
                      }}
                      className={`block w-full px-4 py-2.5 text-left text-xs transition-colors hover:bg-muted ${
                        sort === o.key ? 'font-medium' : 'text-muted-foreground'
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-[3/4] animate-pulse bg-muted" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <p className="py-24 text-center text-sm text-muted-foreground">
            No pieces in this collection yet.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
            {filtered.map((product, i) => (
              <Reveal key={product.slug} delay={(i % 4) * 0.06}>
                <ProductCard product={product} onQuickView={setQuick} />
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <QuickView product={quick} onClose={() => setQuick(null)} />
    </div>
  )
}
