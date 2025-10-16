import { Suspense } from 'react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/home/HeroSection'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import CategoryShowcase from '@/components/home/CategoryShowcase'
import Newsletter from '@/components/home/Newsletter'

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <HeroSection />
        <Suspense fallback={<div>Loading...</div>}>
          <FeaturedProducts />
        </Suspense>
        <CategoryShowcase />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}
