import { createClient } from '@sanity/client'
import * as dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'ny9pof05',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  useCdn: false,
  apiVersion: '2024-01-01',
  token: process.env.SANITY_API_TOKEN,
})

const products = [
  { _type: 'product', name: 'Atlas Wool Overcoat', slug: { _type: 'slug', current: 'atlas-wool-overcoat' }, price: 690, category: 'Men', description: 'An oversized double-faced wool overcoat cut for a relaxed, architectural drape.', materials: '90% Virgin Wool, 10% Cashmere. Made in Portugal.', sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Camel', 'Charcoal', 'Black'], isBestseller: true, isNew: true, inStock: true },
  { _type: 'product', name: 'Monolith Heavy Hoodie', slug: { _type: 'slug', current: 'monolith-heavy-hoodie' }, price: 180, category: 'Streetwear', description: 'A 480gsm loopback hoodie with a boxy silhouette.', materials: '100% Organic Cotton. Garment dyed.', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], colors: ['Cream', 'Stone', 'Black'], isBestseller: true, isNew: true, inStock: true },
  { _type: 'product', name: 'Essential Boxy Tee', slug: { _type: 'slug', current: 'essential-boxy-tee' }, price: 70, category: 'Men', description: 'The defining heavyweight tee. Compact cotton jersey with a clean boxy cut.', materials: '100% Supima Cotton.', sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['White', 'Sand', 'Black'], isBestseller: true, isNew: false, inStock: true },
  { _type: 'product', name: 'Pleated Wool Trouser', slug: { _type: 'slug', current: 'pleated-wool-trouser' }, price: 240, category: 'Men', description: 'A single-pleat wide-leg trouser tailored in a fluid wool blend.', materials: '70% Wool, 30% Mohair.', sizes: ['28', '30', '32', '34', '36'], colors: ['Beige', 'Grey'], isBestseller: false, isNew: false, inStock: true },
  { _type: 'product', name: 'Cashmere Fisherman Knit', slug: { _type: 'slug', current: 'cashmere-fisherman-knit' }, price: 360, category: 'Women', description: 'A chunky cable-knit sweater spun from pure grade-A cashmere.', materials: '100% Cashmere.', sizes: ['XS', 'S', 'M', 'L'], colors: ['Oatmeal', 'Camel'], isBestseller: false, isNew: true, inStock: true },
  { _type: 'product', name: 'Bias Silk Slip Dress', slug: { _type: 'slug', current: 'silk-slip-dress' }, price: 290, category: 'Women', description: 'A bias-cut slip dress in heavyweight sandwashed silk.', materials: '100% Mulberry Silk.', sizes: ['XS', 'S', 'M', 'L'], colors: ['Cream', 'Black'], isBestseller: true, isNew: false, inStock: true },
  { _type: 'product', name: 'Nappa Leather Bomber', slug: { _type: 'slug', current: 'leather-bomber-jacket' }, price: 980, category: 'Premium Collection', description: 'A buttery nappa leather bomber with a clean minimal front.', materials: '100% Lambskin Leather.', sizes: ['S', 'M', 'L', 'XL'], colors: ['Black'], isBestseller: false, isNew: true, inStock: true },
  { _type: 'product', name: 'Technical Cargo Pant', slug: { _type: 'slug', current: 'technical-cargo-pant' }, price: 210, category: 'Streetwear', description: 'A relaxed cargo built from water-repellent technical cotton.', materials: '97% Cotton, 3% Elastane.', sizes: ['28', '30', '32', '34', '36'], colors: ['Beige', 'Black'], isBestseller: false, isNew: true, inStock: true },
  { _type: 'product', name: 'Linen Camp Shirt', slug: { _type: 'slug', current: 'linen-camp-shirt' }, price: 150, category: 'Women', description: 'An easy camp-collar shirt cut from washed European linen.', materials: '100% European Linen.', sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Ecru', 'Stone'], isBestseller: false, isNew: true, inStock: true },
  { _type: 'product', name: 'Minimal Leather Tote', slug: { _type: 'slug', current: 'minimal-leather-tote' }, price: 420, category: 'Accessories', description: 'A structured everyday tote in vegetable-tanned leather.', materials: '100% Vegetable-tanned Leather.', sizes: ['One Size'], colors: ['Tan', 'Black'], isBestseller: true, isNew: false, inStock: true },
]

async function importProducts() {
  console.log('Starting import...')
  for (const product of products) {
    const result = await client.create(product)
    console.log(`✅ Created: ${product.name} (${result._id})`)
  }
  console.log('✅ All products imported successfully!')
}

importProducts().catch(console.error)
