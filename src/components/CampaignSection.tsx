import { Link } from 'react-router-dom'

export interface CampaignSectionProps {
  campaign: {
    slug: string
    title: string
    subtitle: string
    description: string
    image: string
    link: string
    linkLabel: string
  }
}

export function CampaignSection({ campaign }: CampaignSectionProps) {
  return (
    <section className="relative bg-ivory overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-24 lg:py-32 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="aspect-[4/5] lg:aspect-[3/4] bg-ivory relative overflow-hidden">
            <img
              src={campaign.image}
              alt=""
              className="h-full w-full object-cover object-center transition-transform duration-1000"
              loading="lazy"
            />
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-widest text-muted-grey font-medium block mb-3">
              Campaign
            </span>
            <h2 className="font-serif text-black text-[32px] lg:text-[44px] tracking-tight leading-tight mb-4">
              {campaign.title}
            </h2>
            <h3 className="text-black text-lg tracking-tight mb-6">
              {campaign.subtitle}
            </h3>
            <p className="text-muted-grey text-lg leading-relaxed mb-8 max-w-md">
              {campaign.description}
            </p>
            <Link
              to={campaign.link}
              className="text-[11px] uppercase tracking-widest text-black hover:text-charcoal transition-colors flex items-center gap-2"
            >
              {campaign.linkLabel}
              <span className="h-[1px] w-4 bg-black transition-all group-hover:w-6"></span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
