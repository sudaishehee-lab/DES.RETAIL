import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from '@/context/CartContext'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import Home from '@/pages/Home'
import Women from '@/pages/Women'
import Men from '@/pages/Men'
import Category from '@/pages/Category'
import ProductDetail from '@/pages/ProductDetail'
import Search from '@/pages/Search'
import ShoppingBagPage from '@/pages/ShoppingBagPage'
import Checkout from '@/pages/Checkout'
import Campaigns from '@/pages/Campaigns'
import BrandStory from '@/pages/BrandStory'
import NotFound from '@/pages/NotFound'

import '@/styles/globals.css'

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-ivory">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/women" element={<Women />} />
              <Route path="/men" element={<Men />} />
              <Route path="/category/:slug" element={<Category />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/search" element={<Search />} />
              <Route path="/bag" element={<ShoppingBagPage />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/campaigns" element={<Campaigns />} />
              <Route path="/brand-story" element={<BrandStory />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </CartProvider>
  )
}
