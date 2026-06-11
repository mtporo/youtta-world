'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Star,
  Heart,
  Minus,
  Plus,
  ChevronRight,
  Truck,
  RefreshCw,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react'
import { useCart } from '@/components/cart/cart-provider'
import { Reveal } from '@/components/reveal'
import { ProductCard } from '@/components/product/product-card'
import { QuickView } from '@/components/product/quick-view'
import { formatPrice, type Product } from '@/lib/products'

const reviewSamples = [
  {
    name: 'Olivia M.',
    rating: 5,
    title: 'Exceptional quality',
    text: 'The drape and weight are unreal. Looks far more expensive than it is. Will be buying in every colour.',
    date: 'March 2026',
  },
  {
    name: 'Daniel K.',
    rating: 5,
    title: 'Worth every penny',
    text: 'Fit is true to size with a relaxed silhouette. The fabric softens beautifully after a wash.',
    date: 'February 2026',
  },
  {
    name: 'Sofia R.',
    rating: 4,
    title: 'Beautiful piece',
    text: 'Stunning construction and finishing. Took off one star only because shipping took a little longer than expected.',
    date: 'February 2026',
  },
]

const accordions = [
  { key: 'details', label: 'Product Details' },
  { key: 'materials', label: 'Materials & Care' },
  { key: 'shipping', label: 'Shipping & Returns' },
] as const

export function ProductDetail({
  product,
  related,
}: {
  product: Product
  related: Product[]
}) {
  const { addItem, toggleWishlist, isWishlisted } = useCart()

  const [activeImage, setActiveImage] = useState(0)
  const [size, setSize] = useState<string | null>(null)
  const [color, setColor] = useState(product.colors[0]?.name ?? '')
  const [quantity, setQuantity] = useState(1)
  const [open, setOpen] = useState<string | null>('details')
  const [error, setError] = useState(false)
  const [quick, setQuick] = useState<Product | null>(null)

  const wished = isWishlisted(product.slug)

  function handleAdd() {
    if (!size) {
      setError(true)
      return
    }
    addItem(
      {
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.images[0],
        size,
        color,
      },
      quantity,
    )
  }

  return (
    <div className="pt-20 md:pt-24">
      {/* Breadcrumb */}
      <div className="px-5 py-5 md:px-10">
        <nav className="mx-auto flex max-w-[1400px] items-center gap-2 text-[11px] uppercase tracking-wide text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="size-3" strokeWidth={1.5} />
          <Link href="/shop" className="hover:text-foreground">Shop</Link>
          <ChevronRight className="size-3" strokeWidth={1.5} />
          <span className="text-foreground">{product.name}</span>
        </nav>
      </div>

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-5 pb-20 md:grid-cols-2 md:gap-16 md:px-10 lg:gap-24">
        {/* Gallery */}
        <div className="flex flex-col-reverse gap-4 md:flex-row">
          <div className="flex gap-3 md:flex-col">
            {product.images.map((img, i) => (
              <button
                key={img}
                onClick={() => setActiveImage(i)}
                className={`relative aspect-[3/4] w-16 flex-shrink-0 overflow-hidden bg-muted transition-opacity md:w-20 ${
                  activeImage === i ? 'ring-1 ring-foreground' : 'opacity-60 hover:opacity-100'
                }`}
                aria-label={`View image ${i + 1}`}
              >
                <Image src={img || '/placeholder.svg'} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
          <div className="relative aspect-[3/4] flex-1 overflow-hidden bg-muted">
            <Image
              src={product.images[activeImage] || '/placeholder.svg'}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            {product.isNew && (
              <span className="absolute left-4 top-4 bg-background px-3 py-1 text-[10px] uppercase tracking-luxe">
                New
              </span>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="md:py-2">
          <p className="mb-2 text-[10px] uppercase tracking-luxe text-muted-foreground">
            {product.category}
          </p>
          <h1 className="text-balance font-serif text-3xl font-light leading-tight md:text-4xl">
            {product.name}
          </h1>

          <div className="mt-4 flex items-center gap-3">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`size-3.5 ${
                    i < Math.round(product.rating)
                      ? 'fill-foreground text-foreground'
                      : 'text-muted-foreground'
                  }`}
                  strokeWidth={1.5}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              {product.rating} · {product.reviewCount} reviews
            </span>
          </div>

          <p className="mt-6 text-2xl font-light">{formatPrice(product.price)}</p>

          <p className="mt-6 text-pretty text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          {/* Colors */}
          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-luxe">Color</span>
              <span className="text-xs text-muted-foreground">{color}</span>
            </div>
            <div className="flex gap-3">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColor(c.name)}
                  aria-label={c.name}
                  className={`size-8 rounded-full border transition-all ${
                    color === c.name
                      ? 'ring-1 ring-foreground ring-offset-2 ring-offset-background'
                      : 'border-border'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-luxe">Size</span>
              <button className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground">
                Size Guide
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setSize(s)
                    setError(false)
                  }}
                  className={`border py-3 text-xs uppercase tracking-wide transition-colors ${
                    size === s
                      ? 'border-foreground bg-foreground text-background'
                      : 'border-border hover:border-foreground'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            {error && (
              <p className="mt-2 text-xs text-destructive">Please select a size.</p>
            )}
          </div>

          {/* Quantity + Add */}
          <div className="mt-8 flex gap-3">
            <div className="flex items-center border border-border">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="grid size-12 place-items-center hover:bg-muted"
                aria-label="Decrease quantity"
              >
                <Minus className="size-4" strokeWidth={1.5} />
              </button>
              <span className="w-8 text-center text-sm tabular-nums">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="grid size-12 place-items-center hover:bg-muted"
                aria-label="Increase quantity"
              >
                <Plus className="size-4" strokeWidth={1.5} />
              </button>
            </div>
            <button
              onClick={handleAdd}
              className="flex-1 bg-foreground text-[11px] font-medium uppercase tracking-luxe text-background transition-opacity hover:opacity-90"
            >
              Add to Bag — {formatPrice(product.price * quantity)}
            </button>
            <button
              onClick={() => toggleWishlist(product.slug)}
              aria-label="Add to wishlist"
              className="grid size-12 flex-shrink-0 place-items-center border border-border hover:border-foreground"
            >
              <Heart
                className={`size-4 ${wished ? 'fill-foreground text-foreground' : ''}`}
                strokeWidth={1.5}
              />
            </button>
          </div>

          {/* Perks */}
          <div className="mt-8 grid gap-3 border-t border-border pt-8 text-xs text-muted-foreground">
            <div className="flex items-center gap-3">
              <Truck className="size-4" strokeWidth={1.5} />
              Complimentary shipping on orders over $150
            </div>
            <div className="flex items-center gap-3">
              <RefreshCw className="size-4" strokeWidth={1.5} />
              Free 30-day returns
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="size-4" strokeWidth={1.5} />
              Secure, encrypted checkout
            </div>
          </div>

          {/* Accordions */}
          <div className="mt-8 border-t border-border">
            {accordions.map((acc) => (
              <div key={acc.key} className="border-b border-border">
                <button
                  onClick={() => setOpen((o) => (o === acc.key ? null : acc.key))}
                  className="flex w-full items-center justify-between py-5 text-left text-[11px] uppercase tracking-luxe"
                >
                  {acc.label}
                  <ChevronDown
                    className={`size-4 transition-transform ${open === acc.key ? 'rotate-180' : ''}`}
                    strokeWidth={1.5}
                  />
                </button>
                {open === acc.key && (
                  <div className="pb-5 text-sm leading-relaxed text-muted-foreground">
                    {acc.key === 'details' && (
                      <ul className="space-y-1.5">
                        {product.details.map((d) => (
                          <li key={d} className="flex gap-2">
                            <span className="text-foreground">·</span> {d}
                          </li>
                        ))}
                      </ul>
                    )}
                    {acc.key === 'materials' && (
                      <div className="space-y-2">
                        <p>{product.materials}</p>
                        <p>{product.care}</p>
                      </div>
                    )}
                    {acc.key === 'shipping' && (
                      <p>
                        Complimentary express shipping on orders over $150. All orders are
                        dispatched within 48 hours. Returns accepted within 30 days of delivery
                        in original condition.
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="border-t border-border bg-secondary px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="mb-12 flex flex-col items-center text-center">
            <p className="mb-3 text-[10px] uppercase tracking-luxe text-muted-foreground">
              Customer Reviews
            </p>
            <div className="flex items-center gap-2">
              <span className="font-serif text-5xl font-light">{product.rating}</span>
              <div className="text-left">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`size-4 ${
                        i < Math.round(product.rating)
                          ? 'fill-foreground text-foreground'
                          : 'text-muted-foreground'
                      }`}
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Based on {product.reviewCount} reviews
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-px md:grid-cols-3">
            {reviewSamples.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.08}>
                <div className="h-full bg-background p-8">
                  <div className="mb-3 flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        className={`size-3.5 ${
                          j < r.rating ? 'fill-foreground text-foreground' : 'text-muted-foreground'
                        }`}
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>
                  <p className="mb-2 text-sm font-medium">{r.title}</p>
                  <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                    {r.text}
                  </p>
                  <p className="mt-4 text-xs text-muted-foreground">
                    {r.name} · {r.date}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="mb-10 text-center md:mb-14">
            <p className="mb-3 text-[10px] uppercase tracking-luxe text-muted-foreground">
              You May Also Like
            </p>
            <h2 className="font-serif text-3xl font-light md:text-4xl">Complete the Look</h2>
          </Reveal>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <ProductCard product={p} onQuickView={setQuick} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <QuickView product={quick} onClose={() => setQuick(null)} />
    </div>
  )
}
