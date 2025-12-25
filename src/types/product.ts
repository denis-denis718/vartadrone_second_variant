export interface Product {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  category: ProductCategory
  image: string
  modelPath?: string
  specs: ProductSpecs
  features: string[]
  inStock: boolean
  isNew?: boolean
  isFeatured?: boolean
}

export type ProductCategory = 'fpv' | 'reconnaissance' | 'payload' | 'accessories'

export interface ProductSpecs {
  flightTime: string
  range: string
  maxSpeed: string
  payload: string
  camera?: string
  weight: string
  dimensions?: string
  batteryType?: string
  controlSystem?: string
}

export interface ProductCardProps {
  product: Product
  variant?: 'default' | 'featured' | 'compact'
}
