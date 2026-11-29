import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Search, ShoppingBag } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { CartDrawer } from '@/components/CartDrawer'
import { SearchOverlay } from '@/components/SearchOverlay'

const NAV_LINKS = [
  { label: 'Women', href: '/women' },
  { label: 'Men', href: '/men' },
  { label: 'Campaigns', href: '/campaigns' },
  { label: 'Brand Story', href: '/brand-story' },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [bagOpen, setBagOpen] = useState(false)
  const location = useLocation()
  const { itemCount } = useCart()

  const closeAll = () => {
    setMobileOpen(false)
    setSearchOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 bg-ivory border-b border-stone/60">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2" onClick={closeAll}>
            <span className="font-serif text-black text-[20px] lg:text-[22px] tracking-[-0.02em] font-medium">
              DES.RETAIL
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8 text-[11px] uppercase tracking-widest text-muted-grey font-medium">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`hover:text-black transition-colors ${
                  location.pathname === link.href ? 'text-black' : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 lg:gap-2">
            <button
              className="lg:hidden p-2"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 hover:bg-charcoal/10 rounded-full transition-colors text-black"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>

            <button
              onClick={() => setBagOpen(true)}
              className="relative p-2 hover:bg-charcoal/10 rounded-full transition-colors"
              aria-label="Shopping bag"
            >
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute top-0.5 right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-black text-white text-[9px] font-medium">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
      <CartDrawer open={bagOpen} onClose={() => setBagOpen(false)} />
    </header>
  )
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black lg:hidden"
        >
          <div className="absolute top-0 right-0 p-4">
            <button onClick={onClose} className="p-2" aria-label="Close menu">
              <X className="h-6 w-6 text-white" />
            </button>
          </div>
          <div className="px-8 pt-6">
            <span className="font-serif text-white text-[20px] tracking-[-0.02em]">
              DES.RETAIL
            </span>
          </div>
          <nav className="mt-16 px-8 space-y-7">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={onClose}
                className="block text-white text-[26px] font-serif tracking-tight"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
