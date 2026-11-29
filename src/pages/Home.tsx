import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useEffect } from 'react'
import { products } from '@/data/products'
import collections from '@/data/collections.json'
import campaigns from '@/data/campaigns.json'
import { ProductGrid } from '@/components/ProductGrid'
import { CampaignSection } from '@/components/CampaignSection'
import { Newsletter } from '@/components/Newsletter'

const newArrivals = [
  products.find((p) => p.id === 'W-001')!,
  products.find((p) => p.id === 'W-002')!,
  products.find((p) => p.id === 'M-001')!,
  products.find((p) => p.id === 'W-003')!,
  products.find((p) => p.id === 'W-009')!,
  products.find((p) => p.id === 'M-004')!,
].filter(Boolean)

export default function Home() {
  useEffect(() => {
    document.title = 'DES.RETAIL — The architecture of restraint';
  }, []);

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[86vh] bg-black overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=85"
          alt="DES.RETAIL campaign"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-black/30" />
        <div className="relative max-w-[1600px] mx-auto px-6 lg:px-12 h-full flex flex-col justify-end pb-16 lg:pb-24 pt-40 min-h-[86vh]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="block text-[11px] uppercase tracking-[0.3em] text-white/70 mb-6">
              Autumn — Winter Editorial
            </span>
            <h1 className="font-serif text-white text-[44px] lg:text-[76px] leading-[0.95] tracking-[-0.03em] mb-6">
              The architecture
              <br />
              of restraint.
            </h1>
            <p className="text-white/70 text-lg leading-relaxed max-w-md mb-10">
              Considered tailoring, neutral tones and a quiet, timeless
              silhouette. A new season of independent luxury.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/women"
                className="inline-flex items-center gap-2 bg-white text-black px-8 py-3 text-[11px] uppercase tracking-widest hover:bg-ivory transition-colors"
              >
                Shop Women
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/men"
                className="inline-flex items-center gap-2 border border-white/40 text-white px-8 py-3 text-[11px] uppercase tracking-widest hover:bg-white/10 transition-colors"
              >
                Shop Men
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="flex items-end justify-between mb-10 lg:mb-14">
            <div>
              <span className="block text-[11px] uppercase tracking-[0.3em] text-muted-grey mb-3">
                New Arrivals
              </span>
              <h2 className="font-serif text-black text-[32px] lg:text-[44px] leading-tight tracking-[-0.02em]">
                The new season
              </h2>
            </div>
            <Link
              to="/women"
              className="hidden sm:flex items-center gap-2 text-[11px] uppercase tracking-widest text-black hover:text-charcoal transition-colors"
            >
              View all
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ProductGrid products={newArrivals} className="lg:grid-cols-3" />
        </div>
      </section>

      {/* SHOP WOMEN / MEN — asymmetric */}
      <section className="bg-ivory pb-20 lg:pb-28">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
            <Link to="/women" className="group relative overflow-hidden aspect-[4/5] lg:aspect-[3/4]">
              <img
                src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=1200&q=85"
                alt="Shop women"
                className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
              <div className="absolute bottom-0 left-0 p-8 lg:p-12">
                <span className="block text-[11px] uppercase tracking-[0.3em] text-white/80 mb-2">
                  Collection
                </span>
                <h3 className="font-serif text-white text-[30px] lg:text-[40px] tracking-tight">
                  Women
                </h3>
              </div>
            </Link>
            <Link to="/men" className="group relative overflow-hidden aspect-[4/5] lg:aspect-[3/4] lg:mt-24">
              <img
                src="https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=1200&q=85"
                alt="Shop men"
                className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
              <div className="absolute bottom-0 left-0 p-8 lg:p-12">
                <span className="block text-[11px] uppercase tracking-[0.3em] text-white/80 mb-2">
                  Collection
                </span>
                <h3 className="font-serif text-white text-[30px] lg:text-[40px] tracking-tight">
                  Men
                </h3>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED COLLECTION */}
      <CampaignSection campaign={campaigns[0]} />

      {/* EDITORIAL PHOTOGRAPHY GRID — asymmetric */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-6">
            <div className="col-span-2 lg:col-span-7 aspect-[4/3] lg:aspect-[16/11] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1400&q=85"
                alt="Editorial"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="col-span-2 lg:col-span-5 lg:mt-16 aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1000&q=85"
                alt="Editorial"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="col-span-1 lg:col-span-4 aspect-square overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=85"
                alt="Editorial"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="col-span-1 lg:col-span-4 aspect-square overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=85"
                alt="Editorial"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="col-span-2 lg:col-span-4 aspect-square overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=900&q=85"
                alt="Editorial"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="mt-12 lg:mt-16 max-w-xl">
            <span className="block text-[11px] uppercase tracking-[0.3em] text-muted-grey mb-3">
              Editorial
            </span>
            <p className="font-serif text-black text-[24px] lg:text-[32px] leading-snug tracking-tight">
              A study in proportion, texture and quiet confidence — photographed
              in the north light of a Parisian atelier.
            </p>
          </div>
        </div>
      </section>

      {/* CAMPAIGN STORYTELLING */}
      <CampaignSection campaign={campaigns[1]} />

      {/* COLLECTIONS INDEX */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="flex items-end justify-between mb-10 lg:mb-14">
            <h2 className="font-serif text-black text-[32px] lg:text-[44px] leading-tight tracking-[-0.02em]">
              Collections
            </h2>
            <Link
              to="/campaigns"
              className="hidden sm:flex items-center gap-2 text-[11px] uppercase tracking-widest text-black hover:text-charcoal transition-colors"
            >
              Campaigns
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {collections.map((c) => (
              <Link
                key={c.slug}
                to={`/category/${c.slug}`}
                className="group block"
              >
                <div className="aspect-[3/4] overflow-hidden bg-ivory">
                  <img
                    src={c.image}
                    alt={c.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <h3 className="mt-4 font-serif text-black text-lg tracking-tight">
                  {c.title}
                </h3>
                <p className="text-[12px] text-muted-grey uppercase tracking-widest">
                  {c.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  )
}
