'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { Heart, Eye } from 'lucide-react'
import { motion } from 'motion/react'
import { useCart } from '@/components/cart/cart-provider'
import { formatPrice, type Product } from '@/lib/products'

export function ProductCard({
  product,
  onQuickView,
  priority = false,
}: {
  product: Product
  onQuickView?: (product: Product) => void
  priority?: boolean
}) {
  const { toggleWishlist, isWishlisted, addItem } = useCart()
  const [hovered, setHovered] = useState(false)
  const wishlisted = isWishlisted(product.slug)
  const hasSecond = product.images.length > 1

  return (
    <div
      className="group flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <Link href={`/product/${product.slug}`} aria-label={product.name}>
          <Image
            src={product.images[0] || '/placeholder.svg'}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 768px) 50vw, 25vw"
            className={`object-cover transition-opacity duration-700 ${
              hasSecond && hovered ? 'opacity-0' : 'opacity-100'
            }`}
          />
          {hasSecond && (
            <Image
              src={product.images[1] || '/placeholder.svg'}
              alt={`${product.name} alternate view`}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className={`object-cover transition-opacity duration-700 ${
                hovered ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="bg-background/90 px-2.5 py-1 text-[9px] font-medium uppercase tracking-luxe text-foreground backdrop-blur">
              New
            </span>
          )}
          {product.bestseller && (
            <span className="bg-foreground/90 px-2.5 py-1 text-[9px] font-medium uppercase tracking-luxe text-background backdrop-blur">
              Bestseller
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          type="button"
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={wishlisted}
          onClick={() => toggleWishlist(product.slug)}
          className="absolute right-3 top-3 flex size-9 items-center justify-center bg-background/80 backdrop-blur transition-opacity hover:opacity-70"
        >
          <Heart
            className="size-[16px]"
            strokeWidth={1.5}
            fill={wishlisted ? 'currentColor' : 'none'}
          />
        </button>

        {/* Quick view */}
        {onQuickView && (
          <motion.button
            type="button"
            onClick={() => onQuickView(product)}
            initial={false}
            animate={{ y: hovered ? 0 : 12, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-3 bottom-3 hidden items-center justify-center gap-2 bg-background/95 py-3 text-[10px] font-medium uppercase tracking-luxe backdrop-blur transition-colors hover:bg-foreground hover:text-background md:flex"
          >
            <Eye className="size-3.5" strokeWidth={1.5} />
            Quick View
          </motion.button>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-3">
          <Link
            href={`/product/${product.slug}`}
            className="text-sm font-medium leading-tight hover:underline"
          >
            {product.name}
          </Link>
          <span className="flex-shrink-0 text-sm">{formatPrice(product.price)}</span>
        </div>
        <p className="text-xs text-muted-foreground">{product.category}</p>
        <div className="mt-1.5 flex items-center gap-1.5">
          {product.colors.map((c) => (
            <span
              key={c.name}
              title={c.name}
              className="size-3 rounded-full border border-border"
              style={{ backgroundColor: c.hex }}
            />
          ))}
          <span className="ml-1 text-[10px] uppercase tracking-wide text-muted-foreground">
            {product.sizes.length} sizes
          </span>
        </div>
      </div>
    </div>
  )
}
