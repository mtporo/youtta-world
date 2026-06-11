import { Suspense } from 'react'
import { ShopView } from '@/components/shop/shop-view'

export const metadata = {
  title: 'Shop — Youtta World',
  description:
    'Explore the New Collection 2026. Considered essentials and statement pieces, designed in-house and made to endure.',
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ShopView />
    </Suspense>
  )
}
