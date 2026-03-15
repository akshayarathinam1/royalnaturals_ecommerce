'use client'
import Link from 'next/link'
import { ShoppingCart, Heart, User, Menu, X, Search } from 'lucide-react'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { useCart } from '@/lib/CartContext'
import LoginModal from './LoginModal'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const pathname = usePathname()
  const { cartCount } = useCart()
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
          <div className="text-xs font-semibold">
            Need help? <span className="text-[#b26500] font-bold">Call Us +(406) 555-0120</span>
          </div>
          
          <div className="flex items-center gap-4">
            <Link href="/cart" className="flex items-center gap-1.5 hover:text-[#b26500] transition-colors relative">
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 text-[9px] font-bold flex items-center justify-center rounded-full text-white bg-red-500 shadow-sm">{cartCount}</span>
              )}
            </Link>
            
            <button onClick={() => setIsLoginOpen(true)} className="flex items-center gap-1.5 hover:text-[#b26500] transition-colors font-semibold text-sm">
              <User size={18} />
              Login
            </button>
          </div>
        </div>
        
        {/* Mobile Toggle */}
        <div className="flex lg:hidden items-center gap-4">
          <Link href="/cart" className="relative text-[#5A4D45]">
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-4 h-4 text-[9px] font-bold flex items-center justify-center rounded-full text-white bg-red-500 shadow-sm">{cartCount}</span>
            )}
          </Link>
          <button className="p-2 text-[#5A4D45]" onClick={() => setOpen(!open)}>
            {open ? <X size={24}/> : <Menu size={24}/>}
          </button>
        </div>
      </div>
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
        </div>
      )}
      
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </nav>
  )
}
