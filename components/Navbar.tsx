'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ShoppingCart, User, Menu, X, Search, LogOut } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useCart } from '@/lib/CartContext'
import LoginModal from './LoginModal'
import { toast } from 'sonner'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const searchInputRef = useRef<HTMLInputElement>(null)
  const pathname = usePathname()
  const { cartCount, setIsCartOpen, isLoginOpen, setIsLoginOpen, userName, userEmail } = useCart()
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')
    setIsLoggedIn(!!token)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userName')
    setIsLoggedIn(false)
    toast.success('Logged out successfully')
    setTimeout(() => {
      window.location.reload()
    }, 1000)
  }

  const openSearch = () => {
    setSearchOpen(true)
    setTimeout(() => searchInputRef.current?.focus(), 50)
  }

  const closeSearch = () => {
    setSearchOpen(false)
    setSearchQuery('')
  }

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
      closeSearch()
    } else if (e.key === 'Escape') {
      closeSearch()
    }
  }

  return (
    <nav className="sticky top-0 w-full z-50 bg-[#fdfbf3] shadow-sm border-b border-[#dd9e1e]/10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between h-[88px]">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center group">
          <span className="text-3xl font-black text-[#5C4033] tracking-tighter" style={{fontFamily:'Playfair Display, serif'}}>
            R<span className="relative inline-block w-4 h-4 mx-0.5"><span className="absolute -top-3 -left-1 text-2xl group-hover:scale-110 transition-transform duration-300 transform -rotate-12">🐝</span></span>yal<span className="text-[#b26500]">.</span>
          </span>
        </Link>
        <div className="hidden lg:flex items-center justify-center flex-1 ml-10">
          <div className="flex items-center gap-8">
            {[
              { label: 'Home', path: '/' },
              { label: 'About Us', path: '/about' },
              { label: 'Shop', path: '/products' },
              { label: 'Blog', path: '/blog' },
              { label: 'Contact Us', path: '/contact' }
            ].map((link, index) => {
              const isActive = pathname === link.path
              return (
                <Link 
                  key={link.label} 
                  href={link.path} 
                  className={`text-[13px] uppercase font-bold tracking-widest transition-all duration-300 relative after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:h-[2px] after:bg-[#f4b301] after:transition-all after:duration-300 ${isActive ? 'text-[#f4b301] after:w-full' : 'text-[#5A4D45] hover:text-[#f4b301] after:w-0 hover:after:w-full'}`}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>
        </div>
        {/* Right Side Actions */}
        <div className="hidden lg:flex items-center gap-6 text-[#5A4D45]">
          {/* Expandable Search */}
          <div className="flex items-center">
            <div
              className={`flex items-center overflow-hidden transition-all duration-300 ease-in-out rounded-full border ${
                searchOpen
                  ? 'w-48 border-[#f4b301] bg-white shadow-md px-3'
                  : 'w-0 border-transparent'
              }`}
            >
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search products…"
                className="flex-1 bg-transparent text-sm text-[#5A4D45] placeholder-[#b49e8a] outline-none py-1.5 min-w-0"
              />
              {searchOpen && (
                <button onClick={closeSearch} className="ml-1 text-[#b49e8a] hover:text-[#b26500] transition-colors flex-shrink-0">
                  <X size={14} />
                </button>
              )}
            </div>
            <button
              onClick={searchOpen ? closeSearch : openSearch}
              className="p-2 rounded-full hover:bg-[#fef4d8] transition-all text-[#5A4D45] hover:text-[#b26500] flex-shrink-0"
              aria-label="Search"
            >
              <Search size={18} />
            </button>
          </div>

          <div className="text-xs font-semibold">
            Need help? <span className="text-[#b26500] font-bold">Call Us +(406) 555-0120</span>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => {
                if (!isLoggedIn) {
                  setIsLoginOpen(true)
                  return
                }
                setIsCartOpen(true)
              }}
              className="flex items-center gap-1.5 hover:text-[#b26500] transition-colors relative"
            >
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 text-[9px] font-bold flex items-center justify-center rounded-full text-white bg-red-500 shadow-sm">{cartCount}</span>
              )}
            </button>
            
            {isLoggedIn ? (
              <div className="relative">
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  onBlur={() => setTimeout(() => setIsProfileOpen(false), 200)}
                  className="flex items-center gap-2 p-2 rounded-full hover:bg-[#fef4d8] transition-all text-[#5A4D45]"
                >
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{background:'linear-gradient(135deg,#EBC14E,#DD8105)'}}>
                    {(userName || 'U')[0].toUpperCase()}
                  </div>
                </button>
                
                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    {/* User info header */}
                    <div className="px-4 py-3 border-b border-gray-100 mb-1">
                      <p className="text-sm font-bold text-[#5C4033]">{userName || 'User'}</p>
                      {userEmail && <p className="text-xs text-gray-400 truncate mt-0.5">{userEmail}</p>}
                    </div>
                    <Link 
                      href="/profile" 
                      className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-[#f4b301] hover:text-white transition-all mx-2 rounded-lg"
                      onMouseDown={(e) => e.preventDefault()}
                    >
                      <User size={16} />
                      My Profile
                    </Link>
                    <button 
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleLogout();
                      }}
                      className="w-[calc(100%-16px)] flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 transition-all mx-2 rounded-lg"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button 
                onClick={() => setIsLoginOpen(true)} 
                className="flex items-center gap-1.5 hover:text-[#b26500] transition-all font-bold text-sm bg-[#f4b301] text-white px-5 py-2 rounded-full shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:scale-95"
              >
                <User size={14} strokeWidth={3} />
                Login
              </button>
            )}
          </div>
        </div>
        
        {/* Mobile Toggle */}
        <div className="flex lg:hidden items-center gap-3">
          <button 
            onClick={() => {
              if (!isLoggedIn) {
                setIsLoginOpen(true)
                return
              }
              setIsCartOpen(true)
            }}
            className="relative p-2 text-[#5A4D45] hover:text-[#b26500] transition-colors"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-4 h-4 text-[9px] font-bold flex items-center justify-center rounded-full text-white bg-red-500 shadow-sm">{cartCount}</span>
            )}
          </button>
          <button
            className="p-2 text-[#5A4D45] hover:text-[#b26500] transition-colors"
            onClick={() => { setSearchOpen(s => !s); setOpen(false) }}
            aria-label="Search"
          >
            <Search size={20} />
          </button>
          <button className="p-2 text-[#5A4D45]" onClick={() => { setOpen(!open); setSearchOpen(false) }}>
            {open ? <X size={24}/> : <Menu size={24}/>}
          </button>
        </div>
      </div>
      {/* Mobile Search Bar */}
      {searchOpen && (
        <div className="lg:hidden px-4 py-3 border-t border-[#f4b301]/20 bg-[#fdfbf3] animate-fade-in">
          <div className="flex items-center gap-2 bg-white rounded-full border border-[#f4b301] shadow-sm px-4 py-2">
            <Search size={16} className="text-[#b26500] flex-shrink-0" />
            <input
              autoFocus
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search products…"
              className="flex-1 bg-transparent text-sm text-[#5A4D45] placeholder-[#b49e8a] outline-none"
            />
            <button onClick={closeSearch} className="text-[#b49e8a] hover:text-[#b26500] transition-colors">
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {open && (
        <div className="md:hidden py-4 border-t border-gray-100/50 flex flex-col px-4 gap-1 glassmorphism absolute w-full animate-fade-in shadow-lg">
          {[
              { label: 'Home', path: '/' },
              { label: 'About Us', path: '/about' },
              { label: 'Shop', path: '/products' },
              { label: 'Blog', path: '/blog' },
              { label: 'Contact Us', path: '/contact' }
            ].map(link => {
              const isActive = pathname === link.path
              return (
                <Link 
                  key={link.label} 
                  href={link.path} 
                  className={`py-3 px-4 rounded-xl font-medium transition-colors ${isActive ? 'bg-[#fef4d8] text-[#f4b301]' : 'text-gray-700 hover:bg-[#fef4d8]/50 hover:text-[#f4b301]'}`} 
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              )
            })}
            {isLoggedIn && (
              <>
                <Link 
                  href="/profile" 
                  className="py-3 px-4 rounded-xl font-medium text-gray-700 hover:bg-[#fef4d8]/50 hover:text-[#f4b301] transition-colors"
                  onClick={() => setOpen(false)}
                >
                  My Profile
                </Link>
                <button onClick={handleLogout} className="py-3 px-4 rounded-xl font-medium text-red-600 hover:bg-red-50 text-left transition-colors">
                  Logout
                </button>
              </>
            )}
        </div>
      )}
      
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </nav>
  )
}
