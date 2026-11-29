import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import { motion } from 'framer-motion'

export default function BrandStory() {
  useEffect(() => {
    document.title = 'DES.RETAIL — Quiet luxury, considered.';
  }, []);
  return (
    <div className="bg-ivory">
      {/* Hero */}
      <section className="relative h-[60vh] lg:h-[72vh] bg-black overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=1600&q=85"
          alt="DES.RETAIL atelier"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative max-w-[1600px] mx-auto px-6 lg:px-12 h-full flex flex-col justify-end pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="block text-[11px] uppercase tracking-[0.3em] text-white/70 mb-4">
              The House
            </span>
            <h1 className="font-serif text-white text-[44px] lg:text-[72px] leading-[0.95] tracking-[-0.03em] max-w-3xl">
              Quiet luxury, considered.
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-[1600px] mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <span className="block text-[11px] uppercase tracking-[0.3em] text-muted-grey mb-4">
              Introduction
            </span>
          </div>
          <div className="lg:col-span-8">
            <p className="font-serif text-black text-[26px] lg:text-[36px] leading-snug tracking-[-0.01em] mb-8">
              DES.RETAIL is an independent contemporary luxury fashion house,
              founded on the belief that restraint is the highest form of
              elegance.
            </p>
            <p className="text-charcoal/80 text-lg leading-relaxed max-w-2xl">
              We design a considered wardrobe of tailoring, knitwear and leather
              goods — pieces intended to be worn for years, not seasons. Each
              collection begins with proportion and material, and ends with a
              quiet, architectural silhouette.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy — image + text */}
      <section className="border-y border-stone/60">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=85"
                alt="Atelier"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-[0.3em] text-muted-grey mb-4">
                Philosophy
              </span>
              <h2 className="font-serif text-black text-[32px] lg:text-[44px] leading-tight tracking-[-0.02em] mb-6">
                Material first.
              </h2>
              <p className="text-charcoal/80 text-lg leading-relaxed mb-6">
                We work with a small circle of mills and tanneries across Europe,
                selecting fabrics for how they age rather than how they photograph.
                Mid-weight wools, liquid silks and vegetable-tanned leathers form
                the foundation of every collection.
              </p>
              <p className="text-charcoal/80 text-lg leading-relaxed">
                Nothing is added for decoration. Everything is there for a reason.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial imagery */}
      <section className="max-w-[1600px] mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          <div className="col-span-2 aspect-[4/3] lg:aspect-auto lg:h-[560px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=1400&q=85"
              alt="Model in a tailored coat"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="aspect-square lg:aspect-auto lg:h-[560px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=85"
              alt="Neutral garments on a rail"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="aspect-square lg:aspect-auto lg:h-[380px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=900&q=85"
              alt="Leather goods and accessories"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="col-span-2 aspect-[16/10] lg:aspect-auto lg:h-[380px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&q=85"
              alt="Editorial campaign"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="border-t border-stone/60">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-20 lg:py-28 text-center">
          <h2 className="font-serif text-black text-[32px] lg:text-[44px] leading-tight tracking-[-0.02em] mb-6">
            Considered, timeless, quiet.
          </h2>
          <p className="text-muted-grey text-lg max-w-xl mx-auto mb-8">
            Discover the current collection.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link
              to="/women"
              className="text-[11px] uppercase tracking-widest text-black hover:text-charcoal"
            >
              Shop Women
            </Link>
            <Link
              to="/men"
              className="text-[11px] uppercase tracking-widest text-black hover:text-charcoal"
            >
              Shop Men
            </Link>
            <Link
              to="/campaigns"
              className="text-[11px] uppercase tracking-widest text-black hover:text-charcoal"
            >
              Campaigns
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
