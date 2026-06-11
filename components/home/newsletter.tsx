'use client'

import { useState } from 'react'
import { Reveal } from '@/components/reveal'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="bg-foreground px-5 py-24 text-background md:px-10 md:py-32">
      <div className="mx-auto max-w-xl text-center">
        <Reveal>
          <p className="mb-4 text-[10px] uppercase tracking-luxe text-background/60">
            The Inner Circle
          </p>
          <h2 className="text-balance font-serif text-3xl font-light leading-tight md:text-5xl">
            Early access to every collection
          </h2>
          <p className="mx-auto mt-5 max-w-md text-pretty text-sm text-background/70">
            Join for private previews, member pricing, and the stories behind each release.
            Enjoy 10% off your first order.
          </p>

          {submitted ? (
            <p className="mt-10 text-sm uppercase tracking-luxe text-background">
              Welcome to Youtta World. Check your inbox.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSubmitted(true)
              }}
              className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                aria-label="Email address"
                className="h-12 flex-1 border border-background/30 bg-transparent px-4 text-sm text-background placeholder:text-background/50 focus:border-background focus:outline-none"
              />
              <button
                type="submit"
                className="h-12 bg-background px-7 text-[11px] font-medium uppercase tracking-luxe text-foreground transition-opacity hover:opacity-80"
              >
                Subscribe
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
