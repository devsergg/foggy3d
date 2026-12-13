import { Product } from '../src/types'
import { sampleProducts } from '../src/data/products'

// Products are served from src/data/products.ts (placeholder catalog).
// The functions stay async so a database can be swapped back in later
// without touching the components that call them.

export async function getAllProducts(): Promise<Product[]> {
  return sampleProducts
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return sampleProducts.filter((product) => product.featured)
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  return sampleProducts.filter((product) => product.category === category)
}

export async function getProductById(id: string): Promise<Product | null> {
  return sampleProducts.find((product) => product.id === id) ?? null
}
