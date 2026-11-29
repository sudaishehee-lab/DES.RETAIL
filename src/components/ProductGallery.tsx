import { useState } from 'react'
import { motion } from 'framer-motion'
import { type Product } from '@/data/products'

export interface ProductGalleryProps {
  product: Product
}

export function ProductGallery({ product }: ProductGalleryProps) {
  const [selected, setSelected] = useState(0)

  return (
    <div className="flex flex-col gap-4">
      {/* Main image */}
      <div className="aspect-[4/5] bg-ivory relative overflow-hidden">
        {product.images.map((img, i) => (
          <motion.img
            key={i}
            src={img}
            alt={i === 0 ? product.name : `${product.name} view ${i + 1}`}
            className="h-full w-full object-cover object-center absolute inset-0"
            loading={i === 0 ? 'eager' : 'lazy'}
            animate={{ opacity: selected === i ? 1 : 0 }}
            transition={{ duration: 0.35 }}
          />
        ))}
      </div>

      {/* Thumbnails */}
      {product.images.length > 1 && (
        <div className="flex gap-3">
          {product.images.map((img, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              aria-label={`View image ${i + 1}`}
              className={`w-16 lg:w-20 aspect-square bg-ivory overflow-hidden relative ${
                selected === i ? 'ring-1 ring-black' : 'ring-1 ring-transparent'
              }`}
            >
              <img
                src={img}
                alt=""
                className={`h-full w-full object-cover object-center transition-opacity ${
                  selected === i ? 'opacity-100' : 'opacity-50 hover:opacity-80'
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
