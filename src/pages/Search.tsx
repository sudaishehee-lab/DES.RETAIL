import { useMemo, useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search as SearchIcon } from 'lucide-react'
import { products } from '@/data/products'
import { ProductGrid } from '@/components/ProductGrid'
import { FilterPanel } from '@/components/FilterPanel'

export default function Search() {
  useEffect(() => {
    document.title = 'DES.RETAIL — Search Results';
  }, []);

  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [filters, setFilters] = useState({
    category: 'all',
    collection: 'all',
    sort: 'featured',
  })

  useEffect(() => {
    setQuery(searchParams.get('q') || '')
  }, [searchParams])

  const collections = useMemo(
    () => Array.from(new Set(products.map((p) => p.collection))),
    []
  )

  const results = useMemo(() => {
    const q = (searchParams.get('q') || '').trim().toLowerCase()
    if (!q) return []

    let list = products.filter((p) => {
      const haystack = [
        p.name,
        p.description,
        p.category,
        p.subcategory,
        p.collection,
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })

    if (filters.category !== 'all') {
      list = list.filter((p) => p.category === filters.category)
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
  }, [searchParams, filters])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSearchParams(query ? { q: query } : {})
  }

  const q = searchParams.get('q') || ''
  const hasQuery = q.trim().length > 0

  return (
    <div className="bg-ivory min-h-[70vh]">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-10 lg:py-16">
        <h1 className="font-serif text-black text-[40px] lg:text-[56px] leading-none tracking-[-0.02em] mb-8">
          Search
        </h1>

        <form onSubmit={submit} className="max-w-2xl mb-10">
          <div className="relative border-b border-stone">
            <SearchIcon className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-grey" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the collection"
              className="w-full pl-8 pr-4 py-4 bg-transparent text-black placeholder-muted-grey outline-none text-lg"
              autoFocus
            />
            <button
              type="submit"
              className="absolute right-0 top-1/2 -translate-y-1/2 text-[11px] uppercase tracking-widest text-black"
            >
              Search
            </button>
          </div>
        </form>

        {hasQuery && (
          <div className="mb-8 text-[12px] text-muted-grey uppercase tracking-widest">
            {results.length} result{results.length === 1 ? '' : 's'} for “{q}”
          </div>
        )}

        {hasQuery && results.length > 0 && (
          <>
            <FilterPanel
              filters={filters}
              onChange={setFilters}
              categories={['women', 'men']}
              collections={collections}
            />
            <div className="mt-10">
              <ProductGrid products={results} className="lg:grid-cols-4" />
            </div>
          </>
        )}

        {hasQuery && results.length === 0 && (
          <div className="text-center py-24">
            <p className="font-serif text-black text-2xl mb-2">
              No results for “{q}”
            </p>
            <p className="text-muted-grey mb-8">
              Try a different term or browse the collections.
            </p>
            <div className="flex items-center justify-center gap-6">
              <Link
                to="/women"
                className="text-[11px] uppercase tracking-widest text-black hover:text-charcoal"
              >
                Women
              </Link>
              <Link
                to="/men"
                className="text-[11px] uppercase tracking-widest text-black hover:text-charcoal"
              >
                Men
              </Link>
            </div>
          </div>
        )}

        {!hasQuery && (
          <div className="py-16">
            <p className="text-muted-grey mb-8">
              Begin typing to search the collection.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Tailoring', 'Knitwear', 'Dresses', 'Leather', 'Denim'].map(
                (term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setQuery(term)
                      setSearchParams({ q: term })
                    }}
                    className="px-4 py-2 border border-stone text-[11px] uppercase tracking-widest text-charcoal hover:border-black transition-colors"
                  >
                    {term}
                  </button>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
