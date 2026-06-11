'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Minus, Plus, X, ShoppingBag } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { useCart } from '@/components/cart/cart-provider'
import { formatPrice } from '@/lib/products'

export function CartDrawer() {
  const {
    isOpen,
    closeCart,
    items,
    subtotal,
    updateQuantity,
    removeItem,
    count,
  } = useCart()

  const freeShippingThreshold = 250
  const remaining = Math.max(0, freeShippingThreshold - subtotal)
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[80] bg-foreground/40 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', ease: [0.16, 1, 0.3, 1], duration: 0.5 }}
            className="fixed inset-y-0 right-0 z-[90] flex w-full max-w-md flex-col bg-background"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <h2 className="text-[11px] font-medium uppercase tracking-luxe">
                Cart{count > 0 ? ` (${count})` : ''}
              </h2>
              <button type="button" aria-label="Close cart" onClick={closeCart}>
                <X className="size-5" strokeWidth={1.5} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
                <ShoppingBag className="size-8 text-muted-foreground" strokeWidth={1} />
                <p className="font-serif text-2xl">Your cart is empty</p>
                <p className="max-w-xs text-sm text-muted-foreground">
                  Discover the New Collection 2026 and find your next signature piece.
                </p>
                <button
                  type="button"
                  onClick={closeCart}
                  className="mt-2 bg-foreground px-8 py-3.5 text-[11px] font-medium uppercase tracking-luxe text-background transition-opacity hover:opacity-80"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="border-b border-border px-6 py-4">
                  <p className="text-xs text-muted-foreground">
                    {remaining > 0 ? (
                      <>
                        You&apos;re {formatPrice(remaining)} away from{' '}
                        <span className="text-foreground">free shipping</span>
                      </>
                    ) : (
                      <span className="text-foreground">
                        You&apos;ve unlocked free shipping
                      </span>
                    )}
                  </p>
                  <div className="mt-2 h-px w-full bg-border">
                    <div
                      className="h-px bg-foreground transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
                  {items.map((item) => (
                    <li key={item.id} className="flex gap-4 py-5">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeCart}
                        className="relative aspect-[3/4] w-20 flex-shrink-0 overflow-hidden bg-muted"
                      >
                        <Image
                          src={item.image || '/placeholder.svg'}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between gap-2">
                          <Link
                            href={`/product/${item.slug}`}
                            onClick={closeCart}
                            className="text-sm font-medium leading-tight hover:underline"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            aria-label="Remove item"
                            onClick={() => removeItem(item.id)}
                          >
                            <X className="size-4 text-muted-foreground hover:text-foreground" strokeWidth={1.5} />
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {item.color} · {item.size}
                        </p>
                        <div className="mt-auto flex items-center justify-between pt-3">
                          <div className="flex items-center border border-border">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="flex size-8 items-center justify-center hover:bg-muted"
                            >
                              <Minus className="size-3" strokeWidth={1.5} />
                            </button>
                            <span className="w-7 text-center text-xs">{item.quantity}</span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="flex size-8 items-center justify-center hover:bg-muted"
                            >
                              <Plus className="size-3" strokeWidth={1.5} />
                            </button>
                          </div>
                          <span className="text-sm font-medium">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-border px-6 py-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium uppercase tracking-luxe">
                      Subtotal
                    </span>
                    <span className="font-serif text-xl">{formatPrice(subtotal)}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Shipping and taxes calculated at checkout.
                  </p>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="mt-4 block bg-foreground py-4 text-center text-[11px] font-medium uppercase tracking-luxe text-background transition-opacity hover:opacity-80"
                  >
                    Checkout
                  </Link>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="mt-2 w-full py-2 text-center text-xs underline underline-offset-4 hover:opacity-60"
                  >
                    Continue shopping
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
