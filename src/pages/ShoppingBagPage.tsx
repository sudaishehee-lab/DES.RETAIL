import { Link, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { Button } from '@/components/ui/Button'
import { formatPrice } from '@/data/products'

export default function ShoppingBagPage() {
  useEffect(() => {
    document.title = 'DES.RETAIL — Shopping Bag';
  }, []);
  const { items, removeItem, setQuantity, clearCart, subtotal, itemCount } =
    useCart()
  const navigate = useNavigate()

  if (items.length === 0) {
    return (
      <div className="bg-ivory min-h-[70vh]">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-20 lg:py-28">
          <h1 className="font-serif text-black text-[40px] lg:text-[56px] leading-none tracking-[-0.02em] mb-12">
            Shopping Bag
          </h1>
          <div className="text-center py-24 border-t border-stone/60">
            <p className="font-serif text-black text-2xl mb-3">
              Your bag is empty.
            </p>
            <p className="text-muted-grey mb-8">
              Discover something to add to your collection.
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
        </div>
      </div>
    )
  }

  return (
    <div className="bg-ivory">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-10 lg:py-16">
        <div className="flex items-baseline justify-between mb-10">
          <h1 className="font-serif text-black text-[40px] lg:text-[56px] leading-none tracking-[-0.02em]">
            Shopping Bag
          </h1>
          <span className="text-[12px] text-muted-grey uppercase tracking-widest">
            {itemCount} item{itemCount === 1 ? '' : 's'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-20">
          {/* Items */}
          <div className="border-t border-stone/60">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.size}-${item.colour}`}
                className="flex gap-5 lg:gap-8 py-8 border-b border-stone/60"
              >
                <Link
                  to={`/product/${item.productId}`}
                  className="flex-shrink-0 w-24 lg:w-36 aspect-[4/5] bg-ivory overflow-hidden"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between gap-4">
                      <div>
                        <Link
                          to={`/product/${item.productId}`}
                          className="font-serif text-black text-lg leading-tight hover:text-charcoal"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-1 text-[12px] text-muted-grey uppercase tracking-widest">
                          Size {item.size} · {item.colour}
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          removeItem(item.productId, item.size, item.colour)
                        }
                        className="p-1 self-start text-muted-grey hover:text-black"
                        aria-label="Remove item"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-3 text-black font-medium">
                      {formatPrice(item.price)}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <button
                      onClick={() =>
                        setQuantity(
                          item.productId,
                          item.size,
                          item.colour,
                          item.quantity - 1
                        )
                      }
                      className="w-8 h-8 border border-stone flex items-center justify-center hover:bg-charcoal hover:text-white transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-[13px]">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        setQuantity(
                          item.productId,
                          item.size,
                          item.colour,
                          item.quantity + 1
                        )
                      }
                      className="w-8 h-8 border border-stone flex items-center justify-center hover:bg-charcoal hover:text-white transition-colors"
                      aria-label="Increase quantity"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="hidden sm:block text-right">
                  <p className="text-black font-medium">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            ))}

            <div className="flex justify-between items-center py-6">
              <Link
                to="/women"
                className="text-[11px] uppercase tracking-widest text-muted-grey hover:text-black"
              >
                Continue shopping
              </Link>
              <button
                onClick={clearCart}
                className="text-[11px] uppercase tracking-widest text-muted-grey hover:text-black"
              >
                Empty bag
              </button>
            </div>
          </div>

          {/* Summary */}
          <aside className="lg:sticky lg:top-28 self-start">
            <div className="bg-white p-6 lg:p-8 border border-stone/40">
              <h2 className="font-serif text-black text-xl mb-6">
                Order Summary
              </h2>
              <div className="space-y-3 text-[13px] border-b border-stone/60 pb-4 mb-4">
                <div className="flex justify-between">
                  <span className="text-muted-grey">Subtotal</span>
                  <span className="text-black font-medium">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-grey">Shipping</span>
                  <span className="text-black">Complimentary</span>
                </div>
              </div>
              <div className="flex justify-between mb-6">
                <span className="text-[11px] uppercase tracking-widest text-black">
                  Total
                </span>
                <span className="text-black font-medium text-lg">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <Button
                onClick={() => navigate('/checkout')}
                variant="default"
                className="w-full h-12"
              >
                Proceed to checkout
              </Button>
              <p className="mt-4 text-[11px] text-muted-grey text-center">
                Taxes and shipping calculated at checkout.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
