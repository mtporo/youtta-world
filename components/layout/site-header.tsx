'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { useCart } from '@/components/cart/cart-provider'
import { ThemeToggle } from '@/components/theme-toggle'
import { allCategories } from '@/lib/products'

const navLinks = [
  { label: 'New Arrivals', href: '/shop?collection=New+Arrivals' },
  { label: 'Women', href: '/shop?collection=Women' },
  { label: 'Men', href: '/shop?collection=Men' },
  { label: 'Streetwear', href: '/shop?collection=Streetwear' },
  { label: 'Premium', href: '/shop?collection=Premium+Collection' },
  { label: 'Accessories', href: '/shop?collection=Accessories' },
]

export function SiteHeader() {
  const { count, openCart } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Transparent overlay only on home before scroll
  const overlay = isHome && !scrolled && !menuOpen

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          overlay
            ? 'bg-transparent text-background'
            : 'border-b border-border bg-background/85 text-foreground backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:h-20 md:px-8">
          <div className="flex flex-1 items-center gap-5">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="transition-opacity hover:opacity-60 lg:hidden"
            >
              <Menu className="size-5" strokeWidth={1.5} />
            </button>
            <nav className="hidden items-center gap-7 text-[11px] font-medium uppercase tracking-luxe lg:flex">
              {navLinks.slice(0, 3).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition-opacity hover:opacity-60"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <Link
            href="/"
            className="flex-shrink-0 text-center font-serif text-2xl font-medium tracking-[0.15em] md:text-[28px]"
          >
            YOUTTA<span className="font-light italic"> World</span>
          </Link>

          <div className="flex flex-1 items-center justify-end gap-4 md:gap-5">
            <nav className="hidden items-center gap-7 text-[11px] font-medium uppercase tracking-luxe lg:flex">
              {navLinks.slice(3).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition-opacity hover:opacity-60"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <Link
              href="/shop"
              aria-label="Search"
              className="transition-opacity hover:opacity-60"
            >
              <Search className="size-[18px]" strokeWidth={1.5} />
            </Link>
            <ThemeToggle />
            <button
              type="button"
              aria-label={`Open cart, ${count} items`}
              onClick={openCart}
              className="relative transition-opacity hover:opacity-60"
            >
              <ShoppingBag className="size-[18px]" strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute -right-2 -top-2 flex size-4 items-center justify-center rounded-full bg-foreground text-[9px] font-semibold text-background">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[60] bg-foreground/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', ease: [0.16, 1, 0.3, 1], duration: 0.5 }}
              className="fixed inset-y-0 left-0 z-[70] flex w-[84%] max-w-sm flex-col bg-background p-6 lg:hidden"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-xl tracking-wide">Menu</span>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMenuOpen(false)}
                >
                  <X className="size-5" strokeWidth={1.5} />
                </button>
              </div>
              <nav className="mt-10 flex flex-col gap-1">
                {allCategories.map((cat) => (
                  <Link
                    key={cat}
                    href={`/shop?collection=${encodeURIComponent(cat)}`}
                    className="border-b border-border py-4 font-serif text-2xl"
                  >
                    {cat}
                  </Link>
                ))}
              </nav>
              <Link
                href="/shop"
                className="mt-auto bg-foreground py-4 text-center text-[11px] font-medium uppercase tracking-luxe text-background"
              >
                Shop All
              </Link>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
