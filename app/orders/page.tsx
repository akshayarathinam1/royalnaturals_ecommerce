'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Package, Truck, CheckCircle, Clock, RotateCcw, Star, ChevronRight, Search, Loader2 } from 'lucide-react'
import { getMyOrders } from '@/lib/api'

const statusConfig = {
  pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-700', icon: <Clock size={14}/> },
  confirmed: { label: 'Confirmed', color: 'bg-blue-100 text-blue-700', icon: <Clock size={14}/> },
  packed: { label: 'Packed', color: 'bg-yellow-100 text-yellow-700', icon: <Package size={14}/> },
  shipped: { label: 'Shipped', color: 'bg-orange-100 text-orange-700', icon: <Truck size={14}/> },
  delivered: { label: 'Delivered', color: 'bg-green-100 text-green-700', icon: <CheckCircle size={14}/> },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-700', icon: <RotateCcw size={14}/> },
} as const

const filters = ['All Orders', 'Active', 'Delivered', 'Cancelled']

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All Orders')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true)
        const data = await getMyOrders()
        setOrders(data)
      } catch (err) {
        console.error('Error fetching orders:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchOrders()
  }, [])

  const filtered = orders.filter(o => {
    const matchFilter = filter === 'All Orders' ||
      (filter === 'Active' && ['pending', 'confirmed', 'packed', 'shipped'].includes(o.status)) ||
      (filter === 'Delivered' && o.status === 'delivered') ||
      (filter === 'Cancelled' && o.status === 'cancelled')
    const matchSearch = (o._id || o.id).toLowerCase().includes(search.toLowerCase()) ||
      o.orderItems.some((i: any) => i.name.toLowerCase().includes(search.toLowerCase()))
    return matchFilter && matchSearch
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fdfbf3] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin text-[#dd9e1e] mx-auto mb-4" size={48} />
          <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">Retrieving your honey orders...</p>
        </div>
      </div>
    )
  }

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
          const s = statusConfig[order.status as keyof typeof statusConfig] || statusConfig.pending
          const orderId = order._id || order.id
          const orderDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
            day: '2-digit', month: 'short', year: 'numeric'
          })

          return (
            <div key={orderId} className="card p-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-bold text-black text-sm">#{orderId.slice(-8).toUpperCase()}</span>
                  <span className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${s.color}`}>
                    {s.icon} {s.label}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>{orderDate}</span>
                  <span className="font-bold text-black">₹{order.totalPrice}</span>
                </div>
              </div>

              {/* Items */}
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                {order.orderItems.map((item: any) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-12 h-12 rounded-xl border border-gray-100 overflow-hidden flex items-center justify-center p-1 bg-white">
                      <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-black">{item.name}</p>
                      <p className="text-xs text-gray-400">Qty: {item.qty}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer Actions */}
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">Payment: <span className="text-black font-semibold">{order.paymentMethod}</span></span>
                </div>
                <div className="flex items-center gap-2">
                  {order.status === 'delivered' && (
                    <button className="flex items-center gap-1 text-sm font-semibold text-[#DD8105] border border-[#EBC14E] px-3 py-1.5 rounded-lg hover:bg-[#FEF9EC] transition-colors">
                      <Star size={14}/> Rate Order
                    </button>
                  )}
                  <Link href={`/orders/${orderId}`} className="flex items-center gap-1 text-[#5C4033] font-bold text-sm hover:underline">
                    View Details <ChevronRight size={14}/>
                  </Link>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
