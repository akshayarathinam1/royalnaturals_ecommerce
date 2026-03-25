'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { User, Package, MapPin, Bell, LogOut, Edit3, Shield, Check } from 'lucide-react'
import { toast } from 'sonner'
import { useCart } from '@/lib/CartContext'

const tabs = [
  { id: 'profile', label: 'Profile', icon: <User size={16}/> },
  { id: 'addresses', label: 'Addresses', icon: <MapPin size={16}/> },
  { id: 'notifications', label: 'Notifications', icon: <Bell size={16}/> },
]

/* ── Inline editable field ── */
interface InlineFieldProps {
  label: string
  value: string
  onSave: (val: string) => void
  type?: string
  readOnly?: boolean
  placeholder?: string
}

function InlineField({ label, value, onSave, type = 'text', readOnly = false, placeholder }: InlineFieldProps) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(value)
  const inputRef = useRef<HTMLInputElement>(null)

  // Sync if parent value changes
  useEffect(() => { setDraft(value) }, [value])

  const startEdit = () => {
    if (readOnly) return
    setEditing(true)
    setTimeout(() => inputRef.current?.focus(), 0)
  }

  const save = () => {
    setEditing(false)
    if (draft.trim() !== value) onSave(draft.trim())
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') save()
    if (e.key === 'Escape') { setDraft(value); setEditing(false) }
  }

  return (
    <div>
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">
        {label}
      </label>
      {editing ? (
        <div className="relative group">
          <input
            ref={inputRef}
            type={type}
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onBlur={save}
            onKeyDown={handleKey}
            placeholder={placeholder}
            className="w-full border-2 border-[#EBC14E] rounded-xl px-4 py-2.5 text-sm font-medium outline-none bg-[#FFFDF5] text-[#5C4033] transition-all shadow-sm"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#DD8105]">
            <Check size={14} />
          </span>
        </div>
      ) : (
        <div
          onClick={startEdit}
          className={`group flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl border border-transparent text-sm font-medium text-[#3b2e2e] border-b border-gray-100 pb-2 transition-all
            ${readOnly ? 'cursor-default text-gray-400' : 'cursor-pointer hover:border-[#EBC14E]/60 hover:bg-[#FFFDF5]'}`}
        >
          <span>{value || <span className="text-gray-400 italic">{placeholder || 'Click to edit'}</span>}</span>
          {!readOnly && (
            <Edit3 size={13} className="text-gray-300 group-hover:text-[#DD8105] flex-shrink-0 transition-colors" />
          )}
        </div>
      )}
    </div>
  )
}

/* ── Main Page ── */
export default function ProfilePage() {
  const [tab, setTab] = useState('profile')
  const { userName, userEmail, setUserName } = useCart()
  const [userPhone, setUserPhone] = useState('')
  const [userDob, setUserDob] = useState('')

  useEffect(() => {
    setUserPhone(localStorage.getItem('userPhone') || '')
    setUserDob(localStorage.getItem('userDob') || '')
  }, [])

  const saveField = (key: string, value: string, setter: (v: string) => void) => {
    localStorage.setItem(key, value)
    setter(value)
    toast.success('Saved!', { duration: 1500 })
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userName')
    localStorage.removeItem('userPhone')
    localStorage.removeItem('userDob')
    toast.success('Logged out successfully')
    setTimeout(() => { window.location.href = '/' }, 1000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-4 gap-8">

          {/* ── Sidebar ── */}
          <div className="lg:col-span-1 space-y-4">
            {/* Avatar card */}
            <div className="card p-6 text-center">
              <div className="relative inline-block mb-4">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold text-white mx-auto"
                  style={{ background: 'linear-gradient(135deg,#EBC14E,#DD8105)' }}
                >
                  {userName[0].toUpperCase()}
                </div>
              </div>
              <h3 className="font-bold text-black text-lg">{userName}</h3>
              <p className="text-sm text-gray-500 truncate">{userEmail || 'No email'}</p>
              <div className="mt-3 inline-flex items-center gap-1 bg-[#EBC14E]/20 text-[#DD8105] px-3 py-1 rounded-full text-xs font-bold">
                🌟 Royal Member
              </div>
            </div>

            {/* Stats */}
            <div className="card p-4 grid grid-cols-3 gap-3 text-center">
              {[{ v: '12', l: 'Orders' }, { v: '3', l: 'Reviews' }, { v: '450', l: 'Points' }].map(s => (
                <div key={s.l}>
                  <div className="text-xl font-bold text-black">{s.v}</div>
                  <div className="text-xs text-gray-400">{s.l}</div>
                </div>
              ))}
            </div>

            {/* Nav tabs */}
            <div className="card p-2 space-y-1">
              {tabs.map(t => (
                <button key={t.id} onClick={() => setTab(t.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${tab === t.id ? 'text-black' : 'text-gray-500 hover:bg-gray-50'}`}
                  style={tab === t.id ? { background: '#EBC14E' } : {}}>
                  {t.icon} {t.label}
                </button>
              ))}
              <Link href="/orders" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-50 transition-all">
                <Package size={16}/> My Orders
              </Link>
              <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 transition-all">
                <LogOut size={16}/> Sign Out
              </button>
            </div>
          </div>

          {/* ── Main Content ── */}
          <div className="lg:col-span-3">

            {/* PROFILE TAB */}
            {tab === 'profile' && (
              <div className="card p-8">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-black" style={{ fontFamily: 'Georgia,serif' }}>Personal Info</h2>
                  <p className="text-sm text-gray-400 mt-1">Click any field to edit it</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <InlineField
                    label="Full Name"
                    value={userName}
                    placeholder="Enter your name"
                    onSave={v => {
                      setUserName(v || 'User')   // updates context → Navbar re-renders instantly
                      toast.success('Saved!', { duration: 1500 })
                    }}
                  />
                  <InlineField
                    label="Email"
                    value={userEmail}
                    type="email"
                    readOnly
                    onSave={() => {}}
                  />
                  <InlineField
                    label="Phone"
                    value={userPhone}
                    type="tel"
                    placeholder="Enter phone number"
                    onSave={v => saveField('userPhone', v, setUserPhone)}
                  />
                  <InlineField
                    label="Date of Birth"
                    value={userDob}
                    placeholder="e.g. 15 Jan 1992"
                    onSave={v => saveField('userDob', v, setUserDob)}
                  />
                </div>

                <div className="mt-8 p-5 bg-[#FEF9EC] rounded-2xl border border-[#EBC14E]/30">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-black flex items-center gap-2">
                      <Shield size={18} className="text-[#DD8105]"/> Loyalty Points
                    </h3>
                    <span className="badge-honey text-sm">450 pts</span>
                  </div>
                  <div className="w-full bg-white rounded-full h-3 overflow-hidden">
                    <div className="h-3 rounded-full" style={{ width: '45%', background: 'linear-gradient(90deg,#EBC14E,#DD8105)' }}/>
                  </div>
                  <div className="flex justify-between mt-1.5 text-xs text-gray-500">
                    <span>450 points earned</span>
                    <span>550 pts to next level</span>
                  </div>
                </div>
              </div>
            )}

            {/* ADDRESSES TAB */}
            {tab === 'addresses' && (
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-2xl font-bold text-black" style={{ fontFamily: 'Georgia,serif' }}>Saved Addresses</h2>
                  <button className="btn-primary flex items-center gap-2 py-2 text-sm">+ Add New</button>
                </div>
                <div className="space-y-4">
                  {[
                    { id: 1, tag: 'Home', name: userName || 'User', addr: '42, Besant Nagar, Chennai, Tamil Nadu 600090', phone: userPhone || '+91 98765 43210', default: true },
                    { id: 2, tag: 'Office', name: userName || 'User', addr: '14, Nungambakkam High Road, Chennai, TN 600034', phone: userPhone || '+91 98765 43210', default: false },
                  ].map(a => (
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
                <h2 className="text-2xl font-bold text-black mb-5" style={{ fontFamily: 'Georgia,serif' }}>Notifications</h2>
                <div className="space-y-3">
                  {[
                    { icon: '🍯', title: 'Order Delivered!', msg: 'Your order #RN-2025-6921 has been delivered.', time: '2 hours ago', read: false },
                    { icon: '🎉', title: 'Special Offer Just for You', msg: 'Get 20% off on all Wild Honey variants today only!', time: '1 day ago', read: false },
                    { icon: '⭐', title: 'Earn Bonus Points', msg: 'Leave a review for your last order and earn 50 points.', time: '2 days ago', read: true },
                    { icon: '🚚', title: 'Order Shipped', msg: 'Your order #RN-2025-6921 is on its way.', time: '3 days ago', read: true },
                    { icon: '✅', title: 'Account Verified', msg: 'Your email address has been successfully verified.', time: '1 week ago', read: true },
                  ].map((n, i) => (
                    <div key={i} className={`card p-4 flex gap-4 items-start ${!n.read ? 'border-l-4 border-l-[#EBC14E]' : ''}`}>
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-xl" style={{ background: '#FEF9EC' }}>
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
