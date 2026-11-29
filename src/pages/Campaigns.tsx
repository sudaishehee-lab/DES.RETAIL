import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import campaigns from '@/data/campaigns.json'

export default function Campaigns() {
  useEffect(() => {
    document.title = 'DES.RETAIL — Campaigns';
  }, []);
  return (
    <div className="bg-ivory">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-14 lg:py-20">
        <span className="block text-[11px] uppercase tracking-[0.3em] text-muted-grey mb-4">
          Editorial
        </span>
        <h1 className="font-serif text-black text-[48px] lg:text-[80px] leading-[0.95] tracking-[-0.03em] max-w-3xl mb-6">
          Campaigns
        </h1>
        <p className="text-muted-grey text-lg max-w-xl">
          Seasonal studies in proportion, texture and restraint. Photographed for
          the DES.RETAIL atelier.
        </p>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 pb-20 lg:pb-28">
        {campaigns.map((campaign, index) => (
          <motion.article
            key={campaign.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center mb-20 lg:mb-32 ${
              index % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
            }`}
          >
            <div className="lg:col-span-7 aspect-[4/3] lg:aspect-[16/11] overflow-hidden">
              <img
                src={campaign.image}
                alt={campaign.title}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="lg:col-span-5 lg:px-6">
              <span className="block text-[11px] uppercase tracking-[0.3em] text-muted-grey mb-4">
                {campaign.subtitle}
              </span>
              <h2 className="font-serif text-black text-[36px] lg:text-[52px] leading-[1.02] tracking-[-0.02em] mb-5">
                {campaign.title}
              </h2>
              <p className="text-charcoal/80 text-lg leading-relaxed mb-8">
                {campaign.description}
              </p>
              <Link
                to={campaign.link}
                className="inline-flex items-center gap-3 text-[11px] uppercase tracking-widest text-black hover:text-charcoal"
              >
                {campaign.linkLabel}
                <span className="h-[1px] w-6 bg-black" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  )
}
