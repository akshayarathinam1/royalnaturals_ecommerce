import Link from 'next/link'
export default function Footer() {
  return (
    <footer className="bg-black text-white mt-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4 group cursor-pointer inline-flex">
              <span className="text-3xl group-hover:scale-110 transition-transform duration-300">🍯</span>
              <span className="text-2xl font-bold tracking-tight">Royal <span className="text-[#dd9e1e]">Naturals</span></span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">Pure, natural honey sourced directly from trusted beekeepers across India. No additives. No preservatives.</p>
          </div>
          <div>
            <h4 className="font-bold text-[#dd9e1e] mb-4 uppercase text-sm tracking-widest">Shop</h4>
            <div className="flex flex-col gap-3 text-sm text-gray-400">
              {['All Products','Raw Honey','Wild Honey','Premium Collection','Gifting'].map(l=><Link key={l} href="/products" className="hover:text-[#dd9e1e] hover:translate-x-1 transition-all duration-300 w-fit">{l}</Link>)}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-[#dd9e1e] mb-4 uppercase text-sm tracking-widest">Help</h4>
            <div className="flex flex-col gap-3 text-sm text-gray-400">
              {['My Orders','Track Order','Returns','FAQ','Contact Us'].map(l=><Link key={l} href="/" className="hover:text-[#dd9e1e] hover:translate-x-1 transition-all duration-300 w-fit">{l}</Link>)}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-[#dd9e1e] mb-4 uppercase text-sm tracking-widest">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">Join our hive for exclusive offers and pure honey recipes.</p>
            <div className="flex gap-2">
              <input placeholder="Your email address" className="flex-1 bg-white/5 rounded-full px-4 py-2.5 text-sm outline-none border border-white/10 focus:border-[#dd9e1e] focus:bg-white/10 transition-all duration-300 text-white placeholder-gray-500"/>
              <button className="bg-gradient-to-r from-[#dd9e1e] to-[#b26500] hover:from-[#b26500] hover:to-[#965500] text-white px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 shadow-md hover:shadow-lg active:scale-95">Join</button>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <span>© 2025 Royal Naturals. All rights reserved.</span>
          <div className="flex gap-6 mt-4 md:mt-0">
            {['Privacy Policy','Terms of Service','Shipping'].map(l=><Link key={l} href="/" className="hover:text-[#dd9e1e] transition-colors">{l}</Link>)}
          </div>
        </div>
      </div>
    </footer>
  )
}
