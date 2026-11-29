import { Link } from 'react-router-dom'
import { useEffect } from 'react'

export default function NotFound() {
  useEffect(() => {
    document.title = 'DES.RETAIL — Page not found';
  }, []);
  return (
    <div className="bg-ivory min-h-[70vh] flex items-center justify-center">
      <div className="text-center px-6">
        <span className="block text-[11px] uppercase tracking-[0.3em] text-muted-grey mb-4">
          Error 404
        </span>
        <h1 className="font-serif text-black text-[48px] lg:text-[72px] leading-none tracking-[-0.03em] mb-6">
          Page not found
        </h1>
        <p className="text-muted-grey text-lg mb-8">
          The page you are looking for does not exist or has moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center px-8 py-3 bg-black text-white text-[11px] uppercase tracking-widest hover:bg-charcoal transition-colors"
        >
          Return home
        </Link>
      </div>
    </div>
  )
}
