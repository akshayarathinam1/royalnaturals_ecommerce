'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Star, Shield, Truck, Award, ArrowRight, Leaf, Heart, Loader2 } from 'lucide-react'
import { getProducts } from '@/lib/api'
import ProductCard from '@/components/ui/ProductCard'

export default function HomePage() {
  const [featured, setFeatured] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        setLoading(true)
        const data = await getProducts()
        setFeatured(data.slice(0, 5))
      } catch (err) {
        console.error('Error fetching featured products:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchFeatured()
  }, [])

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center bg-[#fdfbf3]" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'69.282\' viewBox=\'0 0 40 69.282\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M40 17.32l-20 11.547L0 17.32V0h40v17.32zm0 34.64l-20 11.548-20-11.548V34.64h40v17.32zM20 51.96l-20-11.547v-23.094l20-11.547 20 11.547v23.094L20 51.96z\' fill=\'%23dd9e1e\' fill-opacity=\'0.06\' fill-rule=\'evenodd\'/%3E")'}}>
        



        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-24 md:py-32 relative z-10 w-full flex flex-col lg:flex-row items-center gap-12 xl:pl-28">
          
          <div className="w-full lg:w-[55%] animate-fade-in relative z-20">
            {/* Hanging honeycomb decorative illustration */}
            <div className="absolute -top-32 -left-48 w-[450px] pointer-events-none hidden md:block z-[-1]">
              <img src="/hero/hero_honeycomb.png" alt="Honeycomb illustration" className="w-full h-auto object-contain mix-blend-multiply opacity-80" />
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-[68px] font-bold text-gray-900 leading-[1.12] mb-10" style={{fontFamily:'Playfair Display, serif'}}>
              Pure, Organic Honey - From Nature to Your Table
            </h1>
            
            <Link id="hero-shop-now-link" href="/products" className="inline-flex items-center gap-3 bg-white text-[#b26500] border-[2.5px] border-[#b26500] pl-6 pr-2 py-2 rounded-lg font-bold text-lg hover:bg-[#fef4d8] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 w-fit group">
              Shop Now 
              <span className="bg-[#b26500] text-white p-2 rounded group-hover:bg-[#dd9e1e] group-hover:text-white transition-colors"><Leaf size={18}/></span>
            </Link>
          </div>
          
          <div className="w-full lg:w-[45%] flex justify-center lg:justify-end animate-slide-up delay-200 relative mt-16 lg:mt-0">
            
            {/* Yellow Hexagons Background */}
            <div className="absolute top-1/2 -translate-y-[45%] right-[-70px] w-[500px] h-[600px] pointer-events-none hidden md:block z-0">
              <div className="relative w-full h-full transform scale-[0.8] lg:scale-[1.05]">
                {/* Center Column */}
                <div className="absolute top-[0px] right-[100px] w-48 h-56 bg-[#f4b301]" style={{clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"}}></div>
                <div className="absolute top-[172px] right-[100px] w-48 h-56 bg-[#f4b301]" style={{clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"}}></div>
                <div className="absolute top-[344px] right-[100px] w-48 h-56 bg-[#f4b301]" style={{clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"}}></div>
                
                {/* Right Column */}
                <div className="absolute top-[86px] right-[0px] w-48 h-56 bg-[#f4b301]" style={{clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"}}></div>
                <div className="absolute top-[258px] right-[0px] w-48 h-56 bg-[#f4b301]" style={{clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"}}></div>

                {/* Left Column */}
                <div className="absolute top-[86px] right-[200px] w-48 h-56 bg-[#f4b301]" style={{clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"}}></div>
                <div className="absolute top-[258px] right-[200px] w-48 h-56 bg-[#f4b301]" style={{clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"}}></div>
              </div>
            </div>

            {/* Main Honey Jar image */}
            <div className="relative z-20 drop-shadow-2xl flex items-center justify-center p-4">
              <img src="https://images.unsplash.com/photo-1587049352851-8d4e89133924?q=80&w=800&fit=crop" alt="Pure Organic Honey" className="w-[320px] lg:w-[420px] h-[320px] lg:h-[420px] rounded-[3rem] object-cover mix-blend-multiply border-[10px] border-[#fdfbf3]" />
            </div>

          </div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="bg-white py-16 border-y border-gray-100/50 relative z-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              {icon:<Shield className="text-[#dd9e1e]" size={32}/>, title:'Lab Tested Purity', desc:'Every batch certified'},
              {icon:<Truck className="text-[#dd9e1e]" size={32}/>, title:'Free Express Delivery', desc:'On orders above ₹499'},
              {icon:<Award className="text-[#dd9e1e]" size={32}/>, title:'Award Winning Quality', desc:'Best Honey Brand 2024'},
              {icon:<Leaf className="text-[#dd9e1e]" size={32}/>, title:'No Hidden Additives', desc:'100% natural and pure'},
            ].map(b=>(
              <div key={b.title} className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="p-3 bg-[#fef4d8]/50 rounded-xl flex-shrink-0">{b.icon}</div>
                <div className="mt-2 sm:mt-0">
                  <div className="font-bold text-gray-900 text-base mb-1" style={{fontFamily:'Playfair Display, serif'}}>{b.title}</div>
                  <div className="text-sm text-gray-500">{b.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="bg-white py-24 relative overflow-hidden">
        {/* Faint decorative background on the right */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none opacity-[0.03]">
           <img src="/hero/hero_honeycomb.png" className="w-full h-full object-contain mix-blend-multiply" alt="decor" />
        </div>

        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-16">
            <h3 className="text-[#5C4033] font-bold text-xl mb-3" style={{fontFamily:'Playfair Display, serif'}}>About Us</h3>
            <div className="flex items-center justify-center gap-4">
              <span className="w-3 h-3 rounded-full bg-[#f4b301]"></span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#f4b301]" style={{fontFamily:'Playfair Display, serif'}}>Who We Are</h2>
              <span className="w-3 h-3 rounded-full bg-[#f4b301]"></span>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column: Images & Hexagons */}
            <div className="relative w-full aspect-square flex items-center justify-center max-w-lg mx-auto lg:max-w-none">
              {/* Hexagons layout matching UI */}
              <div className="absolute top-[5%] left-[5%] w-[70%] h-[70%] bg-[#f4b301]" style={{clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"}}></div>
              <div className="absolute top-[20%] right-[5%] w-[35%] h-[35%] bg-[#5C4033]" style={{clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"}}></div>
              <div className="absolute bottom-[5%] right-[10%] w-[50%] h-[50%] bg-[#5C4033]" style={{clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"}}></div>
              <div className="absolute bottom-[0%] left-[10%] w-[20%] h-[20%] bg-[#f4b301]" style={{clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"}}></div>
              <div className="absolute top-[40%] right-[-5%] w-[18%] h-[18%] bg-[#f4b301]" style={{clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"}}></div>
              
              {/* Main Image Layered */}
              <div className="relative z-10 w-[90%] h-[90%] flex items-center justify-center rounded-[3rem] overflow-hidden drop-shadow-2xl">
                <img 
                  src="/about/about_image.jpg" 
                  alt="Honeycomb and Dipper" 
                  className="w-full h-full object-cover mix-blend-multiply bg-white"
                />
              </div>
            </div>

            {/* Right Column: Text Content */}
            <div className="flex flex-col gap-8 pr-4 lg:pr-8">
              <p className="text-gray-600 leading-relaxed text-[17px]">
                At Royal Naturals, we take pride in producing pure, raw, and organic honey that comes directly from our carefully nurtured bees to your table. Our commitment to sustainability and eco-friendly practices ensures that every jar of honey we offer is harvested with respect for nature.
                <br/><br/>
                We believe in preserving traditional beekeeping methods while embracing modern innovations to provide the highest quality honey. From wildflower to specialty-infused varieties, our honey is free from additives and full of natural goodness. Royal Naturals isn't just a product; it's a promise of purity, health, and taste. Join us in celebrating the sweet rewards of nature's hard-working bees!
              </p>

              <div>
                <Link id="about-explore-more-link" href="/products" className="inline-flex items-center gap-3 bg-[#f4b301] hover:bg-[#dd9e1e] text-[#5C4033] font-bold px-6 py-3 rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  Explore more
                  <div className="bg-white p-1 rounded text-[#f4b301] group-hover:text-[#dd9e1e] flex items-center justify-center relative shadow-sm">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </div>
                </Link>
              </div>

           
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-[#faead1] py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h3 className="text-[#5C4033] font-bold text-lg mb-2">Shop</h3>
            <div className="flex items-center justify-center gap-4">
              <span className="w-3 h-3 rounded-full bg-[#f4b301]"></span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#f4b301]" style={{fontFamily:'Playfair Display, serif'}}>Our Products</h2>
              <span className="w-3 h-3 rounded-full bg-[#f4b301]"></span>
            </div>
          </div>
          
          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="animate-spin text-[#dd9e1e]" size={48} />
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-8 max-w-[1400px] mx-auto px-4">
              {featured.map(p=>(
                <div key={p._id || p.id} className="h-full">
                  <ProductCard p={p} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>


      {/* CATEGORIES / FLAVORS */}
      <section className="bg-[#fefaf0] py-32 relative overflow-hidden">
        {/* Wavy background top */}
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
          <svg className="relative block w-[calc(110%+1.3px)] h-[80px] md:h-[120px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#ffffff"></path>
          </svg>
        </div>

        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-16">
            <h3 className="text-[#5C4033] font-bold text-lg mb-2" style={{fontFamily:'Playfair Display, serif'}}>Honey Blend</h3>
            <div className="flex items-center justify-center gap-4">
              <span className="w-3 h-3 rounded-full bg-[#f4b301]"></span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#f4b301]" style={{fontFamily:'Playfair Display, serif'}}>Our Handcrafted Flavors</h2>
              <span className="w-3 h-3 rounded-full bg-[#f4b301]"></span>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            {/* Hexagon Layout */}
            <div className="flex flex-wrap lg:flex-nowrap justify-center gap-6 md:gap-8 w-full max-w-[1200px] mx-auto overflow-visible px-4 md:px-12">
              {[
                {img:'/about/about_image.jpg', name: 'Raw Form'},
                {img:'/about/about_image.jpg', name: 'Wild Flower'},
                {img:'/about/about_image.jpg', name: 'Citrus Blend'},
                {img:'/about/about_image.jpg', name: 'Pure Pollen'},
              ].map((c, i)=>(
                <Link id={`flavor-card-link-${c.name.toLowerCase().replace(' ', '-')}`} href="/products" key={c.name} className="relative group w-[220px] h-[254px] md:w-[260px] md:h-[300px] xl:w-[280px] xl:h-[323px] flex-shrink-0 hover:-translate-y-2 transition-transform duration-300 hover:shadow-2xl">
                  <div className="w-full h-full relative" style={{clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"}}>
                    <img src={c.img} alt={`Flavor: ${c.name}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                  </div>
                  {/* Hover Name Badge */}
                  <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10 w-full">
                     <span className="text-lg font-bold text-[#5C4033] bg-white/90 backdrop-blur-sm px-5 py-2 rounded-full shadow-lg inline-block" style={{fontFamily:'Playfair Display, serif'}}>{c.name}</span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Carousel Arrows */}
            <button id="flavor-carousel-next-btn" className="absolute right-0 md:right-4 top-1/2 -translate-y-1/2 w-10 md:w-12 h-10 md:h-12 bg-[#5C4033] text-white rounded-full flex items-center justify-center hover:bg-[#1a5b75] hover:-translate-y-2 hover:shadow-xl transition-all duration-300 shadow-lg z-20">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
            <button id="flavor-carousel-prev-btn" className="absolute left-0 md:left-4 top-1/2 -translate-y-1/2 w-10 md:w-12 h-10 md:h-12 bg-[#5C4033] text-white rounded-full flex items-center justify-center hover:bg-[#1a5b75] hover:-translate-y-2 hover:shadow-xl transition-all duration-300 shadow-lg z-20">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
          </div>
        </div>

        {/* Wavy background bottom matching the Testimonials section color (#fdfdfc) */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none rotate-180">
           <svg className="relative block w-[calc(110%+1.3px)] h-[80px] md:h-[120px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#fdfdfc"></path>
          </svg>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[#fdfdfc] py-24 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-24">
            <h3 className="text-[#b26500] font-bold text-lg mb-2" style={{fontFamily:'Playfair Display, serif'}}>Reviews</h3>
            <div className="flex items-center justify-center gap-4">
              <span className="w-3 h-3 rounded-full bg-[#dd9e1e]"></span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#dd9e1e]" style={{fontFamily:'Playfair Display, serif'}}>Customer Stories</h2>
              <span className="w-3 h-3 rounded-full bg-[#dd9e1e]"></span>
            </div>
          </div>
          
          <div className="relative flex items-center justify-center">
            <div className="grid md:grid-cols-3 gap-6 md:gap-8 w-full max-w-[1100px] mx-auto px-4 md:px-16 pt-10">
              {[
                {name:'Priya S.', review:'The Himalayan Wild Honey is absolutely divine. You can taste the difference immediately — floral, complex, and incredibly smooth. Natural sweetness that pairs perfectly!', bg: 'bg-[#b26500]', text: 'text-white', nameColor: 'text-[#dd9e1e]', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&fit=crop'},
                {name:'Rahul M.', review:'The lavender essence in this honey is subtle yet fragrant. It adds a soothing touch to my herbal teas and desserts. Real purity in every single spoonful.', bg: 'bg-[#dd9e1e]', text: 'text-white', nameColor: 'text-[#b26500]', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&fit=crop'},
                {name:'Ananya K.', review:'Got the gift set for my parents. They were so impressed. The packaging is gorgeous and the honey quality is extraordinary. Highly recommend to everyone.', bg: 'bg-[#b26500]', text: 'text-white', nameColor: 'text-[#dd9e1e]', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&fit=crop'},
              ].map((t)=>(
                <div key={t.name} className="relative flex flex-col items-center text-center transition-transform duration-500 hover:-translate-y-2 group w-full h-[360px]">
                  
                  {/* Background Hexagon */}
                  <div className={`absolute inset-0 mt-8 ${t.bg} shadow-xl`} style={{clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"}}></div>
                  
                  {/* Avatar Hexagon Layered to act as border */}
                  <div className="relative z-10 w-20 h-[92px] bg-transparent p-1 -mb-4 mt-2" style={{clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"}}>
                     <div className="w-full h-full bg-white relative" style={{clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"}}>
                       <div className="absolute inset-[3px]" style={{clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"}}>
                          <img src={t.img} alt={t.name} className="w-full h-full object-cover" />
                       </div>
                     </div>
                  </div>
                  
                  {/* Text Content */}
                  <div className={`relative z-10 flex flex-col items-center h-full pt-8 px-10 pb-20 ${t.text}`}>
                    <p className="text-[14px] leading-relaxed mb-4 font-medium flex-grow flex items-center justify-center">
                      {t.review}
                    </p>
                    
                    <div className={`font-bold text-lg border-b-2 pb-1 inline-block ${t.nameColor} border-current`}>
                      {t.name}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel Arrows */}
            <button id="testimonials-next-btn" className="absolute right-0 md:right-4 top-1/2 -translate-y-1/2 w-10 md:w-12 h-10 md:h-12 bg-[#b26500] text-white rounded-full flex items-center justify-center hover:bg-[#dd9e1e] hover:-translate-y-2 hover:shadow-xl transition-all duration-300 shadow-lg z-20">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
            <button id="testimonials-prev-btn" className="absolute left-0 md:left-4 top-1/2 -translate-y-1/2 w-10 md:w-12 h-10 md:h-12 bg-[#b26500] text-white rounded-full flex items-center justify-center hover:bg-[#dd9e1e] hover:-translate-y-2 hover:shadow-xl transition-all duration-300 shadow-lg z-20">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-24 px-6 md:px-12 m-4 max-w-[1400px] mx-auto rounded-[2.5rem] relative overflow-hidden bg-black text-white shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-[#b26500] to-[#dd9e1e] opacity-20" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1587049352847-8d4e8941b08c?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-luminosity"/>
        
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-black mb-6" style={{fontFamily:'Playfair Display, serif'}}>Begin Your Honey Journey</h2>
          <p className="text-white/80 text-xl md:text-2xl mb-10 font-medium">Enjoy complimentary shipping on your first order. No code needed.</p>
          <Link id="cta-shop-collection-link" href="/products" className="inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-2xl font-bold text-lg hover:bg-[#fef4d8] hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 shadow-xl group">
            Shop the Collection <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform"/>
          </Link>
        </div>
      </section>
    </div>
  )
}
