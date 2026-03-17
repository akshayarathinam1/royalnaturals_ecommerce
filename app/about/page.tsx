'use client'
import Link from 'next/link'
import { Heart, Shield, Leaf, ChevronDown, ChevronUp, Plus, Minus } from 'lucide-react'
import { useState } from 'react'

export default function AboutPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0)

  const faqs = [
    { q: "Where can I find information?", a: "You can find all relevant product information, including sourcing details and lab reports, on our individual product pages or by contacting our support team directly. We believe in total transparency from hive to table." },
    { q: "Can I buy directly from the factory?", a: "Yes, you can purchase all our products directly through this website or visit our experience centers. Buying direct ensures you get the freshest batch available." },
    { q: "What kinds of payment do you accept?", a: "We accept all major credit and debit cards, UPI payments, and net banking options. All transactions are processed through secure, encrypted payment gateways." },
    { q: "When do I receive my order?", a: "Orders are typically processed within 24 hours and delivered within 3-5 business days across India, depending on your location." },
    { q: "How can I reactivate my membership?", a: "Simply log into your account dashboard and navigate to the 'Membership' section to renew or reactivate your subscription for exclusive benefits." },
    { q: "What are your terms and conditions?", a: "Our full terms of service and conditions regarding returns, shipping, and privacy can be found in the footer links of our website." }
  ]

  return (
    <div className="min-h-screen pb-20 bg-white">
      {/* Page Header */}
      <div className="relative h-[400px] flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/about/about_banner.png" 
            alt="About Banner" 
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay for Readability */}
          <div className="absolute inset-0 bg-[#5C4033]/40" />
        </div>

        <div className="relative z-10">
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4 drop-shadow-lg" style={{fontFamily:'Playfair Display, serif'}}>About Royal Naturals</h1>
          <p className="text-[#f4b301] uppercase tracking-[0.3em] font-bold text-sm drop-shadow-md">Our Story & Mission</p>
        </div>
      </div>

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
                <Link id="about-shop-collection" href="/products" className="inline-flex items-center gap-3 bg-[#f4b301] hover:bg-[#dd9e1e] text-[#5C4033] font-bold px-6 py-3 rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  Shop our collection
                  <div className="bg-white p-1 rounded text-[#f4b301] group-hover:text-[#dd9e1e] flex items-center justify-center relative shadow-sm">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#1a1a1a] text-white py-32 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#dd9e1e] rounded-full filter blur-[120px] opacity-10" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-[#b26500] rounded-full filter blur-[150px] opacity-10" />
        
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-20">
            <p className="font-bold text-xs uppercase tracking-[0.2em] text-[#dd9e1e] mb-4">The Royal Promise</p>
            <h2 className="text-5xl md:text-6xl font-bold" style={{fontFamily:'Playfair Display, serif'}}>Why Choose Royal Naturals</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12 lg:gap-20">
            {[
              {icon:<Heart className="text-[#dd9e1e]" size={40}/>, title:'Directly from Hive',desc:'We partner with over 200 beekeepers across India. Every jar is traceable to its origin forest or meadow.'},
              {icon:<Shield className="text-[#dd9e1e]" size={40}/>, title:'Lab Tested Purity',desc:'Every batch undergoes rigorous testing for pollen count, moisture, HMF levels and antibiotic residues.'},
              {icon:<Leaf className="text-[#dd9e1e]" size={40}/>, title:'Sustainably Harvested',desc:'Our beekeepers follow ethical harvesting practices that protect bee colonies and preserve biodiversity.'},
            ].map((f, i)=>(
              <div key={f.title} className="flex flex-col items-center text-center gap-6 group">
                <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#dd9e1e]/10 group-hover:-translate-y-2 transition-all duration-500 shadow-2xl">
                  {f.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4" style={{fontFamily:'Playfair Display, serif'}}>{f.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-lg">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE CTA */}
      <section className="relative py-40 flex flex-col items-center justify-center text-center text-white overflow-hidden">
        {/* Background Parallax-like image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/about/about_banner.png" 
            alt="Honey Background" 
            className="w-full h-full object-cover grayscale-[20%]"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 max-w-4xl px-4">
          <p className="text-[#dd9e1e] uppercase tracking-[0.4em] font-bold text-sm mb-6">Natural Honey</p>
          <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight" style={{fontFamily:'Playfair Display, serif'}}>
            Experience The Best Honey <br/> Ever Made
          </h2>
          <p className="text-white/70 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            From the heart of nature to your table, we bring you the purest essence of the wild. Our honey is more than just a sweetener; it's a testament to the harmony of nature.
          </p>
          <Link id="about-discover-more" href="/products" className="inline-block bg-[#dd9e1e] hover:bg-[#b26500] hover:text-white text-[#5C4033] font-bold px-12 py-5 rounded-full transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:shadow-2xl shadow-xl">
            Discover More
          </Link>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="bg-[#fefaf0] py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            {/* Left: Text & Image */}
            <div className="flex flex-col gap-10">
              <div>
                <p className="text-[#b26500] uppercase tracking-widest font-bold text-sm mb-4">Popular Questions</p>
                <h2 className="text-5xl font-bold text-[#5C4033] mb-6" style={{fontFamily:'Playfair Display, serif'}}>
                  Frequently Asked Questions
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Have questions about our process, products, or shipping? We've compiled the most common inquiries to help you get the most out of your Royal Naturals experience.
                </p>
              </div>
              
              <div className="relative w-full aspect-square max-w-[400px]">
                {/* Honeycomb Masked Image */}
                <div className="w-full h-full p-4" style={{clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"}}>
                   <img 
                    src="https://images.unsplash.com/photo-1558583055-d1ce4993883a?q=80&w=600&fit=crop" 
                    alt="Honeycomb" 
                    className="w-full h-full object-cover"
                   />
                </div>
                {/* Decorative Dots/Glow */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#dd9e1e]/10 rounded-full blur-3xl -z-10" />
              </div>
            </div>

            {/* Right: Accordion */}
            <div className="flex flex-col gap-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-sm border border-orange-100/50">
                  <button 
                    id={`faq-toggle-${idx}`}
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className={`w-full flex items-center justify-between p-6 text-left transition-colors ${activeFaq === idx ? 'bg-[#31231e] text-white' : 'hover:bg-orange-50/30'}`}
                  >
                    <span className="font-bold text-lg">{faq.q}</span>
                    {activeFaq === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} className="text-[#b26500]" />}
                  </button>
                  {activeFaq === idx && (
                    <div className="p-8 text-gray-600 leading-relaxed border-t border-gray-50 bg-[#fffdfa] animate-in fade-in slide-in-from-top-2 duration-300">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white py-24 relative overflow-hidden">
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
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-0 md:-mx-4 lg:-mx-8 pointer-events-none">
              <button id="about-reviews-prev" className="w-10 md:w-12 h-10 md:h-12 bg-[#b26500] text-white rounded-full flex items-center justify-center hover:bg-[#dd9e1e] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 shadow-lg z-20 pointer-events-auto">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              </button>
              <button id="about-reviews-next" className="w-10 md:w-12 h-10 md:h-12 bg-[#b26500] text-white rounded-full flex items-center justify-center hover:bg-[#dd9e1e] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 shadow-lg z-20 pointer-events-auto">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
