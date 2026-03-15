'use client'

import Link from 'next/link'
import { CheckCircle, Truck, PackageCheck, ShoppingBag, ArrowRight } from 'lucide-react'

export default function OrderConfirmedPage() {
  // Generate a random order ID
  const orderId = `RYL-${Math.floor(Math.random() * 900000) + 100000}`

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 bg-[#fefaf0]">
      <div className="bg-white p-10 md:p-14 rounded-3xl shadow-xl border border-[#dd9e1e]/20 max-w-2xl w-full text-center relative overflow-hidden">
        
        {/* Decorative background glow */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-[#f4b301]/10 rounded-full blur-[60px]" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#b26500]/10 rounded-full blur-[80px]" />
        
        <div className="relative z-10">
          <div className="w-24 h-24 bg-[#dd9e1e]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={56} className="text-[#dd9e1e]" />
          </div>

          <h1 className="text-4xl md:text-5xl font-black text-[#5C4033] mb-4" style={{fontFamily:'Playfair Display, serif'}}>
            Order Confirmed!
          </h1>
          
          <p className="text-gray-600 mb-2 text-lg">
            Thank you for choosing pure, natural sweetness.
          </p>
          <div className="bg-gray-50 border border-gray-100 rounded-lg px-6 py-4 inline-block mb-10 shadow-sm mt-2">
            <p className="font-bold text-[#5C4033] tracking-widest text-sm uppercase">Order ID</p>
            <p className="font-mono text-[#dd9e1e] text-2xl tracking-widest font-bold mt-1">{orderId}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10 text-left">
            <div className="flex items-center gap-4 bg-[#fefaf0]/50 p-4 rounded-xl border border-[#f4b301]/10">
              <PackageCheck size={28} className="text-[#b26500] flex-shrink-0" />
              <div>
                <p className="font-bold text-[#5C4033]">We've received your order</p>
                <p className="text-sm text-gray-500">Preparing and packing right now</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 bg-[#fefaf0]/50 p-4 rounded-xl border border-[#f4b301]/10">
              <Truck size={28} className="text-[#b26500] flex-shrink-0" />
              <div>
                <p className="font-bold text-[#5C4033]">Estimated Delivery</p>
                <p className="text-sm text-gray-500">3-5 Business days</p>
              </div>
            </div>
          </div>

          <p className="text-sm text-gray-500 mb-8 border-t border-gray-100 pt-8">
            You will receive an SMS and email notification with tracking details once your order is shipped out.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/products" 
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#f4b301] hover:bg-[#dd9e1e] text-[#5C4033] font-bold shadow-lg transition-colors flex items-center justify-center gap-2 group"
            >
              Continue Shopping 
              <ShoppingBag size={18} className="group-hover:scale-110 transition-transform"/>
            </Link>
            
            <Link 
              href="/" 
              className="w-full sm:w-auto px-8 py-4 rounded-full border-2 border-gray-200 text-gray-600 hover:border-[#dd9e1e] hover:text-[#5C4033] font-bold transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
