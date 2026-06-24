'use client'
import { useState } from 'react'
import { Mail, Lock, ArrowRight, X, Loader2 } from 'lucide-react'
import { sendOTP, verifyOTP } from '@/lib/api'
import { useCart } from '@/lib/CartContext'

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
  const { login } = useCart()

  if (!isOpen) return null

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')
    try {
      await sendOTP({ email })
      setMessage('OTP sent! Check your email inbox.')
      setStep('verify')
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message || 'Failed to send OTP. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await verifyOTP({ email, otp_code: otp })
      // Store the JWT token
      localStorage.setItem('token', res.access || res.token || '')
      // Extract name from API response if available
      const name = res.user?.name || res.name || res.userName || ''
      // Update context (persists email + name to localStorage, sets isLoggedIn = true)
      login(email, name)
      setMessage('Logged in successfully!')
      setTimeout(() => {
        onClose()
      }, 800)
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message || 'Invalid OTP. Please try again.')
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

      {/* Modal */}
      <div className="relative bg-white rounded-3xl w-full max-w-[420px] overflow-hidden shadow-2xl animate-scale-in">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-800 rounded-full transition-colors"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="flex flex-col p-8 md:p-10 max-h-[90vh] overflow-y-auto">

          {/* Logo */}
          <div className="flex justify-center mb-8">
            <span className="text-3xl font-black text-[#5C4033] tracking-tighter" style={{ fontFamily: 'Playfair Display, serif' }}>
              R<span className="relative inline-block w-4 h-4 mx-0.5"><span className="absolute -top-3 -left-1 text-2xl transform -rotate-12">🐝</span></span>yal<span className="text-[#b26500]">.</span>
            </span>
          </div>

          {/* Heading */}
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-[#5C4033] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
              {step === 'identify' ? 'Welcome back' : 'Verify OTP'}
            </h1>
            <p className="text-gray-500 text-sm">
              {step === 'identify'
                ? 'Sign in with your email address'
                : `Enter the 6-digit code sent to ${email}`}
            </p>
          </div>

          {/* Alerts */}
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

          {step === 'identify' ? (
            /* ── Step 1: Email ── */
            <form className="space-y-4" onSubmit={handleSendOTP}>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 ml-1">Email Address</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    id="email-input"
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#dd9e1e] focus:bg-white transition-all text-sm font-medium"
                    autoFocus
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1.5 ml-1">We'll send a one-time password to this email</p>
              </div>

              <button
                type="submit"
                id="send-otp-btn"
                disabled={loading || !email.includes('@')}
                className="w-full bg-[#f4b301] hover:bg-[#dd9e1e] disabled:opacity-50 text-[#5C4033] font-bold rounded-xl py-3.5 mt-2 transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                {loading ? <Loader2 className="animate-spin" size={18} /> : <>Send OTP <ArrowRight size={16} /></>}
              </button>
            </form>
          ) : (
            /* ── Step 2: OTP ── */
            <form className="space-y-4" onSubmit={handleVerifyOTP}>
              {/* Email summary */}
              <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-100 rounded-xl">
                <Mail size={16} className="text-[#b26500]" />
                <span className="text-sm text-[#5C4033] font-medium">{email}</span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 ml-1">OTP Code</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    id="otp-input"
                    type="text"
                    required
                    value={otp}
                    onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="• • • • • •"
                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#dd9e1e] focus:bg-white transition-all text-sm font-medium tracking-[0.5em] text-center"
                    maxLength={6}
                    inputMode="numeric"
                    autoFocus
                  />
                </div>
              </div>

              <button
                type="submit"
                id="verify-otp-btn"
                disabled={loading || otp.length < 6}
                className="w-full bg-[#f4b301] hover:bg-[#dd9e1e] disabled:opacity-50 text-[#5C4033] font-bold rounded-xl py-3.5 mt-2 transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                {loading ? <Loader2 className="animate-spin" size={18} /> : <>Verify &amp; Login <ArrowRight size={16} /></>}
              </button>

              <button
                type="button"
                onClick={() => { setStep('identify'); setOtp(''); setError(''); setMessage('') }}
                className="w-full text-center text-sm text-[#b26500] hover:text-[#dd9e1e] font-bold transition-colors mt-1"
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
