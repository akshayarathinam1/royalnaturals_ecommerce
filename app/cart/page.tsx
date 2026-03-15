'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Minus, Plus, Trash2, Tag, ShoppingBag, ArrowRight, Shield, Truck } from 'lucide-react'
import { useCart } from '@/lib/CartContext'

export default function CartPage() {
  const { cart, updateQty, removeFromCart, subtotal } = useCart()
  const [coupon, setCoupon] = useState('')
  const [couponApplied, setCouponApplied] = useState(false)

  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0
  const delivery = subtotal > 499 || cart.length === 0 ? 0 : 49
  const total = subtotal - discount + delivery

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-black" style={{fontFamily:'Georgia,serif'}}>Your Cart</h1>
          <p className="text-gray-500 mt-1">{cart.length} items in your cart</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {cart.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-8xl mb-6">🛒</div>
            <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-8">Looks like you haven&apos;t added any honey yet!</p>
            <Link href="/products" className="btn-primary inline-flex items-center gap-2">
              <ShoppingBag size={18}/> Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map(item => (
                <div key={item.id} className="card p-5 flex gap-5 items-center">
                  <div className="w-24 h-24 rounded-2xl flex items-center justify-center flex-shrink-0 bg-transparent p-2 border border-gray-100">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-black text-lg">{item.name}</h3>
                    <p className="text-sm text-gray-500">{item.weight}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-lg font-bold text-black">₹{item.price}</span>
                      {item.originalPrice && item.originalPrice > item.price && (
                        <>
                          <span className="text-sm text-gray-400 line-through">₹{item.originalPrice}</span>
                          <span className="text-xs text-green-600 font-semibold bg-green-50 px-2 py-0.5 rounded-full">
                            Save ₹{item.originalPrice - item.price}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-3 flex-shrink-0">
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-500 transition-colors">
                      <Trash2 size={18}/>
                    </button>
                    <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                      <button onClick={() => updateQty(item.id, -1)} className="w-9 h-9 flex items-center justify-center hover:bg-gray-50 transition-colors">
                        <Minus size={14}/>
                      </button>
                      <span className="w-10 text-center font-bold text-sm">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} className="w-9 h-9 flex items-center justify-center hover:bg-gray-50 transition-colors">
                        <Plus size={14}/>
                      </button>
                    </div>
                    <span className="font-bold text-black">₹{item.price * item.qty}</span>
                  </div>
                </div>
              ))}

              {/* Continue Shopping */}
              <Link href="/products" className="flex items-center gap-2 text-[#DD8105] font-semibold text-sm hover:gap-3 transition-all mt-4">
                ← Continue Shopping
              </Link>
            </div>

            {/* Order Summary */}
            <div className="space-y-4">
              {/* Coupon */}
              <div className="card p-5">
                <h3 className="font-bold text-black mb-3 flex items-center gap-2">
                  <Tag size={18} className="text-[#DD8105]"/> Coupon Code
                </h3>
                <div className="flex gap-2">
                  <input
                    value={coupon}
                    onChange={e => setCoupon(e.target.value)}
                    placeholder="Enter code (try HONEY10)"
                    className="flex-1 border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#EBC14E] transition-colors"
                  />
                  <button
                    onClick={() => { if (coupon.length > 2) setCouponApplied(true) }}
                    className="btn-primary py-2.5 px-4 text-sm">
                    Apply
                  </button>
                </div>
                {couponApplied && (
                  <p className="text-green-600 text-sm mt-2 font-semibold">✓ 10% discount applied!</p>
                )}
              </div>

              {/* Summary */}
              <div className="card p-5">
                <h3 className="font-bold text-black mb-5 text-lg">Order Summary</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal ({cart.reduce((s,i)=>s+i.qty,0)} items)</span>
                    <span className="font-semibold text-black">₹{subtotal}</span>
                  </div>
                  {couponApplied && (
                    <div className="flex justify-between text-green-600">
                      <span>Coupon Discount</span>
                      <span className="font-semibold">-₹{discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery</span>
                    <span className={`font-semibold ${delivery===0?'text-green-600':'text-black'}`}>
                      {delivery === 0 ? 'FREE' : `₹${delivery}`}
                    </span>
                  </div>
                  {delivery > 0 && (
                    <p className="text-xs text-gray-400 bg-yellow-50 px-3 py-1.5 rounded-lg">
                      Add ₹{499-subtotal} more for free delivery
                    </p>
                  )}
                  <div className="flex justify-between pt-3 border-t border-gray-100 text-base font-bold text-black">
                    <span>Total</span>
                    <span style={{color:'#DD8105'}}>₹{total}</span>
                  </div>
                </div>
                <Link href="/checkout" className="btn-primary w-full flex items-center justify-center gap-2 mt-5">
                  Proceed to Checkout <ArrowRight size={16}/>
                </Link>
              </div>

              {/* Security badges */}
              <div className="card p-4 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Shield size={16} className="text-[#DD8105]"/> Secure 256-bit SSL encryption
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Truck size={16} className="text-[#DD8105]"/> Estimated delivery: 3-5 business days
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
