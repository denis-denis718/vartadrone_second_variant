import type { Product } from '@/types'

export const products: Product[] = [
  {
    id: '1',
    slug: 'kozak',
    name: 'Kozak',
    tagline: 'Combat-Proven FPV Drone',
    description: 'The Kozak is our flagship FPV drone, designed for precision strikes and reconnaissance missions. Battle-tested by Ukrainian forces, it combines reliability with cutting-edge technology.',
    category: 'fpv',
    image: '/images/products/kozak.webp',
    modelPath: '/models/kozak-drone.glb',
    specs: {
      flightTime: '25 min',
      range: '10 km',
      maxSpeed: '140 km/h',
      payload: '2.5 kg',
      camera: '4K 60fps',
      weight: '1.2 kg',
      dimensions: '350 x 350 x 120 mm',
      batteryType: '6S 1300mAh LiPo',
      controlSystem: 'ExpressLRS 2.4GHz',
    },
    features: [
      'NATO-standard components',
      'Modular payload system',
      'Night vision compatible',
      'EMP-resistant electronics',
      'Quick-deploy design',
      'Encrypted video transmission',
    ],
    inStock: true,
    isFeatured: true,
  },
  {
    id: '2',
    slug: 'sich',
    name: 'Sich',
    tagline: 'Long-Range Reconnaissance',
    description: 'The Sich is engineered for extended reconnaissance missions. With superior flight time and range, it provides real-time intelligence from deep behind enemy lines.',
    category: 'reconnaissance',
    image: '/images/products/sich.webp',
    modelPath: '/models/sich-drone.glb',
    specs: {
      flightTime: '45 min',
      range: '25 km',
      maxSpeed: '100 km/h',
      payload: '1 kg',
      camera: '4K 30fps + Thermal',
      weight: '2.8 kg',
      dimensions: '600 x 600 x 180 mm',
      batteryType: '6S 5000mAh LiPo',
      controlSystem: 'Long-range 900MHz',
    },
    features: [
      'Dual camera system (optical + thermal)',
      'Extended flight time',
      'Silent operation mode',
      'GPS waypoint navigation',
      'Live video streaming',
      'Automatic return-to-home',
    ],
    inStock: true,
    isFeatured: true,
  },
  {
    id: '3',
    slug: 'bulava',
    name: 'Bulava',
    tagline: 'Heavy Payload Carrier',
    description: 'The Bulava is our heavy-lift platform, capable of carrying significant payloads for diverse mission requirements. Built for reliability in demanding conditions.',
    category: 'payload',
    image: '/images/products/bulava.webp',
    modelPath: '/models/bulava-drone.glb',
    specs: {
      flightTime: '20 min',
      range: '8 km',
      maxSpeed: '80 km/h',
      payload: '5 kg',
      camera: 'HD 1080p',
      weight: '4.5 kg',
      dimensions: '800 x 800 x 250 mm',
      batteryType: '6S 8000mAh LiPo',
      controlSystem: 'ExpressLRS 2.4GHz',
    },
    features: [
      'Heavy-lift capability',
      'Reinforced carbon frame',
      'Dual battery system',
      'Precision drop mechanism',
      'All-weather operation',
      'Redundant flight systems',
    ],
    inStock: true,
    isFeatured: true,
  },
]

export const featuredProducts = products.filter((p) => p.isFeatured)

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category)
}
