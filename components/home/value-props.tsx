'use client'

import { Truck, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react'

const items = [
  { icon: Truck, title: 'Complimentary Shipping', text: 'On all orders over $150' },
  { icon: RefreshCw, title: '30-Day Returns', text: 'Easy, no-questions returns' },
  { icon: ShieldCheck, title: 'Secure Checkout', text: 'Encrypted & protected' },
  { icon: Sparkles, title: 'Crafted to Last', text: 'Premium materials, ethically made' },
]

export function ValueProps() {
  return (
    <section className="border-y border-border px-5 md:px-10">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-px md:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex flex-col items-center gap-2 py-8 text-center md:flex-row md:gap-4 md:py-10 md:text-left"
          >
            <item.icon className="size-6 flex-shrink-0 text-muted-foreground" strokeWidth={1.25} />
            <div>
              <p className="text-xs font-medium uppercase tracking-wide">{item.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
