import { useMemo, useState } from 'react'
import { products } from '@/data/products'
import { ProductGrid } from '@/components/ProductGrid'
import { FilterPanel } from '@/components/FilterPanel'

export interface StoreListingProps {
  category: 'women' | 'men'
  title: string
  subtitle: string
  image: string
}

const SUBCATEGORIES: Record<string, string[]> = {
  women: [
    'Clothing',
    'Outerwear',
    'Tailoring',
    'Knitwear',
    'Shirts',
    'Trousers',
    'Denim',
    'Dresses',
    'Skirts',
    'Shoes',
    'Bags',
    'Accessories',
  ],
  men: [
    'Clothing',
    'Outerwear',
    'Tailoring',
    'Knitwear',
    'Shirts',
    'Trousers',
    'Denim',
    'Shoes',
    'Bags',
    'Accessories',
  ],
}

export function StoreListing({ category, title, subtitle, image }: StoreListingProps) {
  const [subcategory, setSubcategory] = useState('all')
  const [filters, setFilters] = useState({
    category: 'all',
    collection: 'all',
    sort: 'featured',
  })

  const categoryProducts = products.filter((p) => p.category === category)

  const collections = useMemo(
    () => Array.from(new Set(categoryProducts.map((p) => p.collection))),
    [categoryProducts]
  )

  const filtered = useMemo(() => {
    let list = categoryProducts
    if (subcategory !== 'all') {
      list = list.filter((p) => p.subcategory === subcategory)
    }
    if (filters.collection !== 'all') {
      list = list.filter((p) => p.collection === filters.collection)
    }
    switch (filters.sort) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price)
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price)
      case 'name-asc':
        return [...list].sort((a, b) => a.name.localeCompare(b.name))
      default:
        return list
    }
  }, [categoryProducts, subcategory, filters.collection, filters.sort])

  return (
    <div>
      {/* Page header */}
      <section className="relative h-[42vh] lg:h-[52vh] bg-black overflow-hidden">
        <img
          src={image}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative max-w-[1600px] mx-auto px-6 lg:px-12 h-full flex flex-col justify-end pb-12">
          <span className="block text-[11px] uppercase tracking-[0.3em] text-white/70 mb-3">
            The Collection
          </span>
          <h1 className="font-serif text-white text-[48px] lg:text-[72px] leading-none tracking-[-0.03em]">
            {title}
          </h1>
          <p className="mt-3 text-white/70 text-lg max-w-md">{subtitle}</p>
        </div>
      </section>

      {/* Subcategory nav */}
      <div className="border-b border-stone/60 bg-ivory sticky top-16 lg:top-20 z-30">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="flex gap-6 overflow-x-auto py-4 scrollbar-hide">
            <button
              onClick={() => setSubcategory('all')}
              className={`whitespace-nowrap text-[11px] uppercase tracking-widest transition-colors ${
                subcategory === 'all' ? 'text-black' : 'text-muted-grey hover:text-black'
              }`}
            >
              All
            </button>
            {SUBCATEGORIES[category].map((sub) => (
              <button
                key={sub}
                onClick={() => setSubcategory(sub)}
                className={`whitespace-nowrap text-[11px] uppercase tracking-widest transition-colors ${
                  subcategory === sub ? 'text-black' : 'text-muted-grey hover:text-black'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Listing */}
      <section className="bg-ivory py-10 lg:py-14">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between mb-8 text-[12px] text-muted-grey uppercase tracking-widest">
            <span>{filtered.length} pieces</span>
          </div>

          <FilterPanel
            filters={filters}
            onChange={setFilters}
            categories={[]}
            collections={collections}
          />

          <div className="mt-10">
            {filtered.length > 0 ? (
              <ProductGrid products={filtered} className="lg:grid-cols-4" />
            ) : (
              <div className="text-center py-24">
                <p className="font-serif text-black text-2xl mb-2">No pieces found</p>
                <p className="text-muted-grey">Try adjusting your filters.</p>
                <button
                  onClick={() => {
                    setSubcategory('all')
                    setFilters({ category: 'all', collection: 'all', sort: 'featured' })
                  }}
                  className="mt-6 text-[11px] uppercase tracking-widest text-black hover:text-charcoal"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
