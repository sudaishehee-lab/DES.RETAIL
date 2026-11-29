import { useState } from 'react'
import { Link } from 'react-router-dom'

const FOOTER_LINKS = [
  { label: 'Women', href: '/women' },
  { label: 'Men', href: '/men' },
  { label: 'Campaigns', href: '/campaigns' },
  { label: 'Brand Story', href: '/brand-story' },
]

const INFO_LINKS = [
  { label: 'About', href: '/brand-story' },
  { label: 'Contact', href: 'mailto:hello@des-retail.example' },
  { label: 'Careers', href: 'mailto:careers@des-retail.example' },
  { label: 'Press', href: 'mailto:press@des-retail.example' },
]

export function Footer() {
  const [subscribed, setSubscribed] = useState(false)

  return (
    <footer className="border-t border-stone/60 bg-black text-white">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 mb-16 lg:mb-20">
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-8">
              <span className="font-serif text-white text-[20px] tracking-[-0.02em] font-medium">
                DES.RETAIL
              </span>
            </Link>
            <p className="text-stone/50 text-sm leading-relaxed max-w-xs">
              An independent contemporary luxury fashion retail house.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest text-stone/50 mb-6">
              Shop
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-stone/30 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest text-stone/50 mb-6">
              Information
            </h3>
            <ul className="space-y-3">
              {INFO_LINKS.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith('mailto:') ? (
                    <a
                      href={link.href}
                      className="text-sm text-stone/30 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-sm text-stone/30 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest text-stone/50 mb-6">
              Newsletter
            </h3>
            {subscribed ? (
              <p className="text-sm text-stone/60" role="status">
                Thank you — you are on the list.
              </p>
            ) : (
              <form
                className="space-y-3"
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubscribed(true)
                }}
              >
                <label
                  htmlFor="footer-email"
                  className="block text-xs uppercase tracking-widest text-stone/50"
                >
                  Sign up
                </label>
                <div className="relative">
                  <input
                    id="footer-email"
                    name="email"
                    type="email"
                    required
                    placeholder="email@address.com"
                    className="w-full pl-4 pr-10 py-3 text-sm bg-transparent border-b border-stone/50 focus:border-white text-white placeholder-stone/50 outline-none"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-xs uppercase tracking-widest text-stone/50 hover:text-white"
                  >
                    Go
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-stone/30 pt-12 lg:pt-16 flex flex-col lg:flex-row justify-between gap-6 text-xs text-stone/50">
          <p>DES.RETAIL. All rights reserved.</p>
          <p>Independent contemporary luxury fashion.</p>
        </div>
      </div>
    </footer>
  )
}
