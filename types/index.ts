import { UserRole, OrderStatus } from '@prisma/client'

export type { UserRole, OrderStatus }

export interface User {
  id: string
  name?: string | null
  email: string
  image?: string | null
  role: UserRole
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  comparePrice?: number | null
  images: string[]
  categoryId: string
  stock: number
  featured: boolean
  category?: Category
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string | null
  image?: string | null
}

export interface CartItem {
  id: string
  product: Product
  quantity: number
}

export interface Order {
  id: string
  userId: string
  status: OrderStatus
  total: number
  subtotal: number
  tax: number
  shippingCost: number
  shippingAddress: ShippingAddress
  createdAt: Date
  orderItems: OrderItem[]
}

export interface OrderItem {
  id: string
  productId: string
  product: Product
  quantity: number
  price: number
}

export interface ShippingAddress {
  fullName: string
  address: string
  city: string
  state: string
  zipCode: string
  country: string
  phone: string
}

export interface Review {
  id: string
  userId: string
  user: User
  rating: number
  comment?: string | null
  createdAt: Date
}

