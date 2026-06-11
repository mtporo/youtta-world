'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { InstagramIcon, TwitterIcon, YoutubeIcon } from '@/components/icons/brand-icons'

const columns = [
  {
    title: 'Shop',
    links: [
      { label: 'New Arrivals', href: '/shop?collection=New+Arrivals' },
      { label: 'Best Sellers', href: '/shop?collection=Best+Sellers' },
      { label: 'Women', href: '/shop?collection=Women' },
      { label: 'Men', href: '/shop?collection=Men' },
      { label: 'Accessories', href: '/shop?collection=Accessories' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Contact', href: '/shop' },
      { label: 'Shipping', href: '/shop' },
      { label: 'Returns', href: '/shop' },
      { label: 'Size Guide', href: '/shop' },
      { label: 'FAQ', href: '/shop' },
    ],
  },
  {
    title: 'House',
    links: [
      { label: 'Our Story', href: '/#story' },
      { label: 'Sustainability', href: '/#story' },
      { label: 'Careers', href: '/shop' },
      { label: 'Stockists', href: '/shop' },
      { label: 'Press', href: '/shop' },
    ],
  },
]

export function SiteFooter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <h3 className="font-serif text-2xl tracking-wide">
              YOUTTA<span className="font-light italic"> World</span>
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Join the community for exclusive drops, early access and members-only
              promotions.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (email) setSubmitted(true)
              }}
              className="mt-6 flex items-center border-b border-foreground/30 focus-within:border-foreground"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                aria-label="Email address"
                className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex size-9 items-center justify-center transition-opacity hover:opacity-60"
              >
                <ArrowRight className="size-4" strokeWidth={1.5} />
              </button>
            </form>
            {submitted && (
              <p className="mt-3 text-xs text-muted-foreground">
                Welcome to the community. Check your inbox.
              </p>
            )}
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-[11px] font-medium uppercase tracking-luxe text-muted-foreground">
                {col.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm transition-opacity hover:opacity-60"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            {[InstagramIcon, TwitterIcon, YoutubeIcon].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social media"
                className="transition-opacity hover:opacity-60"
              >
                <Icon className="size-[18px]" strokeWidth={1.5} />
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <Link href="/shop" className="hover:text-foreground">Privacy Policy</Link>
            <Link href="/shop" className="hover:text-foreground">Terms &amp; Conditions</Link>
            <span>© {new Date().getFullYear()} Youtta World</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
