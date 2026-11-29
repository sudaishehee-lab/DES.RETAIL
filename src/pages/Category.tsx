import { useMemo, useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { products } from '@/data/products'
import { ProductGrid } from '@/components/ProductGrid'
import { FilterPanel } from '@/components/FilterPanel'

function titleCase(slug: string) {
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

export default function Category() {
  useEffect(() => {
    if (slug) {
      document.title = `${titleCase(slug)} — DES.RETAIL`;
    }
  }, []);
  const { slug } = useParams<{ slug: string }>()
  const [filters, setFilters] = useState({
    category: 'all',
    collection: 'all',
    sort: 'featured',
  })

  const displayName = titleCase(slug || '')

  const categoryProducts = useMemo(() => {
    const normalized = (slug || '').toLowerCase()
    const hyphenated = normalized.replace(/\s+/g, '-')
    return products.filter((p) => {
      const sub = p.subcategory.toLowerCase()
      const col = p.collection.toLowerCase()
      return (
        sub.replace(/\s+/g, '-') === hyphenated ||
        sub === normalized ||
        col.replace(/\s+/g, '-') === hyphenated ||
        col === normalized
      )
    })
  }, [slug])

  const collections = useMemo(
    () => Array.from(new Set(categoryProducts.map((p) => p.collection))),
    [categoryProducts]
  )

  const filtered = useMemo(() => {
    let list = categoryProducts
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
  }, [categoryProducts, filters.collection, filters.sort])

  return (
    <div>
      <div className="bg-ivory border-b border-stone/60">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-10 lg:py-14">
          <nav className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-muted-grey mb-6">
            <Link to="/" className="hover:text-black">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-black">{displayName}</span>
          </nav>
          <h1 className="font-serif text-black text-[40px] lg:text-[56px] leading-none tracking-[-0.02em]">
            {displayName}
          </h1>
          <p className="mt-4 text-muted-grey">
            {categoryProducts.length} pieces in this category.
          </p>
        </div>
      </div>

      <section className="bg-ivory py-10 lg:py-14">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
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
                <p className="text-muted-grey mb-6">
                  This category has no items yet.
                </p>
                <Link
                  to="/women"
                  className="text-[11px] uppercase tracking-widest text-black hover:text-charcoal"
                >
                  Browse women's collection
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
