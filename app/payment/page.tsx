'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Shield, Lock, ChevronRight, Check } from 'lucide-react'

const methods = [
  { id: 'upi', label: 'UPI', icon: '📱' },
  { id: 'card', label: 'Card', icon: '💳' },
  { id: 'netbanking', label: 'Net Banking', icon: '🏦' },
  { id: 'wallet', label: 'Wallet', icon: '👛' },
  { id: 'cod', label: 'COD', icon: '💵' },
]

const upiApps = [
  { id: 'gpay', label: 'Google Pay', emoji: '🔵' },
  { id: 'phonepe', label: 'PhonePe', emoji: '🟣' },
  { id: 'paytm', label: 'Paytm', emoji: '🔵' },
  { id: 'bhim', label: 'BHIM UPI', emoji: '🟠' },
]

export default function PaymentPage() {
  const [method, setMethod] = useState('upi')
  const [upiApp, setUpiApp] = useState('gpay')
  const [upiId, setUpiId] = useState('')
  const [processing, setProcessing] = useState(false)

  const handlePay = () => {
    setProcessing(true)
    setTimeout(() => { window.location.href = '/order-confirmed' }, 2000)
  }

  const total = 2896

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
            <Link href="/checkout" className="hover:text-[#DD8105] transition-colors">Checkout</Link>
            <ChevronRight size={14}/>
            <span className="text-black font-medium">Payment</span>
          </div>
          <h1 className="text-2xl font-bold text-black" style={{fontFamily:'Georgia,serif'}}>Secure Payment</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2 space-y-4">
            {/* Method Tabs */}
            <div className="card p-2 flex gap-1">
              {methods.map(m => (
                <button key={m.id} onClick={() => setMethod(m.id)}
                  className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-xl text-xs font-semibold transition-all ${method === m.id ? 'text-black shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                  style={method === m.id ? {background:'#EBC14E'} : {}}>
                  <span className="text-xl">{m.icon}</span>
                  {m.label}
                </button>
              ))}
            </div>

            {/* UPI */}
            {method === 'upi' && (
              <div className="card p-6">
                <h3 className="font-bold text-black mb-5">Pay via UPI</h3>
                <div className="grid grid-cols-4 gap-3 mb-5">
                  {upiApps.map(app => (
                    <button key={app.id} onClick={() => setUpiApp(app.id)}
                      className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${upiApp === app.id ? 'border-[#EBC14E] bg-[#FEF9EC]' : 'border-gray-200 hover:border-gray-300'}`}>
                      <span className="text-2xl">{app.emoji}</span>
                      <span className="text-xs font-semibold text-gray-700">{app.label}</span>
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-3 my-4">
                  <div className="flex-1 h-px bg-gray-200"/>
                  <span className="text-xs text-gray-400">or enter UPI ID</span>
                  <div className="flex-1 h-px bg-gray-200"/>
                </div>
                <div className="flex gap-2">
                  <input value={upiId} onChange={e => setUpiId(e.target.value)}
                    placeholder="name@upi / yourname@okicici"
                    className="flex-1 border-2 border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#EBC14E] transition-colors"/>
                  <button className="bg-gray-100 hover:bg-gray-200 px-4 py-3 rounded-xl text-sm font-semibold text-gray-700 transition-colors">Verify</button>
                </div>
              </div>
            )}

            {/* Card */}
            {method === 'card' && (
              <div className="card p-6">
                <h3 className="font-bold text-black mb-5">Card Details</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Card Number</label>
                    <input placeholder="1234  5678  9012  3456" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#EBC14E] transition-colors"/>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Cardholder Name</label>
                    <input placeholder="Name as on card" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#EBC14E] transition-colors"/>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Expiry Date</label>
                      <input placeholder="MM / YY" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#EBC14E] transition-colors"/>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-700 mb-1.5 block">CVV</label>
                      <input placeholder="•••" type="password" maxLength={4} className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#EBC14E] transition-colors"/>
                    </div>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="accent-[#EBC14E]"/>
                    <span className="text-sm text-gray-600">Save card for faster checkout</span>
                  </label>
                </div>
              </div>
            )}

            {/* Net Banking */}
            {method === 'netbanking' && (
              <div className="card p-6">
                <h3 className="font-bold text-black mb-5">Net Banking</h3>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {['State Bank of India','HDFC Bank','ICICI Bank','Axis Bank','Kotak Mahindra','Punjab National'].map(bank => (
                    <label key={bank} className="flex items-center gap-3 p-3 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-[#EBC14E] transition-colors">
                      <input type="radio" name="bank" className="accent-[#EBC14E]"/>
                      <span className="text-sm font-medium text-gray-700">{bank}</span>
                    </label>
                  ))}
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Other Banks</label>
                  <select className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#EBC14E] transition-colors bg-white">
                    <option>Select your bank</option>
                    <option>Bank of Baroda</option>
                    <option>Canara Bank</option>
                    <option>IndusInd Bank</option>
                  </select>
                </div>
              </div>
            )}

            {/* Wallet */}
            {method === 'wallet' && (
              <div className="card p-6">
                <h3 className="font-bold text-black mb-5">Digital Wallets</h3>
                <div className="space-y-3">
                  {[{name:'Paytm',emoji:'💙',balance:'₹1,245'},{name:'Amazon Pay',emoji:'🛍️',balance:'₹380'},{name:'Mobikwik',emoji:'💚',balance:'Not linked'},{name:'Freecharge',emoji:'🔶',balance:'Not linked'}].map(w=>(
                    <label key={w.name} className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-[#EBC14E] transition-colors">
                      <input type="radio" name="wallet" className="accent-[#EBC14E]"/>
                      <span className="text-2xl">{w.emoji}</span>
                      <span className="font-semibold text-black flex-1">{w.name}</span>
                      <span className="text-sm text-gray-400">{w.balance}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* COD */}
            {method === 'cod' && (
              <div className="card p-6 text-center">
                <div className="text-6xl mb-4">💵</div>
                <h3 className="font-bold text-black text-xl mb-2">Cash on Delivery</h3>
                <p className="text-gray-500 text-sm max-w-xs mx-auto">Pay in cash when your order is delivered. Please keep exact change ready.</p>
                <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-xl p-3">
                  <p className="text-yellow-700 text-sm font-medium">⚠️ COD available for orders up to ₹5,000</p>
                </div>
              </div>
            )}

            {/* Security note */}
            <div className="flex items-center gap-3 bg-white rounded-xl p-4 border border-gray-100">
              <Lock size={18} className="text-[#DD8105] flex-shrink-0"/>
              <p className="text-xs text-gray-500">Your payment info is encrypted with 256-bit SSL. We never store card details.</p>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-4">
            <div className="card p-5">
              <h3 className="font-bold text-black text-lg mb-4">Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600"><span>Items (4)</span><span>₹2,896</span></div>
                <div className="flex justify-between text-green-600"><span>Delivery</span><span>FREE</span></div>
                <div className="flex justify-between text-green-600"><span>Discount</span><span>-₹290</span></div>
                <div className="flex justify-between font-bold text-base text-black pt-3 border-t border-gray-100">
                  <span>Total</span><span style={{color:'#DD8105'}}>₹{total}</span>
                </div>
              </div>

              <button onClick={handlePay} disabled={processing}
                className="w-full mt-5 flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-black text-lg transition-all disabled:opacity-70"
                style={{background:'linear-gradient(135deg,#EBC14E,#DD8105)'}}>
                {processing ? (
                  <><div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"/> Processing...</>
                ) : (
                  <><Shield size={18}/> Pay ₹{total}</>
                )}
              </button>
            </div>

            <div className="card p-4">
              <p className="text-xs text-gray-500 font-semibold mb-2">100% SECURE PAYMENT</p>
              <div className="flex flex-wrap gap-2">
                {['Visa','Mastercard','RuPay','UPI','Paytm'].map(p=>(
                  <span key={p} className="text-xs bg-gray-50 border border-gray-200 px-2 py-1 rounded text-gray-600">{p}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
