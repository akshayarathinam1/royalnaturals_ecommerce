'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Star, SlidersHorizontal, Search, Loader2, ChevronDown, Check } from 'lucide-react'
import { getProducts } from '@/lib/api'
import { useCart } from '@/lib/CartContext'
import ProductCard from '@/components/ui/ProductCard'

const categories = ['All','Raw Honey','Wild Honey','Floral','Premium','Medicinal','Multifloral']
const sortOptions = ['Popular','Price: Low to High','Price: High to Low','Newest','Top Rated']

export default function ProductsPage() {
  const { addToCart } = useCart()
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCat, setSelectedCat] = useState('All')
  const [sort, setSort] = useState('Popular')
  const [search, setSearch] = useState('')
  const [isSortOpen, setIsSortOpen] = useState(false)
  const sortRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setIsSortOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])
  
  // Sidebar states
  const [selectedPrices, setSelectedPrices] = useState<string[]>([])
  const [selectedWeights, setSelectedWeights] = useState<string[]>([])
  const [selectedRatings, setSelectedRatings] = useState<number[]>([])

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts()
        setProducts(data)
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const toggleFilter = (list: any[], setList: any, value: any) => {
    if (list.includes(value)) {
      setList(list.filter(i => i !== value))
    } else {
      setList([...list, value])
    }
  }

  const resetFilters = () => {
    setSelectedPrices([])
    setSelectedWeights([])
    setSelectedRatings([])
    setSelectedCat('All')
    setSearch('')
  }

  let filtered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchesCat = selectedCat === 'All' || p.category?.name === selectedCat || p.category === selectedCat
    
    // Price filter logic
    let matchesPrice = true
    if (selectedPrices.length > 0) {
      matchesPrice = selectedPrices.some(range => {
        if (range === 'Under ₹300') return p.price < 300
        if (range === '₹300 - ₹600') return p.price >= 300 && p.price <= 600
        if (range === '₹600 - ₹1000') return p.price > 600 && p.price <= 1000
        if (range === 'Above ₹1000') return p.price > 1000
        return true
      })
    }

    // Weight filter logic
    const matchesWeight = selectedWeights.length === 0 || selectedWeights.includes(p.weight)

    // Rating filter logic
    const matchesRating = selectedRatings.length === 0 || selectedRatings.some(r => p.rating >= r)

    return matchesSearch && matchesCat && matchesPrice && matchesWeight && matchesRating
  })

  // Sorting
  filtered = [...filtered].sort((a, b) => {
    if (sort === 'Price: Low to High') return a.price - b.price
    if (sort === 'Price: High to Low') return b.price - a.price
    if (sort === 'Top Rated') return b.rating - a.rating
    if (sort === 'Popular') return (b.reviews || 0) - (a.reviews || 0)
    return 0
  })


  return (
    <div className="min-h-screen bg-gray-50">
      {/* HEADER */}
      <div className="bg-white border-b border-[#dd9e1e]/10 pt-16 pb-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-[#f4b301]/10 rounded-full blur-[80px]" />
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="text-[#dd9e1e] font-semibold text-sm uppercase tracking-widest mb-2">Our Collection</p>
              <h1 className="text-4xl md:text-5xl font-black text-[#5C4033] mb-2" style={{fontFamily:'Playfair Display, serif'}}>All Products</h1>
              <p className="text-gray-500 text-lg">{filtered.length} products found</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 gap-2 w-56 focus-within:border-[#dd9e1e] focus-within:ring-1 focus-within:ring-[#dd9e1e] transition-all">
                <Search size={16} className="text-gray-400"/>
                <input id="shop-search-input" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search..." className="bg-transparent outline-none text-sm w-full"/>
              </div>
              
              {/* Custom Sort Dropdown */}
              <div className="relative" ref={sortRef}>
                <button 
                  onClick={() => setIsSortOpen(!isSortOpen)}
                  className="flex items-center justify-between gap-2 border border-[#dd9e1e]/20 hover:border-[#dd9e1e] focus:border-[#dd9e1e] focus:ring-4 focus:ring-[#dd9e1e]/10 rounded-xl px-4 py-2 text-sm bg-white outline-none text-[#5C4033] font-semibold transition-all cursor-pointer shadow-sm hover:shadow-md min-w-[180px]"
                >
                  <span>{sort}</span>
                  <ChevronDown size={16} className={`transition-transform duration-300 ${isSortOpen ? 'rotate-180' : ''}`} />
                </button>

                {isSortOpen && (
                  <div className="absolute top-full right-0 mt-2 w-full min-w-[200px] bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    {sortOptions.map(o => (
                      <button
                        key={o}
                        onClick={() => {
                          setSort(o)
                          setIsSortOpen(false)
                        }}
                        className={`w-[calc(100%-16px)] flex items-center justify-between px-4 py-2.5 text-sm font-semibold mx-2 rounded-lg transition-all ${
                          sort === o 
                            ? 'bg-[#f4b301] text-white' 
                            : 'text-gray-700 hover:bg-[#fef4d8] hover:text-[#b26500]'
                        }`}
                      >
                        {o}
                        {sort === o && <Check size={14} />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="flex gap-3 mt-6 overflow-x-auto pb-4 pt-1 px-1">
            {categories.map(c=>(
              <button key={c} id={`category-btn-${c.toLowerCase().replace(/[^a-z0-9]/g, '-')}`} onClick={()=>setSelectedCat(c)}
                className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all hover:-translate-y-1 hover:shadow-md ${
                  selectedCat===c ? 'text-black shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:border-[#EBC14E]'
                }`}
                style={selectedCat===c ? {background:'#EBC14E'} : {}}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-10">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="card p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-6">
                <SlidersHorizontal size={18} className="text-[#DD8105]"/>
                <h3 className="font-bold text-black">Filters</h3>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-sm text-gray-700 mb-3 uppercase tracking-wide">Price Range</h4>
                <div className="space-y-2">
                  {['Under ₹300','₹300 - ₹600','₹600 - ₹1000','Above ₹1000'].map(p=>(
                    <label key={p} htmlFor={`price-filter-${p.replace(/[^a-zA-Z0-9]/g, '')}`} className="flex items-center gap-2 cursor-pointer group">
                      <input 
                        id={`price-filter-${p.replace(/[^a-zA-Z0-9]/g, '')}`}
                        type="checkbox" 
                        className="accent-[#EBC14E]" 
                        checked={selectedPrices.includes(p)}
                        onChange={() => toggleFilter(selectedPrices, setSelectedPrices, p)}
                      />
                      <span className="text-sm text-gray-600 group-hover:text-[#DD8105] transition-colors">{p}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-sm text-gray-700 mb-3 uppercase tracking-wide">Weight</h4>
                <div className="space-y-2">
                  {['250g','500g','1kg','2kg'].map(w=>(
                    <label key={w} htmlFor={`weight-filter-${w}`} className="flex items-center gap-2 cursor-pointer group">
                      <input 
                        id={`weight-filter-${w}`}
                        type="checkbox" 
                        className="accent-[#EBC14E]"
                        checked={selectedWeights.includes(w)}
                        onChange={() => toggleFilter(selectedWeights, setSelectedWeights, w)}
                      />
                      <span className="text-sm text-gray-600 group-hover:text-[#DD8105] transition-colors">{w}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-sm text-gray-700 mb-3 uppercase tracking-wide">Rating</h4>
                <div className="space-y-2">
                  {[4.5, 4, 3.5, 3].map(r=>(
                    <label key={r} htmlFor={`rating-filter-${r}`} className="flex items-center gap-2 cursor-pointer group">
                      <input 
                        id={`rating-filter-${r}`}
                        type="checkbox" 
                        className="accent-[#EBC14E]"
                        checked={selectedRatings.includes(r)}
                        onChange={() => toggleFilter(selectedRatings, setSelectedRatings, r)}
                      />
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_,i)=><Star key={i} size={12} className={i < Math.floor(r) ? 'fill-[#EBC14E] text-[#EBC14E]':'text-gray-200'}/>)}
                        <span className="text-xs text-gray-500">& above</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <button id="clear-filters-btn" onClick={resetFilters} className="w-full mt-6 bg-[#5C4033] text-white py-2.5 rounded-lg text-sm font-bold hover:bg-[#b26500] hover:-translate-y-1 hover:shadow-lg transition-all duration-300">Clear All Filters</button>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="animate-spin text-[#dd9e1e] mb-4" size={48} />
                <p className="text-gray-500 font-medium">Loading premium honey...</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-gray-700">No products found</h3>
                <p className="text-gray-500 mt-2">Try a different search or category</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
                {filtered.map(p=>(
                  <div key={p.id || p._id} className="h-full bg-white rounded-3xl p-2 border border-gray-100 hover:border-[#dd9e1e]/30 transition-colors shadow-sm hover:shadow-lg">
                    <ProductCard p={p} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
