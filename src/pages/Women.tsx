import { StoreListing } from '@/components/StoreListing'
import { useEffect } from 'react'

export default function Women() {
  useEffect(() => {
    document.title = 'DES.RETAIL — Women\'s Collection';
  }, []);
  return (
    <StoreListing
      category="women"
      title="Women"
      subtitle="Tailoring, knitwear and considered evening wear."
      image="https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=1600&q=85"
    />
  )
}
