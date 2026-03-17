import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CartSidebar from '@/components/CartSidebar'
import { CartProvider } from '@/lib/CartContext'
import { Toaster } from 'sonner'

export const metadata: Metadata = {
  title: 'Royal Naturals — Pure Honey',
  description: 'Premium natural honey sourced from finest beekeepers across India.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Toaster position="top-center" richColors />
          <Navbar />
          <CartSidebar />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
