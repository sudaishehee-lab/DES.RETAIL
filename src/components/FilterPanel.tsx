export interface FilterState {
  category: string
  collection: string
  sort: string
}

export interface FilterPanelProps {
  filters: FilterState
  onChange: (next: FilterState) => void
  categories: string[]
  collections: string[]
}

const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A–Z' },
]

export function FilterPanel({ filters, onChange, categories, collections }: FilterPanelProps) {
  const update = (partial: Partial<FilterState>) =>
    onChange({ ...filters, ...partial })

  return (
    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 border-b border-stone/60 pb-6">
      <div className="flex flex-wrap items-end gap-6">
        {categories.length > 0 && (
          <div>
            <label className="block text-[10px] uppercase tracking-widest text-muted-grey mb-2">
              Category
            </label>
            <select
              value={filters.category}
              onChange={(e) => update({ category: e.target.value })}
              className="bg-transparent text-[13px] text-black border-b border-stone pb-1 pr-6 outline-none"
            >
              <option value="all">All</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="block text-[10px] uppercase tracking-widest text-muted-grey mb-2">
            Collection
          </label>
          <select
            value={filters.collection}
            onChange={(e) => update({ collection: e.target.value })}
            className="bg-transparent text-[13px] text-black border-b border-stone pb-1 pr-6 outline-none"
          >
            <option value="all">All</option>
            {collections.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-[10px] uppercase tracking-widest text-muted-grey mb-2">
          Sort
        </label>
        <select
          value={filters.sort}
          onChange={(e) => update({ sort: e.target.value })}
          className="bg-transparent text-[13px] text-black border-b border-stone pb-1 pr-6 outline-none"
        >
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
