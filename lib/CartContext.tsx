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
  // User profile
  userName: string
  userEmail: string
  setUserName: (name: string) => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserNameState] = useState('User')
  const [userEmail, setUserEmail] = useState('')

  // Load user profile from localStorage on mount
  useEffect(() => {
    setUserEmail(localStorage.getItem('userEmail') || '')
    setUserNameState(localStorage.getItem('userName') || 'User')
  }, [])

  // Public setter that also persists to localStorage
  const setUserName = (name: string) => {
    const safe = name.trim() || 'User'
    localStorage.setItem('userName', safe)
    setUserNameState(safe)
  }

  // Check login status
  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
    setIsLoggedIn(!!token)
  }, [])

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
      userName,
      userEmail,
      setUserName,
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
