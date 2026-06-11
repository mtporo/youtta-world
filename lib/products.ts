export type Category =
  | 'Men'
  | 'Women'
  | 'New Arrivals'
  | 'Best Sellers'
  | 'Streetwear'
  | 'Premium Collection'
  | 'Accessories'

export type Product = {
  slug: string
  name: string
  price: number
  category: Category
  collections: Category[]
  description: string
  details: string[]
  materials: string
  care: string
  sizes: string[]
  colors: { name: string; hex: string }[]
  images: string[]
  rating: number
  reviewCount: number
  bestseller?: boolean
  isNew?: boolean
  createdAt: number
}

export const products: Product[] = [
  {
    slug: 'atlas-wool-overcoat',
    name: 'Atlas Wool Overcoat',
    price: 690,
    category: 'Men',
    collections: ['Men', 'Premium Collection', 'Best Sellers'],
    description:
      'An oversized double-faced wool overcoat cut for a relaxed, architectural drape. A defining piece of the New Collection 2026.',
    details: [
      'Oversized relaxed fit',
      'Double-faced Italian wool',
      'Concealed placket closure',
      'Dropped shoulder seams',
    ],
    materials: '90% Virgin Wool, 10% Cashmere. Made in Portugal.',
    care: 'Dry clean only. Store on a wide hanger to preserve shape.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Camel', hex: '#b39873' },
      { name: 'Charcoal', hex: '#3a3a3a' },
      { name: 'Black', hex: '#1a1a1a' },
    ],
    images: ['/products/coat-front.png', '/products/coat-back.png'],
    rating: 4.9,
    reviewCount: 214,
    bestseller: true,
    isNew: true,
    createdAt: 20260120,
  },
  {
    slug: 'monolith-heavy-hoodie',
    name: 'Monolith Heavy Hoodie',
    price: 180,
    category: 'Streetwear',
    collections: ['Streetwear', 'Best Sellers', 'New Arrivals'],
    description:
      'A 480gsm loopback hoodie with a boxy silhouette and a heavyweight hand-feel that softens beautifully with wear.',
    details: [
      'Boxy oversized fit',
      '480gsm brushed loopback',
      'Double-layer hood',
      'Ribbed cuffs and hem',
    ],
    materials: '100% Organic Cotton. Garment dyed.',
    care: 'Machine wash cold, inside out. Tumble dry low.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Cream', hex: '#e9e2d4' },
      { name: 'Stone', hex: '#9c9384' },
      { name: 'Black', hex: '#1a1a1a' },
    ],
    images: ['/products/hoodie.png', '/products/hoodie-alt.png'],
    rating: 4.8,
    reviewCount: 389,
    bestseller: true,
    isNew: true,
    createdAt: 20260115,
  },
  {
    slug: 'essential-boxy-tee',
    name: 'Essential Boxy Tee',
    price: 70,
    category: 'Men',
    collections: ['Men', 'Best Sellers', 'New Arrivals'],
    description:
      'The defining heavyweight tee. Compact cotton jersey with a clean boxy cut that holds its structure.',
    details: ['Boxy fit', '260gsm compact jersey', 'Ribbed crew neck', 'Tonal embroidery'],
    materials: '100% Supima Cotton.',
    care: 'Machine wash cold. Lay flat to dry.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'White', hex: '#f2efe9' },
      { name: 'Sand', hex: '#cbbfa6' },
      { name: 'Black', hex: '#1a1a1a' },
    ],
    images: ['/products/tshirt.png'],
    rating: 4.7,
    reviewCount: 512,
    bestseller: true,
    createdAt: 20251220,
  },
  {
    slug: 'pleated-wool-trouser',
    name: 'Pleated Wool Trouser',
    price: 240,
    category: 'Men',
    collections: ['Men', 'Premium Collection'],
    description:
      'A single-pleat wide-leg trouser tailored in a fluid wool blend for an elegant, draped line.',
    details: ['Wide-leg fit', 'Single forward pleat', 'Side adjusters', 'Unfinished hem'],
    materials: '70% Wool, 30% Mohair.',
    care: 'Dry clean only.',
    sizes: ['28', '30', '32', '34', '36'],
    colors: [
      { name: 'Beige', hex: '#c4b393' },
      { name: 'Grey', hex: '#7d7a73' },
    ],
    images: ['/products/trousers.png'],
    rating: 4.6,
    reviewCount: 143,
    createdAt: 20260105,
  },
  {
    slug: 'cashmere-fisherman-knit',
    name: 'Cashmere Fisherman Knit',
    price: 360,
    category: 'Women',
    collections: ['Women', 'Premium Collection', 'New Arrivals'],
    description:
      'A chunky cable-knit sweater spun from pure grade-A cashmere for exceptional softness and warmth.',
    details: ['Relaxed fit', 'Cable-knit body', 'Ribbed funnel neck', 'Grade-A cashmere'],
    materials: '100% Cashmere.',
    care: 'Hand wash cold or dry clean.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Oatmeal', hex: '#d6c9b0' },
      { name: 'Camel', hex: '#b39873' },
    ],
    images: ['/products/knit.png'],
    rating: 4.9,
    reviewCount: 167,
    isNew: true,
    createdAt: 20260112,
  },
  {
    slug: 'silk-slip-dress',
    name: 'Bias Silk Slip Dress',
    price: 290,
    category: 'Women',
    collections: ['Women', 'Premium Collection', 'Best Sellers'],
    description:
      'A bias-cut slip dress in heavyweight sandwashed silk that skims the body with a liquid drape.',
    details: ['Bias-cut', 'Adjustable straps', 'Sandwashed silk', 'Cowl back'],
    materials: '100% Mulberry Silk.',
    care: 'Dry clean only.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Cream', hex: '#e9e2d4' },
      { name: 'Black', hex: '#1a1a1a' },
    ],
    images: ['/products/dress.png'],
    rating: 4.8,
    reviewCount: 201,
    bestseller: true,
    createdAt: 20251210,
  },
  {
    slug: 'leather-bomber-jacket',
    name: 'Nappa Leather Bomber',
    price: 980,
    category: 'Premium Collection',
    collections: ['Premium Collection', 'Men', 'Women'],
    description:
      'A buttery nappa leather bomber with a clean minimal front and a softly structured shoulder.',
    details: ['Regular fit', 'Full-grain nappa leather', 'Ribbed trims', 'Zip closure'],
    materials: '100% Lambskin Leather.',
    care: 'Specialist leather clean only.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [{ name: 'Black', hex: '#1a1a1a' }],
    images: ['/products/jacket.png'],
    rating: 4.9,
    reviewCount: 98,
    isNew: true,
    createdAt: 20260118,
  },
  {
    slug: 'technical-cargo-pant',
    name: 'Technical Cargo Pant',
    price: 210,
    category: 'Streetwear',
    collections: ['Streetwear', 'New Arrivals'],
    description:
      'A relaxed cargo built from water-repellent technical cotton with articulated, low-profile pockets.',
    details: ['Relaxed fit', 'Water-repellent finish', 'Articulated knees', 'Drawcord hem'],
    materials: '97% Cotton, 3% Elastane.',
    care: 'Machine wash cold.',
    sizes: ['28', '30', '32', '34', '36'],
    colors: [
      { name: 'Beige', hex: '#c4b393' },
      { name: 'Black', hex: '#1a1a1a' },
    ],
    images: ['/products/cargo.png'],
    rating: 4.6,
    reviewCount: 176,
    isNew: true,
    createdAt: 20260108,
  },
  {
    slug: 'linen-camp-shirt',
    name: 'Linen Camp Shirt',
    price: 150,
    category: 'Women',
    collections: ['Women', 'New Arrivals'],
    description:
      'An easy camp-collar shirt cut from washed European linen for a soft, lived-in drape.',
    details: ['Relaxed fit', 'Camp collar', 'Washed linen', 'Curved hem'],
    materials: '100% European Linen.',
    care: 'Machine wash cold. Warm iron.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Ecru', hex: '#ddd3bf' },
      { name: 'Stone', hex: '#9c9384' },
    ],
    images: ['/products/shirt.png'],
    rating: 4.7,
    reviewCount: 132,
    isNew: true,
    createdAt: 20260110,
  },
  {
    slug: 'minimal-leather-tote',
    name: 'Minimal Leather Tote',
    price: 420,
    category: 'Accessories',
    collections: ['Accessories', 'Premium Collection', 'Best Sellers'],
    description:
      'A structured everyday tote in vegetable-tanned leather that develops a rich patina over time.',
    details: ['Structured silhouette', 'Vegetable-tanned leather', 'Suede lining', 'Magnetic closure'],
    materials: '100% Vegetable-tanned Leather.',
    care: 'Wipe with a dry cloth. Condition periodically.',
    sizes: ['One Size'],
    colors: [
      { name: 'Tan', hex: '#b08d5b' },
      { name: 'Black', hex: '#1a1a1a' },
    ],
    images: ['/products/bag.png'],
    rating: 4.8,
    reviewCount: 88,
    bestseller: true,
    createdAt: 20251201,
  },
]

export const categories: {
  name: Category
  description: string
  image: string
  href: string
}[] = [
  {
    name: 'Women',
    description: 'Refined essentials',
    image: '/collection-women.png',
    href: '/shop?collection=Women',
  },
  {
    name: 'Men',
    description: 'Tailored & relaxed',
    image: '/collection-men.png',
    href: '/shop?collection=Men',
  },
  {
    name: 'Streetwear',
    description: 'Elevated everyday',
    image: '/collection-streetwear.png',
    href: '/shop?collection=Streetwear',
  },
  {
    name: 'Accessories',
    description: 'Finishing touches',
    image: '/collection-accessories.png',
    href: '/shop?collection=Accessories',
  },
]

export const allCategories: Category[] = [
  'New Arrivals',
  'Best Sellers',
  'Women',
  'Men',
  'Streetwear',
  'Premium Collection',
  'Accessories',
]

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function getRelated(slug: string, limit = 4) {
  const product = getProduct(slug)
  if (!product) return products.slice(0, limit)
  return products
    .filter(
      (p) =>
        p.slug !== slug &&
        p.collections.some((c) => product.collections.includes(c)),
    )
    .slice(0, limit)
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(value)
}
