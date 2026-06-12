import { createClient } from 'next-sanity'

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'ny9pof05',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
})

export async function getSanityProducts() {
  return sanityClient.fetch(`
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
}

export async function getSanityProductBySlug(slug: string) {
  return sanityClient.fetch(`
    *[_type == "product" && slug.current == $slug][0] {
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
  `, { slug })
}
