import { useState } from 'react'

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="bg-ivory border-y border-stone/60 py-16 lg:py-24">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        {!submitted ? (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setSubmitted(true)
            }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-end"
          >
            <div>
              <h2 className="font-serif text-black text-[32px] lg:text-[40px] tracking-tight leading-tight mb-6">
                Join the atelier
              </h2>
              <p className="text-muted-grey text-lg leading-relaxed">
                Receive early access to new collections and editorial updates.
              </p>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  placeholder="email@address.com"
                  required
                  className="w-full pl-5 pr-12 py-4 bg-transparent border-b border-stone text-black placeholder-muted-grey outline-none"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[11px] uppercase tracking-widest text-muted-grey hover:text-black transition-colors"
                >
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-muted-grey">
                We do not share your details with third parties.
              </p>
            </div>
          </form>
        ) : (
          <div className="text-center py-20">
            <div className="w-10 h-10 rounded-full border border-stone mx-auto mb-6 flex items-center justify-center">
              <span className="text-black font-medium text-[12px]">Done</span>
            </div>
            <h2 className="font-serif text-black text-[24px] tracking-tight mb-3">
              Thank you.
            </h2>
            <p className="text-muted-grey">You are now on the list.</p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-6 inline-block text-[11px] uppercase tracking-widest text-black hover:text-charcoal transition-colors"
            >
              Subscribe another
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
