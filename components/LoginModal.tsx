'use client'
import { useState } from 'react'
import { Mail, Lock, ArrowRight, X, Loader2 } from 'lucide-react'
import { sendOTP, verifyOTP } from '@/lib/api'

interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [step, setStep] = useState<'identify' | 'verify'>('identify')
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  if (!isOpen) return null

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')
    try {
      const res = await sendOTP({ email })
      setMessage(res.message || 'OTP sent successfully!')
      setStep('verify')
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to send OTP. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await verifyOTP({ 
        email, 
        otp_code: otp 
      })
      
      // Save token to local storage
      localStorage.setItem('token', res.access)
      setMessage('Logged in successfully!')
      
      // Close modal after a short delay
      setTimeout(() => {
        onClose()
        // Reload page to update UI state (auth token etc)
        window.location.reload()
      }, 1500)
    } catch (err: any) {
      setError(err.response?.data?.error || 'Invalid OTP. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-3xl w-full max-w-[450px] flex overflow-hidden shadow-2xl animate-scale-in">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-800 rounded-full transition-colors"
        >
          <X size={20} />
        </button>

        {/* Panel - Form Only */}
        <div className="flex-1 flex flex-col p-8 md:p-10 w-full max-h-[90vh] overflow-y-auto">
          
          <div className="flex justify-center mb-8">
            <span className="text-3xl font-black text-[#5C4033] tracking-tighter" style={{fontFamily:'Playfair Display, serif'}}>
              R<span className="relative inline-block w-4 h-4 mx-0.5"><span className="absolute -top-3 -left-1 text-2xl transform -rotate-12">🐝</span></span>yal<span className="text-[#b26500]">.</span>
            </span>
          </div>

          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-[#5C4033] mb-2" style={{fontFamily:'Playfair Display, serif'}}>
              {step === 'identify' ? 'Welcome back' : 'Verify OTP'}
            </h1>
            <p className="text-gray-500 text-sm">
              {step === 'identify' 
                ? 'Sign in with your email to access your orders' 
                : `Enter the 6-digit code sent to ${email}`}
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl text-center">
              {error}
            </div>
          )}

          {message && (
            <div className="mb-4 p-3 bg-green-50 border border-green-100 text-green-600 text-sm rounded-xl text-center">
              {message}
            </div>
          )}

          {/* Form */}
          {step === 'identify' ? (
            <form className="space-y-4" onSubmit={handleSendOTP}>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"/>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address" 
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#dd9e1e] focus:bg-white transition-all text-sm font-medium"
                />
              </div>

              <button 
                type="submit" 
                disabled={loading || !email}
                className="w-full bg-[#f4b301] hover:bg-[#dd9e1e] disabled:opacity-50 text-[#5C4033] font-bold rounded-xl py-3.5 mt-4 transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                {loading ? <Loader2 className="animate-spin" size={18}/> : <>Send OTP <ArrowRight size={16}/></>}
              </button>
            </form>
          ) : (
            <form className="space-y-4" onSubmit={handleVerifyOTP}>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"/>
                <input 
                  type="text" 
                  required 
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit OTP" 
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#dd9e1e] focus:bg-white transition-all text-sm font-medium tracking-[0.5em] text-center"
                  maxLength={6}
                />
              </div>

              <button 
                type="submit" 
                disabled={loading || otp.length < 6}
                className="w-full bg-[#f4b301] hover:bg-[#dd9e1e] disabled:opacity-50 text-[#5C4033] font-bold rounded-xl py-3.5 mt-4 transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                {loading ? <Loader2 className="animate-spin" size={18}/> : <>Verify & Login <ArrowRight size={16}/></>}
              </button>
              
              <button 
                type="button" 
                onClick={() => setStep('identify')}
                className="w-full text-center text-sm text-[#b26500] hover:text-[#dd9e1e] font-bold transition-colors mt-2"
              >
                Change Email
              </button>
            </form>
          )}

        </div>
      </div>
    </div>
  )
}
