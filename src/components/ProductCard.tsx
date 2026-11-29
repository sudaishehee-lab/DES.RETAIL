import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { Button } from '@/components/ui/Button'
import type { Product } from '@/data/products'

export interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem({
      productId: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      size: product.sizes[0],
      colour: product.colours[0],
      image: product.images[0],
      quantity: 1,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <article className="group relative overflow-hidden">
      <div className="aspect-[4/5] bg-ivory relative overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
        <Button
          onClick={handleAdd}
          disabled={added}
          variant="default"
          size="icon"
          className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300"
          aria-label={`Add ${product.name} to bag`}
        >
          {added ? (
            <span className="text-[10px]">Added</span>
          ) : (
            <>
              <Plus className="h-4 w-4" />{' '}
              <span className="text-[10px]">Add</span>
            </>
          )}
        </Button>
      </div>

      <Link to={`/product/${product.id}`} className="block mt-4">
        <h3 className="font-serif text-black text-lg tracking-tight leading-tight mb-1">
          {product.name}
        </h3>
        <p className="text-[12px] text-muted-grey uppercase tracking-widest">
          {product.subcategory}
        </p>
        <p className="mt-1 text-black font-medium text-[14px]">
          {product.price.toLocaleString('en-GB', {
            style: 'currency',
            currency: 'GBP',
          })}
        </p>
      </Link>
    </article>
  )
}
