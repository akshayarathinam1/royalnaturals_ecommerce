'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Calendar, User, Clock, ChevronRight } from 'lucide-react'
import { blogPosts } from '@/lib/blogData'


export default function BlogList() {
  const [filterCat, setFilterCat] = useState('All')
  const [currentPage, setCurrentPage] = useState(1)
  const postsPerPage = 6

  const filteredPosts = filterCat === 'All' 
    ? blogPosts 
    : blogPosts.filter(p => p.category === filterCat)
    
  // Featured post is always the latest one if on page 1 and All is selected, else hide featured
  const showFeatured = filterCat === 'All' && currentPage === 1 && filteredPosts.length > 0
  
  // Calculate grid posts
  const gridPostsSource = showFeatured ? filteredPosts.slice(1) : filteredPosts
  
  const indexOfLastPost = currentPage * postsPerPage
  const indexOfFirstPost = indexOfLastPost - postsPerPage
  const currentPosts = gridPostsSource.slice(indexOfFirstPost, indexOfLastPost)
  
  const totalPages = Math.ceil(gridPostsSource.length / postsPerPage)

  const handlePageChange = (pageNum: number) => {
    setCurrentPage(pageNum)
    window.scrollTo({ top: 400, behavior: 'smooth' })
  }
  return (
    <div className="min-h-screen bg-[#fdfbf3]">
      
      {/* Header */}
      <div className="relative pt-24 pb-20 overflow-hidden bg-[#5C4033] border-b border-[#dd9e1e]/10">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <img src="/about/about_banner.png" alt="Blog Header" className="absolute inset-0 w-full h-full object-cover z-0 opacity-80" />
        
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-20 text-center text-white">
          <p className="text-[#f4b301] font-bold text-sm uppercase tracking-widest mb-4 drop-shadow-md">The Hive</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 drop-shadow-xl" style={{fontFamily:'Playfair Display, serif'}}>
            Journal & Insights
          </h1>
          <p className="text-gray-200 max-w-xl mx-auto text-lg font-medium drop-shadow-md">
            Explore our latest articles on health, honey origins, natural beauty, and sweet recipes.
          </p>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16">
        
        {/* Featured Post (First one) */}
        {showFeatured && (
        <div className="mb-16">
          <Link id="blog-featured-post-link" href={`/blog/${filteredPosts[0].id}`} className="group flex flex-col md:flex-row bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-[#dd9e1e]/30">
            <div className="w-full md:w-1/2 lg:w-3/5 h-[300px] md:h-auto overflow-hidden relative">
              <div className="absolute top-4 left-4 z-10 bg-[#f4b301] text-[#5C4033] text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                {filteredPosts[0].category}
              </div>
              <img 
                src={filteredPosts[0].image} 
                alt={filteredPosts[0].title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="w-full md:w-1/2 lg:w-2/5 p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 font-semibold">
                <span className="flex items-center gap-1.5"><Calendar size={14} className="text-[#dd9e1e]"/> {filteredPosts[0].date}</span>
                <span className="flex items-center gap-1.5"><Clock size={14} className="text-[#dd9e1e]"/> {filteredPosts[0].readTime}</span>
              </div>
              
              <h2 className="text-3xl font-bold text-[#5C4033] mb-4 group-hover:text-[#dd9e1e] transition-colors leading-snug" style={{fontFamily:'Playfair Display, serif'}}>
                {filteredPosts[0].title}
              </h2>
              
              <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                {filteredPosts[0].excerpt}
              </p>
              
              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#dd9e1e] text-white flex items-center justify-center font-bold text-xs">
                    {filteredPosts[0].author[0]}
                  </div>
                  <span className="text-sm font-bold text-gray-800">{filteredPosts[0].author}</span>
                </div>
                
                <span className="text-[#dd9e1e] font-bold text-sm tracking-widest uppercase flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read Article <ArrowRight size={16}/>
                </span>
              </div>
            </div>
          </Link>
        </div>
        )}

        {/* Categories Bar */}
        <div className="flex items-center gap-3 overflow-x-auto pb-6 mb-8 border-b border-gray-100">
          <span className="text-sm font-bold text-[#5C4033] whitespace-nowrap mr-2">Filter by:</span>
          {['All', 'Health & Wellness', 'Education', 'Origins', 'Beauty', 'Recipes', 'Environment'].map(cat => (
            <button 
              id={`blog-filter-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              key={cat} 
              onClick={() => { setFilterCat(cat); setCurrentPage(1); }}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold transition-all hover:-translate-y-1 hover:shadow-md ${filterCat === cat ? 'bg-[#5C4033] text-white shadow-md' : 'bg-white text-gray-500 hover:bg-[#fefaf0] hover:text-[#dd9e1e] border border-gray-100'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Regular Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentPosts.length > 0 ? currentPosts.map(post => (
            <Link id={`blog-post-link-${post.id}`} href={`/blog/${post.id}`} key={post.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-[#dd9e1e]/20 flex flex-col h-full">
              <div className="h-60 overflow-hidden relative">
                <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm text-[#5C4033] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {post.category}
                </div>
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-3 font-medium">
                  <span className="flex items-center gap-1.5"><Calendar size={13} className="text-[#dd9e1e]"/> {post.date}</span>
                  <span className="flex items-center gap-1.5"><Clock size={13} className="text-[#dd9e1e]"/> {post.readTime}</span>
                </div>
                
                <h3 className="text-xl font-bold text-[#5C4033] mb-3 group-hover:text-[#dd9e1e] transition-colors leading-snug" style={{fontFamily:'Playfair Display, serif'}}>
                  {post.title}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between border-t border-gray-50 pt-4 mt-auto">
                  <span className="text-xs font-semibold text-gray-500">By {post.author}</span>
                  <span className="text-[#dd9e1e] font-bold text-xs tracking-widest uppercase flex items-center gap-1 group-hover:gap-1.5 transition-all">
                    Read <ArrowRight size={14}/>
                  </span>
                </div>
              </div>
            </Link>
          )) : (
            <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-20 text-gray-500">
              No articles found in this category.
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-16 flex items-center justify-center gap-2">
            <button 
              id="blog-pagination-prev"
              onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all hover:shadow-md ${currentPage === 1 ? 'border border-gray-200 text-gray-300 cursor-not-allowed' : 'border border-[#dd9e1e] text-[#dd9e1e] hover:bg-[#fefaf0] hover:-translate-y-1'}`}
            >
              {'<'}
            </button>
            
            {[...Array(totalPages)].map((_, i) => (
              <button
                id={`blog-pagination-${i + 1}`}
                key={i}
                onClick={() => handlePageChange(i + 1)}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all hover:-translate-y-1 hover:shadow-md ${currentPage === i + 1 ? 'bg-[#dd9e1e] text-white shadow-md' : 'text-gray-500 hover:bg-gray-100 hover:text-[#5C4033]'}`}
              >
                {i + 1}
              </button>
            ))}

            <button 
              id="blog-pagination-next"
              onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all hover:shadow-md ${currentPage === totalPages ? 'border border-gray-200 text-gray-300 cursor-not-allowed' : 'border border-[#dd9e1e] text-[#dd9e1e] hover:bg-[#fefaf0] hover:-translate-y-1'}`}
            >
              {'>'}
            </button>
          </div>
        )}

      </div>
    </div>
  )
}
