'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Headphones, Watch, Glasses, Briefcase, Shirt, Laptop } from 'lucide-react'

const categories = [
  {
    name: 'Electronics',
    icon: Headphones,
    count: 1200,
    color: 'from-blue-500 to-cyan-500',
    slug: 'electronics',
  },
  {
    name: 'Watches',
    icon: Watch,
    count: 450,
    color: 'from-purple-500 to-pink-500',
    slug: 'watches',
  },
  {
    name: 'Accessories',
    icon: Glasses,
    count: 890,
    color: 'from-orange-500 to-red-500',
    slug: 'accessories',
  },
  {
    name: 'Bags',
    icon: Briefcase,
    count: 320,
    color: 'from-green-500 to-emerald-500',
    slug: 'bags',
  },
  {
    name: 'Fashion',
    icon: Shirt,
    count: 2100,
    color: 'from-pink-500 to-rose-500',
    slug: 'fashion',
  },
  {
    name: 'Tech',
    icon: Laptop,
    count: 780,
    color: 'from-indigo-500 to-blue-500',
    slug: 'tech',
  },
]

export default function CategoryShowcase() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Shop by <span className="gradient-text">Category</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Browse our extensive collection across multiple categories
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <Link key={category.slug} href={`/categories/${category.slug}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.05 }}
                  className="group relative overflow-hidden rounded-2xl bg-card border p-6 text-center cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                  
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className={`mx-auto w-16 h-16 rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 shadow-lg`}
                  >
                    <Icon className="h-8 w-8 text-white" />
                  </motion.div>
                  
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {category.count.toLocaleString()} items
                  </p>
                </motion.div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

