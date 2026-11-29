import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Check } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { Button } from '@/components/ui/Button'
import { formatPrice } from '@/data/products'

interface FormData {
  email: string
  firstName: string
  lastName: string
  address: string
  city: string
  postcode: string
  country: string
}

const EMPTY: FormData = {
  email: '',
  firstName: '',
  lastName: '',
  address: '',
  city: '',
  postcode: '',
  country: 'United Kingdom',
}

export default function Checkout() {
  useEffect(() => {
    document.title = 'DES.RETAIL — Checkout — Demonstration';
  }, []);
  const { items, subtotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState<FormData>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [confirmed, setConfirmed] = useState(false)
  const [orderRef, setOrderRef] = useState('')

  const update = (key: keyof FormData, value: string) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormData, string>> = {}
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Enter a valid email address.'
    if (!form.firstName.trim()) next.firstName = 'Required.'
    if (!form.lastName.trim()) next.lastName = 'Required.'
    if (!form.address.trim()) next.address = 'Required.'
    if (!form.city.trim()) next.city = 'Required.'
    if (!form.postcode.trim()) next.postcode = 'Required.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    const ref = 'DES-' + Math.random().toString(36).slice(2, 8).toUpperCase()
    setOrderRef(ref)
    setConfirmed(true)
    clearCart()
    window.scrollTo(0, 0)
  }

  if (confirmed) {
    return (
      <div className="bg-ivory min-h-[70vh]">
        <div className="max-w-2xl mx-auto px-6 py-20 lg:py-28 text-center">
          <div className="w-12 h-12 rounded-full border border-black mx-auto mb-8 flex items-center justify-center">
            <Check className="h-6 w-6" />
          </div>
          <h1 className="font-serif text-black text-[36px] lg:text-[48px] leading-tight tracking-[-0.02em] mb-4">
            Thank you.
          </h1>
          <p className="text-muted-grey text-lg mb-2">
            Your demonstration order has been recorded.
          </p>
          <p className="text-[11px] uppercase tracking-widest text-black mb-8">
            Reference {orderRef}
          </p>

          <div className="border border-stone/60 bg-white p-6 text-left text-sm text-charcoal/80 mb-8">
            <p className="font-medium text-black mb-2">Demonstration only</p>
            <p>
              This is a demonstration checkout. No payment has been taken and no
              order will be fulfilled. No real payment information was collected.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Button onClick={() => navigate('/women')} variant="default">
              Continue shopping
            </Button>
            <Link
              to="/"
              className="inline-flex items-center px-6 h-10 border border-stone text-[11px] uppercase tracking-widest text-black hover:bg-stone/10"
            >
              Return home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="bg-ivory min-h-[60vh] flex items-center justify-center">
        <div className="text-center px-6">
          <h1 className="font-serif text-black text-3xl mb-4">Your bag is empty</h1>
          <p className="text-muted-grey mb-6">
            Add something to your bag before checking out.
          </p>
          <Link
            to="/women"
            className="text-[11px] uppercase tracking-widest text-black hover:text-charcoal"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    )
  }

  const field = (
    key: keyof FormData,
    label: string,
    opts: { type?: string; full?: boolean; placeholder?: string } = {}
  ) => (
    <div className={opts.full ? 'sm:col-span-2' : ''}>
      <label className="block text-[11px] uppercase tracking-widest text-muted-grey mb-2">
        {label}
      </label>
      <input
        id={key}
        name={key}
        type={opts.type || 'text'}
        value={form[key]}
        onChange={(e) => update(key, e.target.value)}
        placeholder={opts.placeholder}
        className={`w-full bg-transparent border-b py-3 text-black outline-none ${
          errors[key] ? 'border-red-700' : 'border-stone focus:border-black'
        }`}
      />
      {errors[key] && (
        <p className="mt-1 text-[11px] text-red-700">{errors[key]}</p>
      )}
    </div>
  )

  return (
    <div className="bg-ivory">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-10 lg:py-16">
        <div className="mb-10">
          <span className="block text-[11px] uppercase tracking-[0.3em] text-muted-grey mb-3">
            Checkout — Demonstration
          </span>
          <h1 className="font-serif text-black text-[40px] lg:text-[56px] leading-none tracking-[-0.02em]">
            Checkout
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 lg:gap-20">
          <form onSubmit={handleSubmit} noValidate>
            <section className="mb-12">
              <h2 className="font-serif text-black text-2xl mb-6">
                Contact information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {field('email', 'Email', {
                  type: 'email',
                  full: true,
                  placeholder: 'email@address.com',
                })}
              </div>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-black text-2xl mb-6">
                Shipping information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {field('firstName', 'First name')}
                {field('lastName', 'Last name')}
                {field('address', 'Address', { full: true })}
                {field('city', 'City')}
                {field('postcode', 'Postcode')}
                {field('country', 'Country', { full: true })}
              </div>
            </section>

            <section className="mb-10">
              <h2 className="font-serif text-black text-2xl mb-4">Payment</h2>
              <div className="border border-stone/60 bg-white p-6 text-sm text-charcoal/80">
                <p className="font-medium text-black mb-2">
                  No payment is collected.
                </p>
                <p>
                  This checkout is a demonstration. Submitting this form will
                  create a mock order confirmation only — no payment details are
                  requested, stored or processed.
                </p>
              </div>
            </section>

            <Button type="submit" variant="default" className="w-full h-12">
              Place demonstration order
            </Button>
          </form>

          {/* Summary */}
          <aside className="lg:sticky lg:top-28 self-start">
            <div className="bg-white p-6 lg:p-8 border border-stone/40">
              <h2 className="font-serif text-black text-xl mb-6">
                Order Summary
              </h2>
              <div className="space-y-4 border-b border-stone/60 pb-4 mb-4">
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}-${item.colour}`}
                    className="flex gap-4"
                  >
                    <div className="w-16 aspect-[4/5] bg-ivory overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 text-[13px]">
                      <p className="text-black leading-tight">{item.name}</p>
                      <p className="text-muted-grey text-[11px] mt-1 uppercase tracking-widest">
                        {item.size} · {item.colour} · Qty {item.quantity}
                      </p>
                    </div>
                    <p className="text-[13px] text-black">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-[13px] mb-2">
                <span className="text-muted-grey">Subtotal</span>
                <span className="text-black">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[13px] mb-4">
                <span className="text-muted-grey">Shipping</span>
                <span className="text-black">Complimentary</span>
              </div>
              <div className="flex justify-between border-t border-stone/60 pt-4">
                <span className="text-[11px] uppercase tracking-widest text-black">
                  Total
                </span>
                <span className="text-black font-medium text-lg">
                  {formatPrice(subtotal)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
