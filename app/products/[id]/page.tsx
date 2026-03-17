'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Star, ShoppingCart, Heart, Minus, Plus, Shield, Truck, Award, ChevronRight, Check, Loader2 } from 'lucide-react'
import { getProductById, getProducts } from '@/lib/api'
import { useCart } from '@/lib/CartContext'
import { useRouter } from 'next/navigation'
import ProductCard from '@/components/ui/ProductCard'

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<any>(null)
  const [related, setRelated] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState('description')
  const [wishlisted, setWishlisted] = useState(false)
  const [mainImage, setMainImage] = useState('')
  const { addToCart } = useCart()
  const router = useRouter()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true)
        const data = await getProductById(params.id)
        setProduct(data)
        setMainImage(data.image)
        
        // Fetch related products (using all products as fallback)
        const allProducts = await getProducts()
        setRelated(allProducts.filter((p: any) => (p._id || p.id) !== data._id).slice(0, 4))
      } catch (err: any) {
        console.error(err)
        setError('Failed to load product details')
      } finally {
        setLoading(false)
      }
    }

    if (params.id) {
      fetchProduct()
    }
  }, [params.id])

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, qty)
    }
  }

  const handleBuyNow = () => {
    if (product) {
      addToCart(product, qty)
      router.push('/checkout')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fdfbf3] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin text-[#dd9e1e] mx-auto mb-4" size={48} />
          <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">Brewing your experience...</p>
        </div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#fdfbf3] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-6">🍯</div>
          <h1 className="text-3xl font-black text-[#5C4033] mb-4">Something went wrong</h1>
          <p className="text-gray-600 mb-8">{error || 'Product not found'}</p>
          <Link 
            href="/products" 
            className="inline-block bg-[#f4b301] text-[#5C4033] font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all uppercase tracking-widest text-sm"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    )
  }

  const thumbnails = [
    product.image,
    '/products/prod_1.png',
    '/products/prod_2.png',
    '/products/prod_3.png'
  ]

  return (
    <div className="min-h-screen bg-[#fdfbf3]">
      {/* Breadcrumb */}
      <div className="border-b border-gray-200/50 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-4 flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-gray-500">
          <Link href="/" className="hover:text-[#dd9e1e] transition-colors">Home</Link>
          <ChevronRight size={14} className="text-gray-300"/>
          <Link href="/products" className="hover:text-[#dd9e1e] transition-colors">Products</Link>
          <ChevronRight size={14} className="text-gray-300"/>
          <span className="text-[#5C4033]">{product.name}</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* Left: Images */}
          <div className="sticky top-32">
            <div className="relative rounded-[2rem] overflow-hidden bg-white aspect-square flex items-center justify-center p-8 border border-gray-100 shadow-sm group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#fefaf0] to-[#f4b301]/10 opacity-50" />
              {product.tag && (
                <span className="absolute top-6 left-6 z-10 bg-[#5C4033] text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">
                  {product.tag}
                </span>
              )}
              <button onClick={()=>setWishlisted(!wishlisted)} className="absolute top-6 right-6 z-10 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform text-[#dd9e1e]">
                <Heart size={20} strokeWidth={2.5} className={wishlisted ? 'fill-[#dd9e1e]' : ''}/>
              </button>
              
              <img 
                src={mainImage} 
                alt={product.name}
                className="w-full h-full object-contain mix-blend-multiply relative z-0 transform group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            {/* Thumbnails */}
            <div className="flex gap-4 mt-6 overflow-x-auto pb-2">
              {thumbnails.map((img, i) => (
                <button 
                  key={i} 
                  onClick={() => setMainImage(img)}
                  className={`w-24 h-24 flex-shrink-0 rounded-2xl flex items-center justify-center p-2 border-2 transition-all bg-white relative overflow-hidden ${mainImage === img ? 'border-[#dd9e1e] ring-2 ring-[#dd9e1e]/20' : 'border-gray-100 hover:border-[#dd9e1e]/50'}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#fefaf0] to-[#f4b301]/10 opacity-50" />
                  <img src={img} alt="Thumbnail" className="w-full h-full object-contain mix-blend-multiply relative z-10" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div className="flex flex-col">
            <p className="text-[#dd9e1e] font-bold text-sm uppercase tracking-widest mb-3">{product.category}</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#5C4033] mb-6 leading-tight" style={{fontFamily:'Playfair Display, serif'}}>{product.name}</h1>

            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_,i)=>(
                  <Star key={i} size={18} className={i < Math.floor(product.rating || 5) ? 'fill-[#f4b301] text-[#f4b301]':'fill-gray-100 text-gray-200'}/>
                ))}
              </div>
              <span className="text-[#5C4033] font-bold">{product.rating || 5}</span>
              <span className="text-gray-400 font-medium">({product.reviews || 0} reviews)</span>
            </div>

            <div className="flex items-end gap-4 mb-8">
              <span className="text-5xl font-black text-[#5C4033]">₹{product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-2xl text-gray-400 line-through mb-1">₹{product.originalPrice}</span>
                  <span className="bg-[#fefaf0] border border-[#dd9e1e]/30 text-[#b26500] text-sm font-bold px-3 py-1.5 rounded-full mb-2 uppercase tracking-wide">
                    {Math.round((1-product.price/product.originalPrice)*100)}% OFF
                  </span>
                </>
              )}
            </div>

            <p className="text-gray-600 text-lg leading-relaxed mb-10 border-l-4 border-[#dd9e1e] pl-4">
              {product.description || "Indulge in the pure, unadulterated sweetness of our raw honey, ethically sourced from the heart of nature."}
            </p>

            {/* Weight selector */}
            <div className="mb-10">
              <div className="flex items-center justify-between mb-4">
                <p className="font-bold text-sm text-[#5C4033] uppercase tracking-widest">Select Weight</p>
                <p className="text-sm font-medium text-[#dd9e1e] hover:underline cursor-pointer">Size Guide</p>
              </div>
              <div className="flex flex-wrap gap-3">
                {['250g','500g','1kg'].map(w=>(
                  <button key={w} className={`px-8 py-3.5 rounded-xl border-2 text-sm font-bold tracking-widest uppercase transition-all ${
                    w === product.weight 
                      ? 'border-[#5C4033] bg-[#5C4033] text-white shadow-md' 
                      : 'border-gray-200 text-gray-600 bg-white hover:border-[#5C4033]'
                  }`}>{w}</button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-10">
              <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden h-14 w-full sm:w-32 flex-shrink-0 bg-white">
                <button onClick={()=>setQty(Math.max(1,qty-1))} className="flex-1 h-full flex items-center justify-center hover:bg-gray-50 text-gray-500 transition-colors">
                  <Minus size={18}/>
                </button>
                <span className="flex-1 text-center font-bold text-lg text-[#5C4033]">{qty}</span>
                <button onClick={()=>setQty(qty+1)} className="flex-1 h-full flex items-center justify-center hover:bg-gray-50 text-gray-500 transition-colors">
                  <Plus size={18}/>
                </button>
              </div>
              
              <button 
                onClick={handleAddToCart} 
                className="w-full h-14 bg-white border-2 border-[#f4b301] hover:bg-[#fefaf0] text-[#5C4033] font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm uppercase tracking-widest text-sm"
              >
                <ShoppingCart size={18}/> Add to Cart
              </button>
              
              <button 
                onClick={handleBuyNow} 
                className="w-full h-14 bg-[#f4b301] hover:bg-[#dd9e1e] text-[#5C4033] font-bold rounded-xl transition-all flex items-center justify-center shadow-sm uppercase tracking-widest text-sm"
              >
                Buy it Now
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
              {[
                {icon:<Shield size={24} className="text-[#dd9e1e]"/>, label:'100% Authentic'},
                {icon:<Truck size={24} className="text-[#dd9e1e]"/>, label:'Free Delivery'},
                {icon:<Award size={24} className="text-[#dd9e1e]"/>, label:'Lab Tested'},
              ].map(b=>(
                <div key={b.label} className="flex flex-col items-center justify-center text-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-[#fefaf0] flex items-center justify-center">
                    {b.icon}
                  </div>
                  <span className="text-xs font-bold text-[#5C4033] uppercase tracking-wider">{b.label}</span>
                </div>
              ))}
            </div>
            
          </div>
        </div>

        {/* Info Tabs */}
        <div className="mt-24 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex border-b border-gray-100 overflow-x-auto">
            {['description','nutrition','reviews'].map(t=>(
              <button key={t} onClick={()=>setTab(t)}
                className={`flex-1 min-w-[150px] py-6 text-sm md:text-base font-bold uppercase tracking-widest transition-all ${tab===t ? 'border-b-4 border-[#dd9e1e] text-[#5C4033] bg-[#fefaf0]/50' : 'text-gray-400 hover:text-gray-700 hover:bg-gray-50'}`}>
                {t}
              </button>
            ))}
          </div>
          <div className="p-8 md:p-14">
            {tab === 'description' && (
              <div className="max-w-3xl animate-fade-in">
                <h3 className="text-2xl font-bold text-[#5C4033] mb-6 font-serif">Naturally Perfect</h3>
                <p className="text-gray-600 leading-relaxed mb-8 text-lg">{product.description || "Expertly crafted for those who appreciate the finer things in life."}</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {['Unprocessed & unheated','Rich in antioxidants','No artificial sweeteners','Ethically harvested'].map(item=>(
                    <div key={item} className="flex items-center gap-3 bg-[#fefaf0] p-4 rounded-xl">
                      <Check size={18} className="text-[#dd9e1e] flex-shrink-0"/>
                      <span className="font-bold text-[#5C4033] text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {tab === 'nutrition' && (
              <div className="max-w-2xl animate-fade-in">
                <h3 className="text-2xl font-bold text-[#5C4033] mb-8 font-serif">Nutrition Facts (per 100g)</h3>
                <div className="bg-white border text-center border-gray-200 rounded-2xl overflow-hidden">
                  <div className="grid grid-cols-2 bg-gray-50 border-b border-gray-200 font-bold text-[#5C4033] uppercase tracking-wider text-xs p-4">
                    <div className="text-left">Nutrient</div>
                    <div className="text-right">Amount</div>
                  </div>
                  {[['Calories','304 kcal'],['Carbohydrates','82g'],['Natural Sugars','80g'],['Protein','0.3g'],['Fat','0g'],['Moisture','Max 20%']].map(([k,v], i)=>(
                    <div key={k} className={`grid grid-cols-2 p-4 ${i % 2 === 0 ? 'bg-white' : 'bg-[#fdfbf3]'}`}>
                      <div className="text-left text-gray-600 font-medium">{k}</div>
                      <div className="text-right font-bold text-[#5C4033]">{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {tab === 'reviews' && (
              <div className="animate-fade-in">
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-2xl font-bold text-[#5C4033] font-serif">Customer Reviews</h3>
                  <button className="text-sm font-bold uppercase tracking-widest text-[#dd9e1e] hover:text-[#b26500]">Write a Review</button>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    {name:'Priya S.',rating:5,text:'Absolutely pure and delicious. I can tell it\'s genuine raw honey from the aroma.',date:'2 days ago'},
                    {name:'Arjun M.',rating:5,text:'Great quality. The Himalayan variety has an amazing floral aroma. Will buy again!',date:'1 week ago'},
                    {name:'Deepa R.',rating:4,text:'Very good product. Packaging could be slightly better but the honey quality is top notch.',date:'2 weeks ago'},
                    {name:'Rohan K.',rating:5,text:'Started using this instead of sugar for my morning tea. Fantastic energy boost!',date:'1 month ago'},
                  ].map((r, i)=>(
                    <div key={i} className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-[#f4b301] text-[#5C4033] flex items-center justify-center font-bold text-lg shadow-sm">{r.name[0]}</div>
                          <div>
                            <span className="font-bold text-[#5C4033] block">{r.name}</span>
                            <span className="text-xs font-semibold text-gray-400">{r.date}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-full shadow-sm">
                          {[...Array(5)].map((_,idx)=><Star key={idx} size={12} className={idx < r.rating ? 'fill-[#dd9e1e] text-[#dd9e1e]':'fill-gray-100 text-gray-200'}/>)}
                        </div>
                      </div>
                      <p className="text-gray-600 leading-relaxed italic">"{r.text}"</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <p className="text-[#dd9e1e] font-bold text-sm uppercase tracking-widest mb-2">Explore More</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#5C4033]" style={{fontFamily:'Playfair Display, serif'}}>You Might Also Like</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {related.map(p=>(
              <div key={p._id || p.id} className="h-full bg-white rounded-3xl p-2 border border-gray-100 hover:border-[#dd9e1e]/30 transition-colors shadow-sm hover:shadow-lg">
                <ProductCard p={p} />
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </div>
  )
}
