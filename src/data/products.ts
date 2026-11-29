import productsData from './products.json'

export interface Product {
  id: string
  name: string
  category: string
  subcategory: string
  collection: string
  price: number
  description: string
  sizes: string[]
  colours: string[]
  images: string[]
  availability: 'in-stock' | 'low-stock' | 'sold-out'
}

export const products = productsData as Product[]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category)
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.category === product.category || p.collection === product.collection)
    )
    .slice(0, limit)
}

export function formatPrice(price: number): string {
  return price.toLocaleString('en-GB', { style: 'currency', currency: 'GBP' })
}
