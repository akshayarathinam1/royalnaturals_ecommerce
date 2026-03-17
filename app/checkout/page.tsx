'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { MapPin, CheckCircle, Shield, Truck, Loader2 } from 'lucide-react'
import { useCart } from '@/lib/CartContext'
import { createOrder } from '@/lib/api'

export default function CheckoutPage() {
  const router = useRouter()
  const { cart, subtotal, clearCart } = useCart()
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState('')
  
  // Form states
  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    city: '',
    pincode: '',
    phoneNumber: ''
  })

  const delivery = subtotal > 499 || cart.length === 0 ? 0 : 49
  const total = subtotal + delivery

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Check if logged in
    const token = localStorage.getItem('token')
    if (!token) {
      setError('Please login to place an order')
      return
    }

    setIsProcessing(true)
    setError('')

    try {
      const orderItems = cart.map(item => ({
        product: item.id || item._id,
        quantity: item.qty,
        price: item.price
      }))

      const orderData = {
        orderItems,
        shippingAddress: {
          address: formData.address,
          city: formData.city,
          pincode: formData.pincode,
          phone: formData.phoneNumber
        },
        paymentMethod: 'Cash on Delivery',
        totalPrice: total,
        shippingPrice: delivery
      }

      await createOrder(orderData)
      clearCart()
      router.push('/order-confirmed')
    } catch (err: any) {
      console.error('Order error:', err)
      setError(err.response?.data?.error || 'Failed to place order. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  if (cart.length === 0 && !isProcessing) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <Link href="/products" className="btn-primary">Return to Shop</Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white border-b border-gray-100 mb-8">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-6">
          <h1 className="text-3xl font-bold text-[#5C4033]" style={{fontFamily:'Playfair Display, serif'}}>Secure Checkout</h1>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <form onSubmit={handlePlaceOrder} className="grid lg:grid-cols-3 gap-10">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-2 space-y-6">
            
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-center font-medium">
                {error}
              </div>
            )}

            {/* Shipping Address */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-[#5C4033] mb-6 flex items-center gap-2">
                <MapPin size={20} className="text-[#dd9e1e]"/> Delivery Information
              </h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                  <input required name="fullName" value={formData.fullName} onChange={handleInputChange} placeholder="Arun Kumar" className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none focus:border-[#dd9e1e] transition-colors" />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Street Address</label>
                  <input required name="address" value={formData.address} onChange={handleInputChange} placeholder="42, Besant Nagar" className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none focus:border-[#dd9e1e] transition-colors" />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">City</label>
                  <input required name="city" value={formData.city} onChange={handleInputChange} placeholder="Chennai" className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none focus:border-[#dd9e1e] transition-colors" />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Pincode</label>
                  <input required name="pincode" value={formData.pincode} onChange={handleInputChange} placeholder="600090" className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none focus:border-[#dd9e1e] transition-colors" />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
                  <input required name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} placeholder="+91 98765 43210" className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none focus:border-[#dd9e1e] transition-colors" />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-[#5C4033] mb-6 flex items-center gap-2">
                <CheckCircle size={20} className="text-[#dd9e1e]"/> Payment Method
              </h2>
              
              <div className="space-y-3">
                {/* Simplified Payment selection - defaults to COD to make it super easy */}
                <label className="flex items-center gap-4 p-4 border-2 border-[#EBC14E] bg-[#FEF9EC] rounded-xl cursor-pointer">
                  <input type="radio" name="payment" defaultChecked className="w-5 h-5 accent-[#dd9e1e]" />
                  <div className="flex-1">
                    <p className="font-bold text-[#5C4033]">Cash on Delivery</p>
                    <p className="text-sm text-gray-600">Pay when your order arrives</p>
                  </div>
                  <span className="text-3xl text-gray-400">💵</span>
                </label>
                
                <label className="flex items-center gap-4 p-4 border-2 border-gray-100 hover:border-gray-200 rounded-xl cursor-not-allowed opacity-50">
                  <input type="radio" name="payment" disabled className="w-5 h-5" />
                  <div className="flex-1">
                    <p className="font-bold text-[#5C4033]">UPI / Card / Netbanking</p>
                    <p className="text-sm text-gray-600">Secure online payment (Coming soon)</p>
                  </div>
                  <span className="text-3xl text-gray-400">💳</span>
                </label>
              </div>
            </div>

          </div>

          {/* Right Column: Summary */}
          <div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 sticky top-28">
              <h2 className="text-xl font-bold text-[#5C4033] mb-6 border-b border-gray-100 pb-4">Order Summary</h2>
              
              <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center p-1 border border-gray-100 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm text-[#5C4033] truncate">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.weight} × {item.qty}</p>
                      <p className="font-bold text-sm mt-1">₹{item.price * item.qty}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm border-t border-gray-100 pt-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-black">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span className="font-bold text-green-600">{delivery === 0 ? 'FREE' : `₹${delivery}`}</span>
                </div>
                <div className="flex justify-between text-xl font-black text-[#5C4033] border-t border-gray-100 pt-4 mt-2">
                  <span>Total</span>
                  <span className="text-[#dd9e1e]">₹{total}</span>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isProcessing || cart.length === 0}
                className="w-full mt-8 bg-[#dd9e1e] hover:bg-[#b26500] text-white font-bold py-4 rounded-xl transition-all shadow-md disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <span className="animate-pulse">Processing...</span>
                ) : (
                  <>Place Order - ₹{total}</>
                )}
              </button>

              <div className="mt-6 flex flex-col gap-3">
                <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                  <Shield size={14} className="text-[#dd9e1e]"/> 256-bit Secure Checkout
                </div>
                <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                  <Truck size={14} className="text-[#dd9e1e]"/> Free delivery over ₹499
                </div>
              </div>

            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
