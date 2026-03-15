'use client'
import Link from 'next/link'
import { Heart, ShoppingBag, Star } from 'lucide-react'
import { useCart } from '@/lib/CartContext'

interface Product {
  id: string | number
  name: string
  category: string
  price: number
  originalPrice?: number
  image: string
  tag?: string
  weight: string
  rating: number
  reviews: number
}

export default function ProductCard({ p }: { p: Product }) {
  const { addToCart } = useCart()
  
  return (
    <div className="group flex flex-col items-center flex-1 h-full bg-transparent relative pb-2 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100">
      
      {/* Container holding image & heart */}
      <div className="w-full relative aspect-[4/5] flex flex-col items-center justify-center p-4 bg-transparent rounded-3xl overflow-hidden mb-6 transition-transform duration-300">
        {/* Heart Icon from the UI Ref */}
        <button className="absolute top-4 left-5 text-[#b26500] hover:text-[#dd9e1e] hover:scale-110 transition-transform z-20">
          <Heart size={20} strokeWidth={2.5} className="fill-transparent hover:fill-current"/>
        </button>

        {/* Product Image */}
        <Link href={`/products/${p.id}`} className="relative block transform group-hover:scale-105 transition-transform duration-500 drop-shadow-xl z-10 w-full h-full flex items-center justify-center">
          <img src={p.image} alt={p.name} className="w-full h-full object-contain mix-blend-multiply" />
        </Link>
      </div>

      <Link href={`/products/${p.id}`} className="group-hover:text-[#f4b301] transition-colors mt-auto px-4">
        <h3 className="font-semibold text-[#5C4033] text-[17px] text-center leading-snug tracking-wide">
          {p.name}
        </h3>
      </Link>
      
      <div className="flex items-center gap-2 mt-2 mb-2 font-black text-lg tracking-wide px-4">
        <span className="text-[#5C4033]">{(p.price * 6.29).toFixed(2)} €</span>
        <span className="text-[#d86326] text-sm line-through opacity-80">{(p.price * 7.29).toFixed(2)} €</span>
      </div>

      <div className="flex items-center gap-1 mb-6 px-4">
         {[...Array(5)].map((_, i) => (
            <Star key={i} size={15} className="fill-[#f4b301] text-[#f4b301]" />
         ))}
      </div>
      
      <div className="w-full px-4 mb-2">
        <button 
          onClick={(e) => {
            e.preventDefault()
            addToCart(p, 1)
          }}
          className="w-full flex items-center justify-center gap-2 bg-[#dc7607] hover:bg-[#b86104] text-white py-3 rounded-lg font-bold text-sm tracking-wide transition-colors"
        >
          <ShoppingBag size={16} strokeWidth={2.5}/>
          Add to Cart
        </button>
      </div>
    </div>
  )
}
