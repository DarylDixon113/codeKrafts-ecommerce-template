'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { CheckCircle, ArrowRight, Package } from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Button from '@/components/ui/Button'

export default function OrderSuccessPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-500/10 mb-6"
            >
              <CheckCircle className="h-16 w-16 text-green-500" />
            </motion.div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Order <span className="gradient-text">Successful!</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8">
              Thank you for your purchase! We&apos;ve received your order and will start processing it right away.
            </p>

            <div className="bg-secondary/30 rounded-2xl p-8 mb-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Package className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-semibold">What&apos;s Next?</h2>
              </div>
              <ul className="text-left space-y-3 text-muted-foreground max-w-md mx-auto">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">1.</span>
                  <span>You&apos;ll receive an order confirmation email shortly</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">2.</span>
                  <span>We&apos;ll notify you when your order ships</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">3.</span>
                  <span>Track your order status in your account</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/products">
                <Button size="lg">
                  Continue Shopping
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/orders">
                <Button size="lg" variant="outline">
                  View Orders
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  )
}

