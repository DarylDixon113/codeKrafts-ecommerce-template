'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Star, ShoppingCart, Heart, Minus, Plus, Truck, Shield, RotateCcw } from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { formatPrice } from '@/lib/utils'
import { useCart } from '@/lib/store'

// Mock product data
const product = {
  id: '1',
  name: 'Premium Wireless Headphones',
  slug: 'premium-wireless-headphones',
  description: 'Experience crystal-clear audio with our flagship headphones featuring active noise cancellation and 40-hour battery life.',
  price: 299.99,
  comparePrice: 399.99,
  images: [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=800&h=800&fit=crop',
  ],
  categoryId: '1',
  stock: 45,
  featured: true,
  category: { id: '1', name: 'Electronics', slug: 'electronics' },
}

export default function ProductDetailPage() {
  const params = useParams()
  const { addItem } = useCart()
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isAdding, setIsAdding] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  const handleAddToCart = () => {
    setIsAdding(true)
    addItem(product, quantity)
    setTimeout(() => setIsAdding(false), 1000)
  }

  const discount = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0

  return (
    <>
      <Header />
      <main className="min-h-screen py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Images */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative aspect-square rounded-2xl overflow-hidden bg-secondary"
              >
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
                {discount > 0 && (
                  <Badge variant="destructive" className="absolute top-4 left-4 text-base px-4 py-2">
                    -{discount}% OFF
                  </Badge>
                )}
              </motion.div>
              
              <div className="grid grid-cols-3 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index ? 'border-primary scale-95' : 'border-transparent'
                    }`}
                  >
                    <Image src={image} alt={`${product.name} ${index + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <Badge className="mb-3">{product.category?.name}</Badge>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{product.name}</h1>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-muted-foreground">(128 reviews)</span>
                </div>
              </div>

              <div className="flex items-baseline gap-4">
                <span className="text-5xl font-bold text-primary">
                  {formatPrice(product.price)}
                </span>
                {product.comparePrice && (
                  <span className="text-2xl text-muted-foreground line-through">
                    {formatPrice(product.comparePrice)}
                  </span>
                )}
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">
                {product.description}
              </p>

              <div className="space-y-4 py-6 border-y">
                <div className="flex items-center gap-3 text-sm">
                  <Truck className="h-5 w-5 text-primary" />
                  <span>Free shipping on orders over $50</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Shield className="h-5 w-5 text-primary" />
                  <span>2-year warranty included</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <RotateCcw className="h-5 w-5 text-primary" />
                  <span>30-day return policy</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-accent transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-6 font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="p-3 hover:bg-accent transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.stock} in stock
                </span>
              </div>

              <div className="flex gap-4">
                <Button
                  size="lg"
                  onClick={handleAddToCart}
                  isLoading={isAdding}
                  className="flex-1"
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Add to Cart
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => setIsLiked(!isLiked)}
                  className="aspect-square"
                >
                  <Heart
                    className={`h-5 w-5 ${isLiked ? 'fill-red-500 text-red-500' : ''}`}
                  />
                </Button>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <Card className="p-6 lg:col-span-2">
              <h2 className="text-2xl font-bold mb-4">Product Details</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Immerse yourself in premium audio quality with our flagship wireless headphones.
                  Engineered with cutting-edge technology, these headphones deliver exceptional
                  sound clarity and deep, rich bass that brings your music to life.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">Key Features:</h3>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Active Noise Cancellation (ANC) for immersive listening</li>
                  <li>40-hour battery life on a single charge</li>
                  <li>Premium materials with comfortable ear cushions</li>
                  <li>Bluetooth 5.0 for stable connectivity</li>
                  <li>Built-in microphone for crystal-clear calls</li>
                  <li>Foldable design with premium carrying case</li>
                </ul>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-4">Specifications</h2>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="font-semibold">Driver Size</dt>
                  <dd className="text-muted-foreground">40mm</dd>
                </div>
                <div>
                  <dt className="font-semibold">Frequency Response</dt>
                  <dd className="text-muted-foreground">20Hz - 20kHz</dd>
                </div>
                <div>
                  <dt className="font-semibold">Impedance</dt>
                  <dd className="text-muted-foreground">32Ω</dd>
                </div>
                <div>
                  <dt className="font-semibold">Weight</dt>
                  <dd className="text-muted-foreground">250g</dd>
                </div>
                <div>
                  <dt className="font-semibold">Connectivity</dt>
                  <dd className="text-muted-foreground">Bluetooth 5.0, 3.5mm jack</dd>
                </div>
              </dl>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

