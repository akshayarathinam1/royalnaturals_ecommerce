'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Package, Truck, CheckCircle, Clock, RotateCcw, Star, ChevronRight, Search } from 'lucide-react'

const orders = [
  {
    id: '#RN-2025-7483', date: '15 Mar 2025', total: 2896, status: 'confirmed',
    items: [{ name: 'Raw Forest Honey', image: '🍯', qty: 2 }, { name: 'Himalayan Wild Honey', image: '🌿', qty: 1 }],
    eta: 'Arriving Tomorrow'
  },
  {
    id: '#RN-2025-6921', date: '10 Mar 2025', total: 1148, status: 'delivered',
    items: [{ name: 'Manuka Honey', image: '⭐', qty: 1 }, { name: 'Multifloral Honey', image: '🌸', qty: 2 }],
    eta: 'Delivered on 13 Mar'
  },
  {
    id: '#RN-2025-6103', date: '28 Feb 2025', total: 699, status: 'delivered',
    items: [{ name: 'Himalayan Wild Honey', image: '🌿', qty: 1 }],
    eta: 'Delivered on 2 Mar'
  },
  {
    id: '#RN-2025-5488', date: '14 Feb 2025', total: 449, status: 'delivered',
    items: [{ name: 'Raw Forest Honey', image: '🍯', qty: 1 }],
    eta: 'Delivered on 17 Feb'
  },
]

const statusConfig = {
  confirmed: { label: 'Order Confirmed', color: 'bg-blue-100 text-blue-700', icon: <Clock size={14}/> },
  packed: { label: 'Packed', color: 'bg-yellow-100 text-yellow-700', icon: <Package size={14}/> },
  shipped: { label: 'Shipped', color: 'bg-orange-100 text-orange-700', icon: <Truck size={14}/> },
  delivered: { label: 'Delivered', color: 'bg-green-100 text-green-700', icon: <CheckCircle size={14}/> },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-700', icon: <RotateCcw size={14}/> },
} as const

const filters = ['All Orders', 'Active', 'Delivered', 'Cancelled']

export default function OrdersPage() {
  const [filter, setFilter] = useState('All Orders')
  const [search, setSearch] = useState('')

  const filtered = orders.filter(o => {
    const matchFilter = filter === 'All Orders' ||
      (filter === 'Active' && o.status === 'confirmed') ||
      (filter === 'Delivered' && o.status === 'delivered') ||
      (filter === 'Cancelled' && o.status === 'cancelled')
    const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.items.some(i => i.name.toLowerCase().includes(search.toLowerCase()))
    return matchFilter && matchSearch
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-black mb-5" style={{fontFamily:'Georgia,serif'}}>My Orders</h1>
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex gap-2 overflow-x-auto pb-1">
              {filters.map(f=>(
                <button key={f} onClick={()=>setFilter(f)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${filter===f ? 'text-black' : 'bg-white border border-gray-200 text-gray-600 hover:border-[#EBC14E]'}`}
                  style={filter===f ? {background:'#EBC14E'} : {}}>
                  {f}
                </button>
              ))}
            </div>
            <div className="flex items-center bg-white border border-gray-200 rounded-lg px-3 py-2 gap-2 w-full sm:w-52">
              <Search size={15} className="text-gray-400 flex-shrink-0"/>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search orders..." className="bg-transparent text-sm outline-none w-full"/>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-7xl mb-4">📦</div>
            <h2 className="text-2xl font-bold text-gray-700 mb-2">No orders found</h2>
            <p className="text-gray-500 mb-6">Try changing the filter or search term</p>
            <Link href="/products" className="btn-primary inline-flex items-center gap-2">Browse Products</Link>
          </div>
        ) : filtered.map(order => {
          const s = statusConfig[order.status as keyof typeof statusConfig]
          return (
            <div key={order.id} className="card p-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-bold text-black">{order.id}</span>
                  <span className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${s.color}`}>
                    {s.icon} {s.label}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>{order.date}</span>
                  <span className="font-bold text-black">₹{order.total}</span>
                </div>
              </div>

              {/* Items */}
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                {order.items.map(item => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{background:'linear-gradient(135deg,#FEF9EC,#FDF0C4)'}}>
                      {item.image}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-black">{item.name}</p>
                      <p className="text-xs text-gray-400">Qty: {item.qty}</p>
                    </div>
                  </div>
                ))}
                {order.items.length > 2 && (
                  <span className="text-sm text-gray-400">+{order.items.length - 2} more</span>
                )}
              </div>

              {/* ETA */}
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-2">
                  {order.status === 'confirmed' ? <Truck size={16} className="text-[#DD8105]"/> : <CheckCircle size={16} className="text-green-500"/>}
                  <span className={`text-sm font-semibold ${order.status === 'delivered' ? 'text-green-600' : 'text-[#DD8105]'}`}>{order.eta}</span>
                </div>
                <div className="flex items-center gap-2">
                  {order.status === 'delivered' && (
                    <button className="flex items-center gap-1 text-sm font-semibold text-[#DD8105] border border-[#EBC14E] px-3 py-1.5 rounded-lg hover:bg-[#FEF9EC] transition-colors">
                      <Star size={14}/> Rate Order
                    </button>
                  )}
                  {order.status === 'delivered' && (
                    <button className="flex items-center gap-1 text-sm font-semibold text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
                      <RotateCcw size={14}/> Reorder
                    </button>
                  )}
                  <Link href={`/order-confirmed`} className="flex items-center gap-1 btn-primary py-1.5 px-4 text-sm">
                    View Details <ChevronRight size={14}/>
                  </Link>
                </div>
              </div>

              {/* Progress bar for active orders */}
              {order.status === 'confirmed' && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-0 text-xs">
                    {['Confirmed','Packed','Shipped','Delivered'].map((step, i) => (
                      <div key={step} className="flex items-center flex-1">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-xs ${i === 0 ? 'bg-[#EBC14E] text-black' : 'bg-gray-200 text-gray-500'}`}>
                          {i + 1}
                        </div>
                        {i < 3 && <div className={`flex-1 h-0.5 ${i < 1 ? 'bg-[#EBC14E]' : 'bg-gray-200'}`}/>}
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-1 text-xs text-gray-400">
                    {['Confirmed','Packed','Shipped','Delivered'].map(s=><span key={s}>{s}</span>)}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
