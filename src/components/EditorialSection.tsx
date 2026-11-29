export interface EditorialSectionProps {
  image: string
  heading?: string
  text?: string
  reverse?: boolean
  className?: string
}

export function EditorialSection({
  image,
  heading,
  text,
  reverse = false,
  className,
}: EditorialSectionProps) {
  return (
    <section
      className={[
        'bg-ivory border-y border-stone/60 py-20 lg:py-28 relative overflow-hidden',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div
          className={[
            'grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center',
            reverse ? 'lg:grid-flow-row-dense' : '',
          ].filter(Boolean).join(' ')}
        >
          <div className="order-2 lg:order-2 bg-ivory aspect-[4/5] relative overflow-hidden">
            <img
              src={image}
              alt=""
              className="h-full w-full object-cover object-center"
              loading="lazy"
            />
          </div>
          <div className="order-1 lg:order-1">
            {heading && (
              <>
                <span className="text-[11px] uppercase tracking-widest text-muted-grey font-medium block mb-3">
                  Editorial
                </span>
                <h2 className="font-serif text-black text-[32px] lg:text-[40px] tracking-tight leading-tight mb-4">
                  {heading}
                </h2>
              </>
            )}
            {text && (
              <p className="text-muted-grey text-lg leading-relaxed max-w-md">
                {text}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
