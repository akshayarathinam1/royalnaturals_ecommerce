'use client'

import React from 'react'
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react'

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-[#fdfbf3]">
      
      {/* Header */}
      <div className="relative pt-24 pb-20 overflow-hidden bg-[#5C4033] border-b border-[#dd9e1e]/10">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <img src="/about/about_banner.png" alt="Contact Us Header" className="absolute inset-0 w-full h-full object-cover z-0 opacity-80" />
        
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-20 text-center text-white">
          <p className="text-[#f4b301] font-bold text-sm uppercase tracking-widest mb-4 drop-shadow-md">Get in Touch</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 drop-shadow-xl" style={{fontFamily:'Playfair Display, serif'}}>
            Contact Us
          </h1>
          <p className="text-gray-200 max-w-xl mx-auto text-lg font-medium drop-shadow-md">
            We'd love to hear from you. Whether you have a question about our honey, pricing, or anything else, our team is ready to answer all your questions.
          </p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-20">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Contact Information */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <h2 className="text-3xl font-bold text-[#5C4033] mb-4" style={{fontFamily:'Playfair Display, serif'}}>Let's Connect</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8 border-l-4 border-[#dd9e1e] pl-4">
                Have a sweet idea? Need help with an order? Drop us a line and one of our hive experts will buzz back to you shortly.
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  icon: <MapPin size={24} />,
                  title: 'Our Apiary & HQ',
                  content: 'Valley of Flowers, Route 42\nHimalayas, Uttarakhand 246443',
                },
                {
                  icon: <Phone size={24} />,
                  title: 'Call Us',
                  content: '+(406) 555-0120\nSupport: Mon - Fri, 9am - 6pm',
                },
                {
                  icon: <Mail size={24} />,
                  title: 'Email Us',
                  content: 'hello@royalnaturals.com\norders@royalnaturals.com',
                },
                {
                  icon: <Clock size={24} />,
                  title: 'Store Hours',
                  content: 'Monday - Friday: 9am to 8pm\nSaturday: 10am to 6pm\nSunday: Closed',
                }
              ].map((item, index) => (
                <div key={index} className="flex gap-6 items-start group">
                  <div className="w-14 h-14 rounded-full bg-[#fefaf0] border border-[#dd9e1e]/20 text-[#dd9e1e] flex items-center justify-center flex-shrink-0 group-hover:bg-[#dd9e1e] group-hover:text-white transition-colors duration-300 shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#5C4033] mb-2 font-serif">{item.title}</h3>
                    <p className="text-gray-600 whitespace-pre-line leading-relaxed">
                      {item.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>



          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-[#dd9e1e]/5 border border-[#dd9e1e]/10 relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#f4b301]/5 rounded-full blur-[80px] pointer-events-none" />
              <div className="absolute -bottom-10 -right-10 text-[120px] opacity-[0.03] rotate-12 pointer-events-none">🍯</div>

              <h3 className="text-2xl font-bold text-[#5C4033] mb-8 font-serif relative z-10">Send us a Message</h3>
              
              <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="contact-first-name" className="text-sm font-bold text-[#5C4033] uppercase tracking-widest">First Name</label>
                    <input 
                      id="contact-first-name"
                      type="text" 
                      placeholder="John" 
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:bg-white focus:border-[#dd9e1e] focus:ring-4 focus:ring-[#dd9e1e]/10 transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="contact-last-name" className="text-sm font-bold text-[#5C4033] uppercase tracking-widest">Last Name</label>
                    <input 
                      id="contact-last-name"
                      type="text" 
                      placeholder="Doe" 
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:bg-white focus:border-[#dd9e1e] focus:ring-4 focus:ring-[#dd9e1e]/10 transition-all font-medium"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="contact-email" className="text-sm font-bold text-[#5C4033] uppercase tracking-widest">Email Address</label>
                    <input 
                      id="contact-email"
                      type="email" 
                      placeholder="john@example.com" 
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:bg-white focus:border-[#dd9e1e] focus:ring-4 focus:ring-[#dd9e1e]/10 transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="contact-phone" className="text-sm font-bold text-[#5C4033] uppercase tracking-widest">Phone Number</label>
                    <input 
                      id="contact-phone"
                      type="tel" 
                      placeholder="+1 (555) 000-0000" 
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:bg-white focus:border-[#dd9e1e] focus:ring-4 focus:ring-[#dd9e1e]/10 transition-all font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-subject" className="text-sm font-bold text-[#5C4033] uppercase tracking-widest">Subject</label>
                  <input 
                    id="contact-subject"
                    type="text" 
                    placeholder="Subject of your message" 
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:bg-white focus:border-[#dd9e1e] focus:ring-4 focus:ring-[#dd9e1e]/10 transition-all font-medium"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-message" className="text-sm font-bold text-[#5C4033] uppercase tracking-widest">Your Message</label>
                  <textarea 
                    id="contact-message"
                    rows={5}
                    placeholder="How can we help you?" 
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:bg-white focus:border-[#dd9e1e] focus:ring-4 focus:ring-[#dd9e1e]/10 transition-all font-medium resize-none"
                  ></textarea>
                </div>

                <button type="submit" id="contact-submit" className="w-full bg-[#5C4033] hover:bg-[#734c38] text-white font-bold py-4 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group mt-4">
                  {isSubmitted ? 'Message Sent!' : (
                    <>Send Message <Send size={18} className="group-hover:translate-x-1 transition-transform"/></>
                  )}
                </button>
                
              </form>
            </div>
          </div>

        </div>
      </div>
      
      {/* Newsletter Strip */}
      <div className="bg-[#5C4033] py-16 text-center px-4">
        <h2 className="text-3xl font-bold text-white mb-4 font-serif">Join the Hive</h2>
        <p className="text-gray-300 max-w-lg mx-auto mb-8">
          Subscribe to our newsletter for exclusive offers, pure honey recipes, and the latest news from our apiaries.
        </p>
        <div className="max-w-md mx-auto flex gap-2">
          <input 
            id="newsletter-email"
            type="email" 
            placeholder="Enter your email" 
            className="flex-1 px-5 py-3.5 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#f4b301] font-medium text-black"
          />
          <button id="newsletter-submit" className="bg-[#f4b301] hover:bg-[#dd9e1e] hover:-translate-y-1 hover:shadow-lg text-[#5C4033] font-bold px-6 py-3.5 rounded-xl transition-all duration-300 whitespace-nowrap">
            Subscribe
          </button>
        </div>
      </div>

    </div>
  )
}
