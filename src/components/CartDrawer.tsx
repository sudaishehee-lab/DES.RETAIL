import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { Button } from '@/components/ui/Button'

export interface CartDrawerProps {
  open: boolean
  onClose: () => void
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, removeItem, setQuantity, clearCart, subtotal } = useCart()
  const navigate = useNavigate()
  const [removing, setRemoving] = useState<string>('')

  const isEmpty = items.length === 0

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed inset-y-0 right-0 z-50 w-full lg:w-[420px] bg-white shadow-2xl flex flex-col"
          >
            <div className="px-6 py-5 flex items-center justify-between border-b border-stone/30">
              <h2 className="font-serif text-black text-xl tracking-tight">Shopping Bag</h2>
              <button onClick={onClose} className="p-2">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {isEmpty ? (
                <div className="flex flex-col items-center justify-center h-64 text-center">
                  <div className="w-12 h-12 rounded-full border border-stone mb-4 flex items-center justify-center text-muted-grey">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-8 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" />
                    </svg>
                  </div>
                  <p className="font-serif text-black text-lg">Your bag is empty.</p>
                  <p className="mt-2 text-sm text-muted-grey">
                    Discover something to add to your collection.
                  </p>
                  <Button onClick={onClose} variant="default" className="mt-6">
                    Continue shopping
                  </Button>
                </div>
              ) : (
                <div className="space-y-5">
                  {items.map((item) => (
                    <div
                      key={`${item.productId}-${item.size}-${item.colour}`}
                      className="flex gap-5 animate-in fade-in slide-in-from-right-2 duration-300"
                    >
                      <div className="flex-shrink-0 w-20 aspect-square bg-ivory overflow-hidden relative">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                        {removing === item.productId && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/80">
                            <Loader2 className="h-5 w-5 text-white animate-spin" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <Link to={`/product/${item.productId}`}>
                          <h3 className="font-serif text-black text-base leading-tight mb-1">
                            {item.name}
                          </h3>
                        </Link>
                        <p className="text-[12px] text-muted-grey uppercase tracking-widest mb-2">
                          Size {item.size} · {item.colour}
                        </p>
                        <p className="text-black font-medium">
                          {item.price.toLocaleString('en-GB', {
                            style: 'currency',
                            currency: 'GBP',
                          })}
                        </p>
                        <div className="mt-3 flex items-center gap-2">
                          <button
                            onClick={() =>
                              setQuantity(
                                item.productId,
                                item.size,
                                item.colour,
                                item.quantity - 1
                              )
                            }
                            className="w-8 h-8 rounded border border-stone flex items-center justify-center text-black hover:bg-charcoal hover:text-white transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <ChevronLeft className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center text-[13px] font-medium">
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
                            className="w-8 h-8 rounded border border-stone flex items-center justify-center text-black hover:bg-charcoal hover:text-white transition-colors"
                            aria-label="Increase quantity"
                          >
                            <ChevronRight className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              setRemoving(item.productId)
                              removeItem(item.productId, item.size, item.colour)
                              setTimeout(() => setRemoving(''), 300)
                            }}
                            className="ml-4 text-[12px] text-muted-grey hover:text-black uppercase tracking-widest"
                            aria-label="Remove item"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-stone/30 px-6 py-6">
              {!isEmpty && (
                <>
                  <div className="flex justify-between mb-2 text-[13px]">
                    <span className="text-muted-grey">Subtotal</span>
                    <span className="text-black font-medium">
                      {subtotal.toLocaleString('en-GB', {
                        style: 'currency',
                        currency: 'GBP',
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between mb-6 text-xs text-muted-grey uppercase tracking-widest">
                    <span>Shipping calculated at checkout</span>
                  </div>
                  <Button
                    onClick={() => {
                      navigate('/checkout')
                      onClose()
                    }}
                    variant="default"
                    className="w-full"
                  >
                    Proceed to checkout
                  </Button>
                  <button
                    onClick={() => {
                      clearCart()
                      onClose()
                    }}
                    className="w-full mt-3 text-[12px] uppercase tracking-widest text-muted-grey hover:text-black transition-colors"
                  >
                    Empty bag
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
