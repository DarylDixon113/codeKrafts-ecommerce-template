import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ProductCard from '@/components/ProductCard'
import { Product } from '@/types'

// Mock data - replace with actual API call
const products: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    slug: 'premium-wireless-headphones',
    description: 'Experience crystal-clear audio with our flagship headphones featuring active noise cancellation.',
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
    description: 'Stay connected and track your fitness with our advanced smartwatch.',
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
    description: 'Elevate your style with these luxury sunglasses featuring UV protection.',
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
    description: 'Premium genuine leather bag with padded laptop compartment.',
    price: 259.99,
    comparePrice: 329.99,
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop'],
    categoryId: '4',
    stock: 15,
    featured: true,
  },
  {
    id: '5',
    name: 'Minimalist Watch',
    slug: 'minimalist-watch',
    description: 'Timeless design meets modern craftsmanship in this elegant timepiece.',
    price: 199.99,
    comparePrice: null,
    images: ['https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&h=800&fit=crop'],
    categoryId: '2',
    stock: 50,
    featured: false,
  },
  {
    id: '6',
    name: 'Portable Bluetooth Speaker',
    slug: 'portable-bluetooth-speaker',
    description: 'Powerful sound in a compact, waterproof design perfect for any adventure.',
    price: 129.99,
    comparePrice: 159.99,
    images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=800&fit=crop'],
    categoryId: '1',
    stock: 67,
    featured: false,
  },
]

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen py-12">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              All <span className="gradient-text">Products</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Discover our complete collection of premium products
            </p>
          </div>

          {/* Filters would go here */}
          <div className="mb-8 flex flex-wrap gap-4">
            <select className="px-4 py-2 rounded-lg border bg-background">
              <option>All Categories</option>
              <option>Electronics</option>
              <option>Watches</option>
              <option>Accessories</option>
            </select>
            <select className="px-4 py-2 rounded-lg border bg-background">
              <option>Sort by: Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest First</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

