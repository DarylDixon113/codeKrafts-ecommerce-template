import ProductCard from '../ProductCard'
import { Product } from '@/types'

// Mock data for demonstration - replace with actual API call
const featuredProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    slug: 'premium-wireless-headphones',
    description: 'Experience crystal-clear audio with our flagship headphones featuring active noise cancellation and 40-hour battery life.',
    price: 299.99,
    comparePrice: 399.99,
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop'],
    categoryId: '1',
    stock: 45,
    featured: true,
  },
  {
    id: '2',
    name: 'Smart Watch Pro',
    slug: 'smart-watch-pro',
    description: 'Stay connected and track your fitness with our advanced smartwatch featuring health monitoring and GPS.',
    price: 449.99,
    comparePrice: 549.99,
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop'],
    categoryId: '2',
    stock: 32,
    featured: true,
  },
  {
    id: '3',
    name: 'Designer Sunglasses',
    slug: 'designer-sunglasses',
    description: 'Elevate your style with these luxury sunglasses featuring UV protection and premium materials.',
    price: 189.99,
    comparePrice: null,
    images: ['https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=800&fit=crop'],
    categoryId: '3',
    stock: 28,
    featured: true,
  },
  {
    id: '4',
    name: 'Leather Laptop Bag',
    slug: 'leather-laptop-bag',
    description: 'Premium genuine leather bag with padded laptop compartment and multiple pockets for organization.',
    price: 259.99,
    comparePrice: 329.99,
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop'],
    categoryId: '4',
    stock: 15,
    featured: true,
  },
]

export default async function FeaturedProducts() {
  // In production, fetch from API:
  // const products = await fetch('http://localhost:3000/api/products?featured=true')
  
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Products</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Handpicked selections from our premium collection
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

