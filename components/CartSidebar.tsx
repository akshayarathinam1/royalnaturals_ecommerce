'use client'
import React, { useEffect, useRef } from 'react'
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '@/lib/CartContext'
import Link from 'next/link'

export default function CartSidebar() {
  const { cart, isCartOpen, setIsCartOpen, updateQty, removeFromCart, subtotal, cartCount } = useCart()
  const sidebarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
        setIsCartOpen(false)
      }
    }

    if (isCartOpen) {
      document.addEventListener('mousedown', handleOutsideClick)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.body.style.overflow = 'auto'
    }
  }, [isCartOpen, setIsCartOpen])

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Sidebar */}
      <div 
        ref={sidebarRef}
        className={`fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white z-[101] shadow-2xl transform transition-transform duration-500 ease-out flex flex-col ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-[#fdfbf3]">
          <div>
            <h2 className="text-2xl font-bold text-[#5C4033] flex items-center gap-2" style={{fontFamily:'Playfair Display, serif'}}>
              Your Hive Cart <span className="text-sm font-sans bg-[#f4b301] text-white px-2 py-0.5 rounded-full">{cartCount}</span>
            </h2>
          </div>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-2 hover:bg-[#fef4d8] rounded-full text-[#5C4033] transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-20 h-20 bg-[#fef4d8] rounded-full flex items-center justify-center text-[#f4b301]">
                <ShoppingBag size={40} />
              </div>
              <h3 className="text-xl font-bold text-[#5C4033]">Your cart is empty</h3>
              <p className="text-gray-500">Looks like you haven't added any sweet treats yet!</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="bg-[#5C4033] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#734c38] transition-all"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4 group p-3 rounded-2xl border border-transparent hover:border-[#fef4d8] hover:bg-[#fdfbf3]/50 transition-all">
                <div className="w-24 h-24 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0 relative border border-gray-100">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-contain p-2 mix-blend-multiply transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-[#5C4033] text-[15px] group-hover:text-[#b26500] transition-colors">{item.name}</h4>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{item.weight}</p>
                  </div>
                  
                  <div className="flex justify-between items-center mt-2">
                    <div className="flex items-center bg-gray-50 rounded-lg p-1 border border-gray-100">
                      <button 
                        onClick={() => updateQty(item.id, -1)}
                        className="w-7 h-7 flex items-center justify-center hover:bg-white rounded-md text-[#5C4033] transition-all"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center font-bold text-sm text-[#5C4033]">{item.qty}</span>
                      <button 
                        onClick={() => updateQty(item.id, 1)}
                        className="w-7 h-7 flex items-center justify-center hover:bg-white rounded-md text-[#5C4033] transition-all"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <span className="font-bold text-[#b26500]">₹{item.price * item.qty}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-gray-100 bg-white space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-gray-500 font-medium">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-[#5C4033] font-black text-xl">
                <span>Total</span>
                <span>₹{subtotal}</span>
              </div>
              <p className="text-[10px] text-gray-400 text-center mt-2 uppercase tracking-widest">
                Taxes and shipping calculated at checkout
              </p>
            </div>
            
            <div className="flex flex-col gap-3">
              <Link 
                href="/checkout" 
                onClick={() => setIsCartOpen(false)}
                className="w-full bg-[#5C4033] hover:bg-[#734c38] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                Checkout Now <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/cart"
                onClick={() => setIsCartOpen(false)}
                className="w-full bg-white border-2 border-[#5C4033] text-[#5C4033] py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition-all"
              >
                View Full Cart
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
