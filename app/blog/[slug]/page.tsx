'use client'

import React from 'react'
import Link from 'next/link'
import { Calendar, User, Clock, ChevronRight, Facebook, Twitter, Linkedin, Share2, Tag } from 'lucide-react'
import { blogPosts } from '@/lib/blogData' // Import the mock data

export default function BlogPostDetail({ params }: { params: { slug: string } }) {
  // In a real app, fetch post by slug. Here we just take the first one or match ID if numeric
  const postId = parseInt(params.slug)
  const post = blogPosts.find(p => p.id === postId) || blogPosts[0]
  
  const relatedPosts = blogPosts.filter(p => p.id !== post.id).slice(0, 3)

  return (
    <div className="min-h-screen bg-[#fdfbf3]">
      
      {/* Article Header (Hero) */}
      <div className="relative pt-24 pb-32 overflow-hidden bg-[#5C4033]">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img src={post.image} alt={post.title} className="absolute inset-0 w-full h-full object-cover z-0" />
        
        <div className="max-w-4xl mx-auto px-6 relative z-20 text-center text-white mt-10">
          <div className="inline-block bg-[#f4b301] text-[#5C4033] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6">
            {post.category}
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight drop-shadow-lg" style={{fontFamily:'Playfair Display, serif'}}>
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm md:text-base font-medium opacity-90 drop-shadow-md">
            <span className="flex items-center gap-2"><User size={18} className="text-[#f4b301]"/> {post.author}</span>
            <span className="flex items-center gap-2"><Calendar size={18} className="text-[#f4b301]"/> {post.date}</span>
            <span className="flex items-center gap-2"><Clock size={18} className="text-[#f4b301]"/> {post.readTime}</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16 -mt-20 relative z-30">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Article */}
          <div className="lg:col-span-8 bg-white p-8 md:p-14 rounded-3xl shadow-xl shadow-[#dd9e1e]/5 border border-[#dd9e1e]/10">
            
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed font-sans prose-headings:font-serif prose-headings:text-[#5C4033] prose-a:text-[#dd9e1e] prose-strong:text-[#5C4033]">
              <p className="text-xl leading-relaxed text-gray-600 font-medium mb-10 border-l-4 border-[#dd9e1e] pl-6 italic">
                {post.excerpt}
              </p>
              
              <h2 className="text-3xl font-bold mt-10 mb-6 font-serif">The Power of Pure Nature</h2>
              <p className="mb-6">
                For thousands of years, honey has been revered not just as a sweetener, but as a potent natural medicine. But here's the catch—most of the honey sitting on supermarket shelves today has been stripped of its most valuable properties.
              </p>
              <p className="mb-6">
                Pasteurization (heating) and ultra-filtration process are commonly used to create a clear, liquid product that resists crystallization. However, this process destroys the very elements that make honey a superfood: pollen, enzymes, antioxidants, and propolis.
              </p>

              <div className="my-10 rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1473115209096-e0375dd6b3b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                  alt="Raw Honey Comb" 
                  className="w-full h-[400px] object-cover"
                />
              </div>
              
              <div className="my-12 p-8 bg-[#fefaf0] rounded-2xl border border-[#dd9e1e]/20 text-center">
                <blockquote className="text-2xl font-serif text-[#5C4033] italic leading-tight mb-4">
                  "If you want to experience the true healing power of honey, you must consume it exactly as the bees intended—raw and unfiltered."
                </blockquote>
                <p className="font-bold text-[#dd9e1e] uppercase tracking-widest text-sm">— {post.author}</p>
              </div>

              <h2 className="text-3xl font-bold mt-10 mb-6 font-serif">5 Things You Didn't Know</h2>
              <ul className="space-y-4 mb-8 list-none pl-0">
                {[
                  "Rich in natural antioxidants that protect your body from cellular damage.",
                  "Contains powerful antibacterial and antifungal properties.",
                  "Soothes digestive issues and acts as a powerful prebiotic.",
                  "Local raw honey can help build immunity against seasonal allergies.",
                  "Provides a much more steady energy source compared to refined sugar."
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#f4b301]/20 text-[#dd9e1e] flex items-center justify-center font-bold">{i+1}</span>
                    <span className="pt-1">{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="text-2xl font-bold mt-10 mb-6 font-serif">Conclusion</h3>
              <p className="mb-8">
                Your health is worth investing in. The next time you reach for honey, make sure you're getting the real deal. Look for words like "Raw", "Unfiltered", and "Unpasteurized" on the label. Better yet, buy directly from beekeepers who respect the bees and the honey they produce.
              </p>
            </div>

            {/* Tags & Share */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-10 mt-10 border-t border-gray-100">
              <div className="flex items-center gap-3">
                <Tag size={18} className="text-[#dd9e1e]" />
                <div className="flex flex-wrap gap-2">
                  {['Raw Honey', 'Wellness', 'Superfood'].map(tag => (
                    <span key={tag} className="text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full hover:bg-gray-200 cursor-pointer transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold text-[#5C4033]">Share:</span>
                <div className="flex gap-2">
                  {[Facebook, Twitter, Linkedin, Share2].map((Icon, i) => (
                    <button key={i} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-[#dd9e1e] hover:border-[#dd9e1e] hover:bg-[#fefaf0] transition-colors">
                      <Icon size={16} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-10">
            
            {/* Author Card */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-24 bg-[#5C4033]" />
              <div className="relative z-10">
                <img 
                  src={`https://ui-avatars.com/api/?name=${post.author.replace(' ','+')}&background=f4b301&color=0b3b4d&size=150`} 
                  alt={post.author} 
                  className="w-24 h-24 rounded-full mx-auto border-4 border-white shadow-md mb-4"
                />
                <h3 className="text-xl font-bold text-[#5C4033] font-serif">{post.author}</h3>
                <p className="text-[#dd9e1e] text-sm font-bold mb-4">Wellness Expert & Beekeeper</p>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Passionate about natural remedies and sustainable beekeeping practices. Teaching the world about the magnificent power of the hive.
                </p>
                <div className="flex justify-center gap-3">
                  <button className="px-6 py-2 rounded-full border border-gray-200 text-sm font-bold text-gray-600 hover:border-[#dd9e1e] hover:text-[#dd9e1e] transition-colors">
                    Follow Author
                  </button>
                </div>
              </div>
            </div>

            {/* Newsletter Subscription */}
            <div className="bg-[#fefaf0] p-8 rounded-3xl shadow-sm border border-[#f4b301]/20 relative overflow-hidden group">
              <div className="absolute -bottom-10 -right-10 text-[120px] opacity-[0.03] group-hover:rotate-12 transition-transform duration-700 pointer-events-none">🍯</div>
              <h3 className="text-2xl font-bold text-[#5C4033] font-serif mb-2">Honey Hints</h3>
              <p className="text-gray-600 text-sm mb-6">Get weekly recipes, natural beauty tips, and exclusive offers straight to your inbox.</p>
              <form className="space-y-3" onSubmit={e=>e.preventDefault()}>
                <input type="email" placeholder="Your email address" className="w-full px-4 py-3 rounded-xl border border-[#dd9e1e]/30 outline-none focus:border-[#dd9e1e] text-sm" />
                <button className="w-full bg-[#5C4033] hover:bg-[#734c38] text-white font-bold py-3 rounded-xl transition-colors text-sm">
                  Subscribe
                </button>
              </form>
            </div>

            {/* Featured Product Ad */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
              <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4">Trending</span>
              <img src="/products/prod_1.png" alt="Raw Honey" className="w-40 h-40 object-contain mix-blend-multiply mb-4" />
              <h3 className="font-bold text-[#5C4033] text-lg">Raw Forest Honey</h3>
              <p className="text-[#dd9e1e] font-black text-xl mb-4">₹449</p>
              <Link href="/products/1" className="w-full block bg-[#f4b301] hover:bg-[#dd9e1e] text-[#5C4033] font-bold py-3 rounded-xl transition-colors">
                Shop Now
              </Link>
            </div>

          </div>
        </div>
      </div>

      {/* Recommended Posts */}
      <div className="bg-white py-20 border-t border-gray-100 mt-10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[#dd9e1e] font-semibold text-sm uppercase tracking-widest mb-2">Keep Reading</p>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#5C4033]" style={{fontFamily:'Playfair Display, serif'}}>Related Articles</h2>
            </div>
            <Link href="/blog" className="hidden sm:flex text-[#dd9e1e] font-bold text-sm tracking-widest uppercase items-center gap-1 hover:gap-2 transition-all">
              View All <ChevronRight size={16}/>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {relatedPosts.map(rel => (
              <Link href={`/blog/${rel.id}`} key={rel.id} className="group flex flex-col h-full bg-[#fefaf0]/50 rounded-2xl overflow-hidden border border-[#dd9e1e]/10 hover:shadow-lg transition-all">
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute top-3 left-3 z-10 bg-white/90 backdrop-blur-sm text-[#5C4033] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {rel.category}
                  </div>
                  <img src={rel.image} alt={rel.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-[#5C4033] mb-3 group-hover:text-[#dd9e1e] transition-colors line-clamp-2" style={{fontFamily:'Playfair Display, serif'}}>
                    {rel.title}
                  </h3>
                  <div className="mt-auto flex items-center justify-between text-xs font-semibold text-gray-500 pt-4 border-t border-gray-100/50">
                    <span className="flex items-center gap-1.5"><Calendar size={13} className="text-[#dd9e1e]"/> {rel.date}</span>
                    <span className="flex items-center gap-1.5"><Clock size={13} className="text-[#dd9e1e]"/> {rel.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </div>
      
    </div>
  )
}
