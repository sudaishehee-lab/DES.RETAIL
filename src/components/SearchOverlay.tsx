import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Search, ArrowRight } from 'lucide-react'

const SUGGESTIONS = ['Tailoring', 'Knitwear', 'Dresses', 'Leather', 'Denim']

export function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const go = (q: string) => {
    navigate(`/search${q ? `?q=${encodeURIComponent(q)}` : ''}`)
    onClose()
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] bg-ivory"
      >
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 h-full flex flex-col">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <span className="font-serif text-black text-[20px] lg:text-[22px] tracking-[-0.02em]">
              DES.RETAIL
            </span>
            <button onClick={onClose} className="p-2" aria-label="Close search">
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex-1 flex flex-col justify-center pb-24">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="max-w-3xl w-full mx-auto"
            >
              <label className="block text-[11px] uppercase tracking-[0.3em] text-muted-grey mb-6">
                Search the collection
              </label>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  go(query)
                }}
                className="relative border-b border-charcoal/30"
              >
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-grey" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What are you looking for?"
                  className="w-full bg-transparent pl-10 pr-16 py-5 text-black text-[22px] lg:text-[30px] font-serif tracking-tight placeholder-muted-grey outline-none"
                />
                <button
                  type="submit"
                  className="absolute right-0 top-1/2 -translate-y-1/2 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-black hover:text-charcoal"
                >
                  Search <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="mt-10">
                <span className="block text-[11px] uppercase tracking-widest text-muted-grey mb-4">
                  Suggested
                </span>
                <div className="flex flex-wrap gap-3">
                  {SUGGESTIONS.map((term) => (
                    <button
                      key={term}
                      onClick={() => go(term)}
                      className="px-4 py-2 border border-stone text-[11px] uppercase tracking-widest text-charcoal hover:border-black hover:text-black transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
