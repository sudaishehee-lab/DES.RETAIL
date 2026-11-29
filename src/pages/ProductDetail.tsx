import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronRight, Minus, Plus } from 'lucide-react'
import {
  getProductById,
  getRelatedProducts,
  formatPrice,
} from '@/data/products'
import { ProductGallery } from '@/components/ProductGallery'
import { ProductGrid } from '@/components/ProductGrid'
import { Button } from '@/components/ui/Button'
import { useCart } from '@/context/CartContext'

const AVAILABILITY_LABEL: Record<string, string> = {
  'in-stock': 'In stock — ships within 2–3 days',
  'low-stock': 'Low stock — limited availability',
  'sold-out': 'Sold out',
}

export default function ProductDetail() {
  useEffect(() => {
    if (product) {
      document.title = `${product.name} — DES.RETAIL`;
    }
  }, []);
  const { id } = useParams<{ id: string }>()
  const product = id ? getProductById(id) : undefined
  const { addItem } = useCart()

  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedColour, setSelectedColour] = useState<string | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const [error, setError] = useState('')

  if (!product) {
    return (
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-32 text-center">
        <h1 className="font-serif text-black text-3xl mb-4">Product not found</h1>
        <p className="text-muted-grey mb-6">
          The piece you are looking for is no longer available.
        </p>
        <Link
          to="/women"
          className="text-[11px] uppercase tracking-widest text-black hover:text-charcoal"
        >
          Continue shopping
        </Link>
      </div>
    )
  }

  const related = getRelatedProducts(product)

  const handleAdd = () => {
    if (!selectedSize) {
      setError('Please select a size.')
      return
    }
    if (!selectedColour) {
      setError('Please select a colour.')
      return
    }
    setError('')
    addItem({
      productId: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      size: selectedSize,
      colour: selectedColour,
      image: product.images[0],
      quantity,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="bg-ivory">
      {/* Breadcrumb */}
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 pt-8">
        <nav className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-muted-grey">
          <Link to="/" className="hover:text-black">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link
            to={product.category === 'women' ? '/women' : '/men'}
            className="hover:text-black"
          >
            {product.category === 'women' ? 'Women' : 'Men'}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-black">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
          <ProductGallery product={product} />

          <div className="lg:sticky lg:top-28 self-start">
            <span className="block text-[11px] uppercase tracking-[0.3em] text-muted-grey mb-3">
              {product.collection}
            </span>
            <h1 className="font-serif text-black text-[32px] lg:text-[42px] leading-tight tracking-[-0.02em] mb-3">
              {product.name}
            </h1>
            <p className="text-black text-xl font-medium mb-6">
              {formatPrice(product.price)}
            </p>
            <p className="text-charcoal/80 leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Colour */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-widest text-black">
                  Colour
                </span>
                <span className="text-[11px] text-muted-grey">
                  {selectedColour || 'Select a colour'}
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.colours.map((colour) => (
                  <button
                    key={colour}
                    onClick={() => setSelectedColour(colour)}
                    className={`px-4 py-2 text-[12px] border transition-colors ${
                      selectedColour === colour
                        ? 'border-black bg-black text-white'
                        : 'border-stone text-charcoal hover:border-black'
                    }`}
                  >
                    {colour}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-widest text-black">
                  Size
                </span>
                <span className="text-[11px] text-muted-grey">
                  {selectedSize ? `Size ${selectedSize}` : 'Select a size'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[48px] px-3 py-2 text-[12px] border transition-colors ${
                      selectedSize === size
                        ? 'border-black bg-black text-white'
                        : 'border-stone text-charcoal hover:border-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <span className="block text-[11px] uppercase tracking-widest text-black mb-3">
                Quantity
              </span>
              <div className="inline-flex items-center border border-stone">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-stone/20"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center text-[13px]">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-stone/20"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Availability */}
            <p className="text-[12px] text-muted-grey mb-4">
              {AVAILABILITY_LABEL[product.availability]}
            </p>

            {error && (
              <p className="text-[12px] text-red-700 mb-4" role="alert">
                {error}
              </p>
            )}

            <Button
              onClick={handleAdd}
              disabled={added || product.availability === 'sold-out'}
              variant="default"
              className="w-full h-12"
            >
              {added ? 'Added to bag' : 'Add to bag'}
            </Button>

            {/* Details */}
            <div className="mt-10 border-t border-stone/60 pt-6 space-y-4 text-[12px] text-muted-grey">
              <details className="group">
                <summary className="cursor-pointer uppercase tracking-widest text-black flex justify-between">
                  Details
                  <Plus className="h-4 w-4 group-open:hidden" />
                  <Minus className="h-4 w-4 hidden group-open:block" />
                </summary>
                <p className="mt-3 leading-relaxed">
                  Composition and care instructions are printed on the garment
                  label. Dry clean only. Designed in the atelier.
                </p>
              </details>
              <details className="group">
                <summary className="cursor-pointer uppercase tracking-widest text-black flex justify-between">
                  Shipping & returns
                  <Plus className="h-4 w-4 group-open:hidden" />
                  <Minus className="h-4 w-4 hidden group-open:block" />
                </summary>
                <p className="mt-3 leading-relaxed">
                  Complimentary shipping on all orders. Returns accepted within
                  30 days of delivery in original condition.
                </p>
              </details>
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t border-stone/60 py-16 lg:py-24">
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
            <h2 className="font-serif text-black text-[28px] lg:text-[36px] tracking-tight mb-10">
              You may also like
            </h2>
            <ProductGrid products={related} className="lg:grid-cols-4" />
          </div>
        </section>
      )}
    </div>
  )
}
