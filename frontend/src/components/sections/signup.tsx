import React, { useState, useEffect } from 'react'
import Link from "next/link"
import { useRouter } from "next/navigation"
import psgTechLogo from './assets/college.jpeg'

export default function SignUp() {
  const navigate = useRouter()

  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
//   const [feedback, setFeedback] = useState({ type: '', message: '' })
//   const [timeLeft, setTimeLeft] = useState({ d: 0, h: 0, m: 0, s: 0 })

//   useEffect(() => {
//     const eventDate = new Date('2026-02-07T09:00:00+05:30')
//     const interval = setInterval(() => {
//       const now = new Date()
//       const diff = eventDate.getTime() - now.getTime()
//       if (diff > 0) {
//         setTimeLeft({
//           d: Math.floor(diff / (1000 * 60 * 60 * 24)),
//           h: Math.floor((diff / (1000 * 60 * 60)) % 24),
//           m: Math.floor((diff / 1000 / 60) % 60),
//           s: Math.floor((diff / 1000) % 60),
//         })
//       } else {
//         clearInterval(interval)
//       }
//     }, 1000)
//     return () => clearInterval(interval)
//   }, [])

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setFeedback({ type: '', message: '' })
    if (!email) {
      setFeedback({ type: 'error', message: 'Please enter your email.' })
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (res.ok) {
        setFeedback({ type: 'success', message: 'OTP sent! Check your inbox.' })
        setStep(2)
      } else {
        setFeedback({ type: 'error', message: data.message || 'Failed to send OTP.' })
      }
    } catch (err) {
      console.error(err)
      setFeedback({ type: 'error', message: 'Server error. Check console.' })
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setFeedback({ type: '', message: '' })
    if (!otp || !password) {
      setFeedback({ type: 'error', message: 'Please fill in all fields.' })
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, password }),
      })
      const data = await res.json()
      if (res.ok) {
        setFeedback({ type: 'success', message: 'Account created! Redirecting...' })
        setTimeout(() => navigate.push('/signin'), 1500)
      } else {
        setFeedback({ type: 'error', message: data.message || 'Registration failed.' })
      }
    } catch (err) {
      console.error(err)
      setFeedback({ type: 'error', message: 'Server error.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white flex flex-col items-center justify-center px-4 relative">
      {/* Header */}
      <nav className="absolute top-0 w-full flex items-center justify-between px-6 py-4 bg-black bg-opacity-60 backdrop-blur-md z-50">
        <div className="flex items-center gap-4">
          <img src={psgTechLogo} alt="PSG Logo" className="h-10 rounded" />
          <div>
            <h1 className="text-lg font-bold">PSG College of Technology</h1>
            <p className="text-sm text-blue-300">AI4Dev '26 Hackathon</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm">Feb 07 • 2026</div>
          <div className="text-xs text-blue-400">{timeLeft.d}d : {timeLeft.h}h : {timeLeft.m}m : {timeLeft.s}s</div>
        </div>
        <Link to="/" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-sm font-semibold">Home</Link>
      </nav>

      {/* Auth Card */}
      <div className="w-full max-w-md bg-gray-900 bg-opacity-80 rounded-lg shadow-lg p-6 mt-20">
        <h2 className="text-2xl font-bold text-center mb-2">Create Account</h2>
        <p className="text-center text-gray-400 mb-4">
          {step === 1 ? 'Register with your email.' : `Enter OTP sent to ${email}`}
        </p>

        {feedback.message && (
          <div className={`mb-4 p-3 rounded text-center ${feedback.type === 'error' ? 'bg-red-900 text-red-300' : 'bg-blue-900 text-blue-300'}`}>
            {feedback.message}
          </div>
        )}

        {step === 1 ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Email ID</label>
              <input
                type="email"
                className="w-full px-4 py-2 bg-gray-800 border border-blue-500 rounded focus:outline-none"
                placeholder="student@psgtech.ac.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                required
              />
            </div>
            <button type="submit" className="w-full py-2 bg-blue-600 hover:bg-blue-700 rounded font-semibold" disabled={loading}>
              {loading ? 'Sending OTP...' : 'Send Verification Code'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Enter OTP</label>
              <input
                type="text"
                className="w-full px-4 py-2 bg-gray-800 border border-blue-500 rounded focus:outline-none"
                placeholder="123456"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
                disabled={loading}
                required
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Create Password</label>
              <input
                type="password"
                className="w-full px-4 py-2 bg-gray-800 border border-blue-500 rounded focus:outline-none"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                required
              />
            </div>
            <button type="submit" className="w-full py-2 bg-blue-600 hover:bg-blue-700 rounded font-semibold" disabled={loading}>
              {loading ? 'Verifying...' : 'Complete Registration'}
            </button>
            <button type="button" onClick={() => setStep(1)} className="w-full text-sm text-gray-400 underline mt-2">
              Change Email
            </button>
          </form>
        )}

        <div className="mt-6 text-center text-sm text-gray-400">
          Already have an account? <Link to="/signin" className="text-blue-400 underline">Sign In</Link>
        </div>
      </div>
    </div>
  )
}
