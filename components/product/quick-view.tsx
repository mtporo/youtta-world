'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { X, Star, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { useCart } from '@/components/cart/cart-provider'
import { formatPrice, type Product } from '@/lib/products'

export function QuickView({
  product,
  onClose,
}: {
  product: Product | null
  onClose: () => void
}) {
  const { addItem } = useCart()
  const [size, setSize] = useState<string | null>(null)
  const [color, setColor] = useState<string>('')

  useEffect(() => {
    if (product) {
      setSize(null)
      setColor(product.colors[0]?.name ?? '')
    }
  }, [product])

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[95] bg-foreground/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-1/2 z-[100] grid max-h-[90vh] w-[92%] max-w-3xl -translate-x-1/2 -translate-y-1/2 grid-cols-1 overflow-hidden bg-background md:grid-cols-2"
            role="dialog"
            aria-modal="true"
            aria-label={`Quick view: ${product.name}`}
          >
            <button
              type="button"
              aria-label="Close quick view"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 flex size-9 items-center justify-center bg-background/80 backdrop-blur hover:opacity-60"
            >
              <X className="size-5" strokeWidth={1.5} />
            </button>
            <div className="relative hidden aspect-[3/4] bg-muted md:block">
              <Image
                src={product.images[0] || '/placeholder.svg'}
                alt={product.name}
                fill
                sizes="384px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col overflow-y-auto p-6 md:p-8">
              <p className="text-[11px] uppercase tracking-luxe text-muted-foreground">
                {product.category}
              </p>
              <h2 className="mt-2 font-serif text-2xl md:text-3xl">{product.name}</h2>
              <div className="mt-2 flex items-center gap-3">
                <span className="text-lg">{formatPrice(product.price)}</span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Star className="size-3 fill-foreground text-foreground" />
                  {product.rating} ({product.reviewCount})
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {product.description}
              </p>

              <div className="mt-5">
                <span className="text-[11px] uppercase tracking-luxe text-muted-foreground">
                  Color — {color}
                </span>
                <div className="mt-2 flex gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      aria-label={c.name}
                      onClick={() => setColor(c.name)}
                      className={`size-7 rounded-full border transition-transform ${
                        color === c.name
                          ? 'ring-1 ring-foreground ring-offset-2 ring-offset-background'
                          : 'border-border'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <span className="text-[11px] uppercase tracking-luxe text-muted-foreground">
                  Size
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`min-w-11 border px-3 py-2 text-xs transition-colors ${
                        size === s
                          ? 'border-foreground bg-foreground text-background'
                          : 'border-border hover:border-foreground'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-6">
                <button
                  type="button"
                  disabled={!size}
                  onClick={() => {
                    if (!size) return
                    addItem({
                      slug: product.slug,
                      name: product.name,
                      price: product.price,
                      image: product.images[0],
                      size,
                      color,
                    })
                    onClose()
                  }}
                  className="flex w-full items-center justify-center gap-2 bg-foreground py-4 text-[11px] font-medium uppercase tracking-luxe text-background transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {size ? (
                    <>
                      <Check className="size-3.5" strokeWidth={2} /> Add to Cart
                    </>
                  ) : (
                    'Select a size'
                  )}
                </button>
                <Link
                  href={`/product/${product.slug}`}
                  onClick={onClose}
                  className="mt-3 block text-center text-xs underline underline-offset-4 hover:opacity-60"
                >
                  View full details
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
