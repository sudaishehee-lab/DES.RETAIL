import { StoreListing } from '@/components/StoreListing'
import { useEffect } from 'react'

export default function Men() {
  useEffect(() => {
    document.title = 'DES.RETAIL — Men\'s Collection';
  }, []);
  return (
    <StoreListing
      category="men"
      title="Men"
      subtitle="Structured outerwear, tailoring and minimal leather goods."
      image="https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?w=1600&q=85"
    />
  )
}
