import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10)
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@luxestore.com' },
    update: {},
    create: {
      email: 'admin@luxestore.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN',
    },
  })

  console.log('✅ Created admin user:', admin.email)

  // Create regular user
  const userPassword = await bcrypt.hash('user123', 10)
  
  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      name: 'John Doe',
      password: userPassword,
      role: 'USER',
    },
  })

  console.log('✅ Created regular user:', user.email)

  // Create categories
  const categories = [
    {
      name: 'Electronics',
      slug: 'electronics',
      description: 'High-tech gadgets and devices',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400',
    },
    {
      name: 'Watches',
      slug: 'watches',
      description: 'Luxury and smart watches',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    },
    {
      name: 'Accessories',
      slug: 'accessories',
      description: 'Fashion accessories and more',
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400',
    },
    {
      name: 'Bags',
      slug: 'bags',
      description: 'Premium leather bags and backpacks',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    },
  ]

  const createdCategories = await Promise.all(
    categories.map((category) =>
      prisma.category.upsert({
        where: { slug: category.slug },
        update: {},
        create: category,
      })
    )
  )

  console.log('✅ Created categories:', createdCategories.length)

  // Create products
  const products = [
    {
      name: 'Premium Wireless Headphones',
      slug: 'premium-wireless-headphones',
      description: 'Experience crystal-clear audio with our flagship headphones featuring active noise cancellation and 40-hour battery life.',
      price: 299.99,
      comparePrice: 399.99,
      images: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800',
      ],
      categoryId: createdCategories[0].id,
      stock: 45,
      featured: true,
    },
    {
      name: 'Smart Watch Pro',
      slug: 'smart-watch-pro',
      description: 'Stay connected and track your fitness with our advanced smartwatch featuring health monitoring and GPS.',
      price: 449.99,
      comparePrice: 549.99,
      images: [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
        'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=800',
      ],
      categoryId: createdCategories[1].id,
      stock: 32,
      featured: true,
    },
    {
      name: 'Designer Sunglasses',
      slug: 'designer-sunglasses',
      description: 'Elevate your style with these luxury sunglasses featuring UV protection and premium materials.',
      price: 189.99,
      comparePrice: null,
      images: [
        'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800',
        'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800',
      ],
      categoryId: createdCategories[2].id,
      stock: 28,
      featured: true,
    },
    {
      name: 'Leather Laptop Bag',
      slug: 'leather-laptop-bag',
      description: 'Premium genuine leather bag with padded laptop compartment and multiple pockets for organization.',
      price: 259.99,
      comparePrice: 329.99,
      images: [
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
      ],
      categoryId: createdCategories[3].id,
      stock: 15,
      featured: true,
    },
    {
      name: 'Minimalist Watch',
      slug: 'minimalist-watch',
      description: 'Timeless design meets modern craftsmanship in this elegant timepiece.',
      price: 199.99,
      comparePrice: null,
      images: [
        'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800',
      ],
      categoryId: createdCategories[1].id,
      stock: 50,
      featured: false,
    },
    {
      name: 'Portable Bluetooth Speaker',
      slug: 'portable-bluetooth-speaker',
      description: 'Powerful sound in a compact, waterproof design perfect for any adventure.',
      price: 129.99,
      comparePrice: 159.99,
      images: [
        'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800',
      ],
      categoryId: createdCategories[0].id,
      stock: 67,
      featured: false,
    },
  ]

  const createdProducts = await Promise.all(
    products.map((product) =>
      prisma.product.upsert({
        where: { slug: product.slug },
        update: {},
        create: product,
      })
    )
  )

  console.log('✅ Created products:', createdProducts.length)

  console.log('🎉 Database seeded successfully!')
  console.log('\n📧 Admin credentials:')
  console.log('Email: admin@luxestore.com')
  console.log('Password: admin123')
  console.log('\n📧 User credentials:')
  console.log('Email: user@example.com')
  console.log('Password: user123')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

