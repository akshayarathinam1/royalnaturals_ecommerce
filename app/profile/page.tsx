'use client'
import { useState } from 'react'
import Link from 'next/link'
import { User, Package, Heart, MapPin, Bell, LogOut, Edit3, Star, ShoppingCart, Trash2, ChevronRight, Shield } from 'lucide-react'
import { products } from '@/lib/utils'

const tabs = [
  { id: 'profile', label: 'Profile', icon: <User size={16}/> },
  { id: 'wishlist', label: 'Wishlist', icon: <Heart size={16}/> },
  { id: 'addresses', label: 'Addresses', icon: <MapPin size={16}/> },
  { id: 'notifications', label: 'Notifications', icon: <Bell size={16}/> },
]

const wishlistItems = products.slice(0, 4)

export default function ProfilePage() {
  const [tab, setTab] = useState('profile')
  const [editing, setEditing] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            {/* Avatar card */}
            <div className="card p-6 text-center">
              <div className="relative inline-block mb-4">
                <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold text-black mx-auto text-4xl" style={{background:'linear-gradient(135deg,#EBC14E,#DD8105)'}}>
                  A
                </div>
                <button className="absolute bottom-0 right-0 w-6 h-6 bg-white rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-[#EBC14E] transition-colors">
                  <Edit3 size={10} className="text-gray-500"/>
                </button>
              </div>
              <h3 className="font-bold text-black text-lg">Arun Kumar</h3>
              <p className="text-sm text-gray-500">arun@email.com</p>
              <div className="mt-3 inline-flex items-center gap-1 bg-[#EBC14E]/20 text-[#DD8105] px-3 py-1 rounded-full text-xs font-bold">
                🌟 Royal Member
              </div>
            </div>

            {/* Stats */}
            <div className="card p-4 grid grid-cols-3 gap-3 text-center">
              {[{v:'12',l:'Orders'},{v:'3',l:'Reviews'},{v:'450',l:'Points'}].map(s=>(
                <div key={s.l}>
                  <div className="text-xl font-bold text-black">{s.v}</div>
                  <div className="text-xs text-gray-400">{s.l}</div>
                </div>
              ))}
            </div>

            {/* Nav tabs */}
            <div className="card p-2 space-y-1">
              {tabs.map(t=>(
                <button key={t.id} onClick={()=>setTab(t.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${tab===t.id ? 'text-black' : 'text-gray-500 hover:bg-gray-50'}`}
                  style={tab===t.id ? {background:'#EBC14E'} : {}}>
                  {t.icon} {t.label}
                </button>
              ))}
              <Link href="/orders" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-50 transition-all">
                <Package size={16}/> My Orders
              </Link>
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 transition-all">
                <LogOut size={16}/> Sign Out
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* PROFILE TAB */}
            {tab === 'profile' && (
              <div className="card p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-black" style={{fontFamily:'Georgia,serif'}}>Personal Info</h2>
                  <button onClick={()=>setEditing(!editing)} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${editing ? 'btn-primary' : 'border border-gray-200 text-gray-600 hover:border-[#EBC14E]'}`}>
                    <Edit3 size={14}/> {editing ? 'Save Changes' : 'Edit Profile'}
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  {[
                    { label: 'Full Name', value: 'Arun Kumar', type: 'text' },
                    { label: 'Email', value: 'arun.kumar@gmail.com', type: 'email' },
                    { label: 'Phone', value: '+91 98765 43210', type: 'tel' },
                    { label: 'Date of Birth', value: '15 Jan 1992', type: 'text' },
                  ].map(f => (
                    <div key={f.label}>
                      <label className="text-sm font-semibold text-gray-700 mb-1.5 block uppercase tracking-wide text-xs">{f.label}</label>
                      {editing ? (
                        <input type={f.type} defaultValue={f.value} className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#EBC14E] transition-colors"/>
                      ) : (
                        <p className="text-black font-medium text-base border-b border-gray-100 pb-2">{f.value}</p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-5 bg-[#FEF9EC] rounded-2xl border border-[#EBC14E]/30">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-black flex items-center gap-2">
                      <Shield size={18} className="text-[#DD8105]"/> Loyalty Points
                    </h3>
                    <span className="badge-honey text-sm">450 pts</span>
                  </div>
                  <div className="w-full bg-white rounded-full h-3 overflow-hidden">
                    <div className="h-3 rounded-full" style={{width:'45%', background:'linear-gradient(90deg,#EBC14E,#DD8105)'}}/>
                  </div>
                  <div className="flex justify-between mt-1.5 text-xs text-gray-500">
                    <span>450 points earned</span>
                    <span>550 pts to next level</span>
                  </div>
                </div>
              </div>
            )}

            {/* WISHLIST TAB */}
            {tab === 'wishlist' && (
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-2xl font-bold text-black" style={{fontFamily:'Georgia,serif'}}>My Wishlist</h2>
                  <span className="text-sm text-gray-500">{wishlistItems.length} items saved</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  {wishlistItems.map(p => (
                    <div key={p.id} className="card p-0 overflow-hidden">
                      <div className="relative h-36 flex items-center justify-center text-5xl" style={{background:'linear-gradient(135deg,#FEF9EC,#FDF0C4)'}}>
                        {p.image}
                        <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
                          <Trash2 size={14} className="text-red-400"/>
                        </button>
                        <span className="absolute top-3 left-3 badge-honey">{p.tag}</span>
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-black">{p.name}</h3>
                        <p className="text-xs text-gray-400 mb-2">{p.weight}</p>
                        <div className="flex items-center gap-1 mb-3">
                          {[...Array(5)].map((_,i)=><Star key={i} size={11} className={i < Math.floor(p.rating) ? 'fill-[#EBC14E] text-[#EBC14E]':'text-gray-200'}/>)}
                          <span className="text-xs text-gray-400 ml-1">({p.reviews})</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="font-bold text-black">₹{p.price}</span>
                            <span className="text-xs text-gray-400 line-through ml-1">₹{p.originalPrice}</span>
                          </div>
                          <Link href="/cart" className="flex items-center gap-1 btn-primary py-1.5 px-3 text-xs">
                            <ShoppingCart size={13}/> Add
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ADDRESSES TAB */}
            {tab === 'addresses' && (
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-2xl font-bold text-black" style={{fontFamily:'Georgia,serif'}}>Saved Addresses</h2>
                  <button className="btn-primary flex items-center gap-2 py-2 text-sm">
                    + Add New
                  </button>
                </div>
                <div className="space-y-4">
                  {[
                    { id: 1, tag: 'Home', name: 'Arun Kumar', addr: '42, Besant Nagar, Chennai, Tamil Nadu 600090', phone: '+91 98765 43210', default: true },
                    { id: 2, tag: 'Office', name: 'Arun Kumar', addr: '14, Nungambakkam High Road, Chennai, TN 600034', phone: '+91 98765 43210', default: false },
                  ].map(a=>(
                    <div key={a.id} className={`card p-5 ${a.default ? 'border-[#EBC14E] border-2' : ''}`}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="badge-honey">{a.tag}</span>
                          {a.default && <span className="text-xs text-green-600 font-semibold bg-green-50 px-2 py-0.5 rounded-full">Default</span>}
                        </div>
                        <div className="flex gap-2">
                          <button className="text-[#DD8105] text-sm font-semibold hover:underline">Edit</button>
                          <button className="text-red-400 text-sm font-semibold hover:underline">Delete</button>
                        </div>
                      </div>
                      <p className="font-bold text-black">{a.name}</p>
                      <p className="text-sm text-gray-600 mt-0.5">{a.addr}</p>
                      <p className="text-sm text-gray-400 mt-0.5">{a.phone}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* NOTIFICATIONS TAB */}
            {tab === 'notifications' && (
              <div>
                <h2 className="text-2xl font-bold text-black mb-5" style={{fontFamily:'Georgia,serif'}}>Notifications</h2>
                <div className="space-y-3">
                  {[
                    { icon: '🍯', title: 'Order Delivered!', msg: 'Your order #RN-2025-6921 has been delivered.', time: '2 hours ago', read: false },
                    { icon: '🎉', title: 'Special Offer Just for You', msg: 'Get 20% off on all Wild Honey variants today only!', time: '1 day ago', read: false },
                    { icon: '⭐', title: 'Earn Bonus Points', msg: 'Leave a review for your last order and earn 50 points.', time: '2 days ago', read: true },
                    { icon: '🚚', title: 'Order Shipped', msg: 'Your order #RN-2025-6921 is on its way.', time: '3 days ago', read: true },
                    { icon: '✅', title: 'Account Verified', msg: 'Your email address has been successfully verified.', time: '1 week ago', read: true },
                  ].map((n,i)=>(
                    <div key={i} className={`card p-4 flex gap-4 items-start ${!n.read ? 'border-l-4 border-l-[#EBC14E]' : ''}`}>
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-xl" style={{background:'#FEF9EC'}}>
                        {n.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className={`font-semibold text-sm ${!n.read ? 'text-black' : 'text-gray-600'}`}>{n.title}</p>
                          {!n.read && <span className="w-2 h-2 rounded-full bg-[#EBC14E] flex-shrink-0"/>}
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">{n.msg}</p>
                        <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
