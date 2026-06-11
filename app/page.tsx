import { Hero } from '@/components/home/hero'
import { ValueProps } from '@/components/home/value-props'
import { Collections } from '@/components/home/collections'
import { Bestsellers } from '@/components/home/bestsellers'
import { BrandStory } from '@/components/home/brand-story'
import { Reviews } from '@/components/home/reviews'
import { InstagramFeed } from '@/components/home/instagram-feed'
import { Newsletter } from '@/components/home/newsletter'

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueProps />
      <Collections />
      <Bestsellers />
      <BrandStory />
      <Reviews />
      <InstagramFeed />
      <Newsletter />
    </>
  )
}
