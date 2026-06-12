import { NextResponse } from 'next/server'
import { createClient } from 'next-sanity'

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'ny9pof05',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
})

export async function GET() {
  try {
    const products = await client.fetch(`
      *[_type == "product"] | order(_createdAt desc) {
        _id,
        name,
        "slug": slug.current,
        price,
        salePrice,
        category,
        "images": images[].asset->url,
        description,
        sizes,
        colors,
        materials,
        isBestseller,
        isNew,
        inStock
      }
    `)
    return NextResponse.json(products)
  } catch (error) {
    return NextResponse.json([], { status: 500 })
  }
}
