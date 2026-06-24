'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { toast } from 'sonner'

export interface CartItem {
  id: string | number
  _id?: string | number
  name: string
  price: number
  originalPrice?: number
  weight: string
  image: string
  qty: number
}

interface CartContextType {
  cart: CartItem[]
  addToCart: (item: Omit<CartItem, 'qty'>, qty?: number) => void
  updateQty: (id: string | number, delta: number) => void
  removeFromCart: (id: string | number) => void
  clearCart: () => void
  cartCount: number
  subtotal: number
  isCartOpen: boolean
  setIsCartOpen: (open: boolean) => void
  isLoginOpen: boolean
  setIsLoginOpen: (open: boolean) => void
  toggleCart: () => void
  // User profile & auth
  isLoggedIn: boolean
  userName: string
  userEmail: string
  setUserName: (name: string) => void
  login: (email: string, name?: string) => void
  logout: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserNameState] = useState('User')
  const [userEmail, setUserEmail] = useState('')

  // Load user profile & auth from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem('token')
    const email = localStorage.getItem('userEmail') || ''
    const name = localStorage.getItem('userName') || 'User'
    setIsLoggedIn(!!token)
    setUserEmail(email)
    setUserNameState(name)
  }, [])

  // Public setter that also persists to localStorage
  const setUserName = (name: string) => {
    const safe = name.trim() || 'User'
    localStorage.setItem('userName', safe)
    setUserNameState(safe)
  }

  // Called after successful OTP login
  const login = (email: string, name?: string) => {
    const safeName = (name || email.split('@')[0] || 'User').trim()
    localStorage.setItem('userEmail', email)
    localStorage.setItem('userName', safeName)
    setUserEmail(email)
    setUserNameState(safeName)
    setIsLoggedIn(true)
  }

  // Called on logout
  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userName')
    localStorage.removeItem('userPhone')
    localStorage.removeItem('userDob')
    setIsLoggedIn(false)
    setUserEmail('')
    setUserNameState('User')
  }

  const checkAuth = () => {
    if (!isLoggedIn) {
      toast.error('Please login to continue shopping')
      setIsLoginOpen(true)
      return false
    }
    return true
  }
  
  // Load from local storage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('cart')
      if (saved) {
        setCart(JSON.parse(saved))
      } else {
        // Fallback for initial state if nothing in local storage yet
        setCart([
          { id: 1, name: 'Raw Forest Honey', price: 449, originalPrice: 599, weight: '500g', qty: 2, image: '/products/prod_1.png' }
        ])
      }
    } catch (e) {}
  }, [])
  
  // Save to local storage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (item: Omit<CartItem, 'qty'>, qty: number = 1) => {
    if (!checkAuth()) return
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id)
      if (existing) {
        toast.success(`Increased ${item.name} quantity in cart`)
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + qty } : i)
      }
      toast.success(`${item.name} added to cart`)
      setIsCartOpen(true) // Open sidebar when item is added
      return [...prev, { ...item, qty }]
    })
  }

  const toggleCart = () => setIsCartOpen(!isCartOpen)

  const updateQty = (id: string | number, delta: number) => {
    if (!checkAuth()) return
    setCart(prev => {
      const existing = prev.find(i => i.id === id)
      if (existing) {
        if (delta > 0) toast.success(`Increased ${existing.name} quantity`)
        if (delta < 0 && existing.qty > 1) toast.info(`Decreased ${existing.name} quantity`)
      }
      return prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
    })
  }

  const removeFromCart = (id: string | number) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === id)
      if (existing) {
        toast.info(`Removed ${existing.name} from cart`)
      }
      return prev.filter(i => i.id !== id)
    })
  }

  const clearCart = () => {
    if (cart.length > 0) {
      toast.info('Cart has been cleared')
    }
    setCart([])
  }

  const cartCount = cart.reduce((total, item) => total + item.qty, 0)
  const subtotal = cart.reduce((total, item) => total + item.price * item.qty, 0)

  return (
    <CartContext.Provider value={{ 
      cart, 
      addToCart, 
      updateQty, 
      removeFromCart, 
      clearCart, 
      cartCount, 
      subtotal,
      isCartOpen,
      setIsCartOpen,
      isLoginOpen,
      setIsLoginOpen,
      toggleCart,
      isLoggedIn,
      userName,
      userEmail,
      setUserName,
      login,
      logout,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
