'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { User, Package, MapPin, LogOut, Edit3, Shield, Check, CalendarDays, Plus, Trash2, Star, X, Home, Briefcase } from 'lucide-react'
import { toast } from 'sonner'
import { useCart } from '@/lib/CartContext'

const tabs = [
  { id: 'profile', label: 'Profile', icon: <User size={16}/> },
  { id: 'addresses', label: 'Addresses', icon: <MapPin size={16}/> },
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

/* ── Date Picker Field ── */
interface DatePickerFieldProps {
  label: string
  value: string
  onSave: (val: string) => void
}

function DatePickerField({ label, value, onSave }: DatePickerFieldProps) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(value)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => { setDraft(value) }, [value])

  const startEdit = () => {
    setEditing(true)
    setTimeout(() => inputRef.current?.showPicker?.(), 50)
  }

  const save = (v: string) => {
    setEditing(false)
    if (v !== value) onSave(v)
  }

  const formatDisplay = (iso: string) => {
    if (!iso) return ''
    const d = new Date(iso + 'T00:00:00')
    if (isNaN(d.getTime())) return iso
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
  }

  return (
    <div>
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">
        {label}
      </label>
      {editing ? (
        <div className="relative">
          <input
            ref={inputRef}
            type="date"
            value={draft}
            max={new Date().toISOString().split('T')[0]}
            onChange={e => setDraft(e.target.value)}
            onBlur={e => save(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') save(draft)
              if (e.key === 'Escape') setEditing(false)
            }}
            className="w-full border-2 border-[#EBC14E] rounded-xl px-4 py-2.5 text-sm font-medium outline-none bg-[#FFFDF5] text-[#5C4033] transition-all shadow-sm cursor-pointer"
            style={{ colorScheme: 'light' }}
          />
        </div>
      ) : (
        <div
          onClick={startEdit}
          className="group flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl border border-transparent text-sm font-medium text-[#3b2e2e] border-b border-gray-100 pb-2 transition-all cursor-pointer hover:border-[#EBC14E]/60 hover:bg-[#FFFDF5]"
        >
          <span>
            {value
              ? formatDisplay(value)
              : <span className="text-gray-400 italic">Click to select date</span>
            }
          </span>
          <CalendarDays size={14} className="text-gray-300 group-hover:text-[#DD8105] flex-shrink-0 transition-colors" />
        </div>
      )}
    </div>
  )
}

/* ── Address types ── */
interface Address {
  id: string
  tag: 'Home' | 'Office' | 'Other'
  name: string
  phone: string
  line1: string
  line2: string
  city: string
  state: string
  pincode: string
  isDefault: boolean
}

const ADDR_KEY = 'userAddresses'

function loadAddresses(): Address[] {
  try {
    const raw = localStorage.getItem(ADDR_KEY)
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

function saveAddresses(list: Address[]) {
  localStorage.setItem(ADDR_KEY, JSON.stringify(list))
}

/* ── Address Modal ── */
const EMPTY_FORM: Omit<Address, 'id' | 'isDefault'> = {
  tag: 'Home', name: '', phone: '', line1: '', line2: '', city: '', state: '', pincode: ''
}

interface AddrModalProps {
  initial?: Address | null
  onClose: () => void
  onSave: (data: Omit<Address, 'id' | 'isDefault'>) => void
}

function AddrModal({ initial, onClose, onSave }: AddrModalProps) {
  const [form, setForm] = useState<Omit<Address, 'id' | 'isDefault'>>(
    initial
      ? { tag: initial.tag, name: initial.name, phone: initial.phone, line1: initial.line1, line2: initial.line2, city: initial.city, state: initial.state, pincode: initial.pincode }
      : EMPTY_FORM
  )

  const set = (k: keyof typeof form, v: string) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim() || !form.line1.trim() || !form.city.trim() || !form.state.trim() || !form.pincode.trim()) {
      toast.error('Please fill all required fields')
      return
    }
    onSave(form)
  }

  const TAG_OPTIONS: Array<{ val: Address['tag']; icon: React.ReactNode }> = [
    { val: 'Home', icon: <Home size={14}/> },
    { val: 'Office', icon: <Briefcase size={14}/> },
    { val: 'Other', icon: <MapPin size={14}/> },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(4px)' }}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h3 className="text-xl font-bold text-black" style={{ fontFamily: 'Georgia,serif' }}>
            {initial ? 'Edit Address' : 'Add New Address'}
          </h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
            <X size={16} className="text-gray-600"/>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Address Type</label>
            <div className="flex gap-3">
              {TAG_OPTIONS.map(t => (
                <button
                  key={t.val}
                  type="button"
                  onClick={() => set('tag', t.val)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${form.tag === t.val ? 'border-[#EBC14E] bg-[#FFFDF5] text-[#DD8105]' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}
                >
                  {t.icon} {t.val}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Full Name *</label>
              <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="Recipient name"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#EBC14E] focus:ring-2 focus:ring-[#EBC14E]/20 transition-all" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Phone *</label>
              <input value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+91 XXXXX XXXXX" type="tel"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#EBC14E] focus:ring-2 focus:ring-[#EBC14E]/20 transition-all" />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Address Line 1 *</label>
            <input value={form.line1} onChange={e => set('line1', e.target.value)} placeholder="Flat / House No., Building, Street"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#EBC14E] focus:ring-2 focus:ring-[#EBC14E]/20 transition-all" />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">
              Address Line 2 <span className="text-gray-300 normal-case">(optional)</span>
            </label>
            <input value={form.line2} onChange={e => set('line2', e.target.value)} placeholder="Area, Colony, Landmark"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#EBC14E] focus:ring-2 focus:ring-[#EBC14E]/20 transition-all" />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">City *</label>
              <input value={form.city} onChange={e => set('city', e.target.value)} placeholder="City"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#EBC14E] focus:ring-2 focus:ring-[#EBC14E]/20 transition-all" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">State *</label>
              <input value={form.state} onChange={e => set('state', e.target.value)} placeholder="State"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#EBC14E] focus:ring-2 focus:ring-[#EBC14E]/20 transition-all" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">PIN Code *</label>
              <input value={form.pincode} onChange={e => set('pincode', e.target.value)} placeholder="600001" maxLength={6}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#EBC14E] focus:ring-2 focus:ring-[#EBC14E]/20 transition-all" />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-all">
              Cancel
            </button>
            <button type="submit"
              className="flex-1 py-3 rounded-xl text-sm font-bold text-white transition-all"
              style={{ background: 'linear-gradient(135deg,#EBC14E,#DD8105)' }}>
              {initial ? 'Save Changes' : 'Add Address'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

/* ── Main Page ── */
export default function ProfilePage() {
  const [tab, setTab] = useState('profile')
  const { userName, userEmail, setUserName, logout } = useCart()
  const [userPhone, setUserPhone] = useState('')
  const [userDob, setUserDob] = useState('')

  const [addresses, setAddresses] = useState<Address[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const [editingAddr, setEditingAddr] = useState<Address | null>(null)

  useEffect(() => {
    setUserPhone(localStorage.getItem('userPhone') || '')
    setUserDob(localStorage.getItem('userDob') || '')
    setAddresses(loadAddresses())
  }, [])

  const saveField = (key: string, value: string, setter: (v: string) => void) => {
    localStorage.setItem(key, value)
    setter(value)
    toast.success('Saved!', { duration: 1500 })
  }

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
    setTimeout(() => { window.location.href = '/' }, 800)
  }

  const openAddModal = () => { setEditingAddr(null); setModalOpen(true) }
  const openEditModal = (a: Address) => { setEditingAddr(a); setModalOpen(true) }
  const closeModal = () => { setModalOpen(false); setEditingAddr(null) }

  const handleSaveAddress = (data: Omit<Address, 'id' | 'isDefault'>) => {
    let updated: Address[]
    if (editingAddr) {
      updated = addresses.map(a => a.id === editingAddr.id ? { ...a, ...data } : a)
      toast.success('Address updated!')
    } else {
      const newAddr: Address = {
        id: Date.now().toString(),
        ...data,
        isDefault: addresses.length === 0,
      }
      updated = [...addresses, newAddr]
      toast.success('Address added!')
    }
    setAddresses(updated)
    saveAddresses(updated)
    closeModal()
  }

  const handleDelete = (id: string) => {
    const remaining = addresses.filter(a => a.id !== id)
    if (remaining.length > 0 && addresses.find(a => a.id === id)?.isDefault) {
      remaining[0].isDefault = true
    }
    setAddresses(remaining)
    saveAddresses(remaining)
    toast.success('Address removed')
  }

  const handleSetDefault = (id: string) => {
    const updated = addresses.map(a => ({ ...a, isDefault: a.id === id }))
    setAddresses(updated)
    saveAddresses(updated)
    toast.success('Default address updated!')
  }

  const TAG_ICON: Record<string, React.ReactNode> = {
    Home: <Home size={13}/>,
    Office: <Briefcase size={13}/>,
    Other: <MapPin size={13}/>,
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {modalOpen && (
        <AddrModal
          initial={editingAddr}
          onClose={closeModal}
          onSave={handleSaveAddress}
        />
      )}

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-4 gap-8">

          {/* ── Sidebar ── */}
          <div className="lg:col-span-1 space-y-4">
            <div className="card p-6 text-center">
              <div className="relative inline-block mb-4">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold text-white mx-auto"
                  style={{ background: 'linear-gradient(135deg,#EBC14E,#DD8105)' }}
                >
                  {userName ? userName[0].toUpperCase() : 'U'}
                </div>
              </div>
              <h3 className="font-bold text-black text-lg">{userName}</h3>
              <p className="text-sm text-gray-500 truncate">{userEmail || 'No email'}</p>
              <div className="mt-3 inline-flex items-center gap-1 bg-[#EBC14E]/20 text-[#DD8105] px-3 py-1 rounded-full text-xs font-bold">
                🌟 Royal Member
              </div>
            </div>

            <div className="card p-4 grid grid-cols-3 gap-3 text-center">
              {[{ v: '12', l: 'Orders' }, { v: '3', l: 'Reviews' }, { v: '450', l: 'Points' }].map(s => (
                <div key={s.l}>
                  <div className="text-xl font-bold text-black">{s.v}</div>
                  <div className="text-xs text-gray-400">{s.l}</div>
                </div>
              ))}
            </div>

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
                      setUserName(v || 'User')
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
                  <DatePickerField
                    label="Date of Birth"
                    value={userDob}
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
                  <div>
                    <h2 className="text-2xl font-bold text-black" style={{ fontFamily: 'Georgia,serif' }}>Saved Addresses</h2>
                    <p className="text-sm text-gray-400 mt-0.5">{addresses.length} address{addresses.length !== 1 ? 'es' : ''} saved</p>
                  </div>
                  <button
                    onClick={openAddModal}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white shadow-md hover:shadow-lg transition-all active:scale-95"
                    style={{ background: 'linear-gradient(135deg,#EBC14E,#DD8105)' }}
                  >
                    <Plus size={16}/> Add New
                  </button>
                </div>

                {addresses.length === 0 ? (
                  <div className="card p-12 text-center">
                    <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: '#FEF9EC' }}>
                      <MapPin size={28} className="text-[#EBC14E]"/>
                    </div>
                    <h3 className="font-bold text-black text-lg mb-1">No addresses yet</h3>
                    <p className="text-sm text-gray-400 mb-5">Add a delivery address to make checkout faster</p>
                    <button
                      onClick={openAddModal}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white"
                      style={{ background: 'linear-gradient(135deg,#EBC14E,#DD8105)' }}
                    >
                      <Plus size={16}/> Add Your First Address
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {addresses.map(a => (
                      <div
                        key={a.id}
                        className={`card p-5 transition-all ${a.isDefault ? 'border-2 border-[#EBC14E]' : 'hover:border hover:border-[#EBC14E]/40'}`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full"
                              style={{ background: '#FEF9EC', color: '#DD8105' }}>
                              {TAG_ICON[a.tag]} {a.tag}
                            </span>
                            {a.isDefault && (
                              <span className="inline-flex items-center gap-1 text-xs text-green-700 font-semibold bg-green-50 px-2.5 py-1 rounded-full border border-green-200">
                                <Check size={11}/> Default
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1 flex-shrink-0">
                            {!a.isDefault && (
                              <button
                                onClick={() => handleSetDefault(a.id)}
                                title="Set as default"
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-500 hover:text-[#DD8105] hover:bg-[#FEF9EC] transition-all"
                              >
                                <Star size={12}/> Set Default
                              </button>
                            )}
                            <button
                              onClick={() => openEditModal(a)}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#DD8105] hover:bg-[#FEF9EC] transition-all"
                            >
                              <Edit3 size={12}/> Edit
                            </button>
                            <button
                              onClick={() => handleDelete(a.id)}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-400 hover:bg-red-50 transition-all"
                            >
                              <Trash2 size={12}/> Delete
                            </button>
                          </div>
                        </div>

                        <div className="mt-3">
                          <p className="font-bold text-black">{a.name}</p>
                          <p className="text-sm text-gray-600 mt-0.5">
                            {a.line1}{a.line2 ? `, ${a.line2}` : ''}
                          </p>
                          <p className="text-sm text-gray-600">
                            {a.city}, {a.state} – {a.pincode}
                          </p>
                          <p className="text-sm text-gray-400 mt-1">{a.phone}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  )
}
