'use client'

import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { Mail, Lock, Building2, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'

/**
 * Signup form content component
 * Separated to handle useSearchParams properly
 */
function SignupFormContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const roleParam = searchParams.get('role') || 'buyer'
  
  const [role, setRole] = useState<'buyer' | 'supplier'>(roleParam as 'buyer' | 'supplier')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Basic validation
    if (!email || !password || !confirmPassword || !companyName) {
      setError('Please fill in all fields')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address')
      return
    }

    setLoading(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Save credentials to localStorage
      localStorage.setItem('userEmail', email)
      localStorage.setItem('userPassword', password)
      localStorage.setItem('userRole', role)
      localStorage.setItem('companyName', companyName)
      localStorage.setItem('isAuthenticated', 'true')
      
      // Small delay before redirect for better UX
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Redirect to dashboard
      router.push('/dashboard')
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FDFCF8] via-white to-[#F3F1E6] px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center mb-8 space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-[#0F3D39] to-[#4A6C6F] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">SC</span>
          </div>
          <span className="font-bold text-xl text-[#1A1A1A]">
            <span className="font-serif">Source</span>
            <span className="font-sans">Central</span>
          </span>
        </Link>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="p-8 border border-[#0F3D39]/10 bg-white/80 backdrop-blur-xl shadow-2xl">
            <div className="space-y-6">
              {/* Header */}
              <div className="text-center space-y-2">
                <h1 className="text-2xl font-bold text-[#1A1A1A]">Create Account</h1>
                <p className="text-[#4B5563] text-sm">Join SourceCentral to start sourcing</p>
              </div>

              {/* Role Selector */}
              <div className="grid grid-cols-2 gap-3">
                <motion.button
                  onClick={() => setRole('buyer')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    role === 'buyer'
                      ? 'border-[#0F3D39] bg-[#0F3D39]/5'
                      : 'border-[#0F3D39]/10 bg-white hover:border-[#0F3D39]/20'
                  }`}
                >
                  <div className="text-center space-y-1">
                    <Building2 className={`h-5 w-5 mx-auto ${role === 'buyer' ? 'text-[#0F3D39]' : 'text-[#4A6C6F]'}`} />
                    <p className="text-xs font-medium text-[#1A1A1A]">Buyer</p>
                  </div>
                </motion.button>
                <motion.button
                  onClick={() => setRole('supplier')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    role === 'supplier'
                      ? 'border-[#0F3D39] bg-[#0F3D39]/5'
                      : 'border-[#0F3D39]/10 bg-white hover:border-[#0F3D39]/20'
                  }`}
                >
                  <div className="text-center space-y-1">
                    <Building2 className={`h-5 w-5 mx-auto ${role === 'supplier' ? 'text-[#0F3D39]' : 'text-[#4A6C6F]'}`} />
                    <p className="text-xs font-medium text-[#1A1A1A]">Supplier</p>
                  </div>
                </motion.button>
              </div>

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-3 bg-red-50 border border-red-200 rounded-lg"
                >
                  <p className="text-sm text-red-700">{error}</p>
                </motion.div>
              )}

              {/* Form */}
              <form onSubmit={handleSignup} className="space-y-4">
                {/* Company Name */}
                <div className="space-y-2">
                  <Label htmlFor="company" className="text-sm font-medium text-[#1A1A1A]">
                    Company Name
                  </Label>
                  <Input
                    id="company"
                    type="text"
                    placeholder="Your company name"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    disabled={loading}
                    className="h-10 border-[#0F3D39]/20 focus:border-[#0F3D39] focus:ring-[#0F3D39]"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-[#1A1A1A]">
                    Email
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4A6C6F]" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={loading}
                      className="h-10 pl-10 border-[#0F3D39]/20 focus:border-[#0F3D39] focus:ring-[#0F3D39]"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium text-[#1A1A1A]">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4A6C6F]" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="At least 6 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={loading}
                      className="h-10 pl-10 border-[#0F3D39]/20 focus:border-[#0F3D39] focus:ring-[#0F3D39]"
                    />
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <Label htmlFor="confirm" className="text-sm font-medium text-[#1A1A1A]">
                    Confirm Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4A6C6F]" />
                    <Input
                      id="confirm"
                      type="password"
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      disabled={loading}
                      className="h-10 pl-10 border-[#0F3D39]/20 focus:border-[#0F3D39] focus:ring-[#0F3D39]"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full h-10 bg-[#0F3D39] hover:bg-[#0F3D39]/90 text-white font-medium"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creating Account...
                      </>
                    ) : (
                      'Create Account'
                    )}
                  </Button>
                </motion.div>
              </form>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#0F3D39]/10"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-[#4B5563]">Or continue with</span>
                </div>
              </div>

              {/* Google Signup */}
              <Button
                type="button"
                variant="outline"
                className="w-full h-10 border border-[#0F3D39]/20 text-[#1A1A1A]"
                disabled={loading}
              >
                <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Sign up with Google
              </Button>

              {/* Login Link */}
              <p className="text-center text-sm text-[#4B5563]">
                Already have an account?{' '}
                <Link href="/login" className="text-[#0F3D39] hover:underline font-medium">
                  Log in
                </Link>
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Footer Note */}
        <p className="text-center text-xs text-[#4B5563] mt-6">
          By signing up, you agree to our{' '}
          <Link href="/terms" className="hover:underline text-[#0F3D39]">
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link href="/privacy" className="hover:underline text-[#0F3D39]">
            Privacy Policy
          </Link>
        </p>
      </div>
    </div>
  )
}

/**
 * Signup page
 * Allows users to create new accounts as buyers or suppliers
 */
export default function SignupPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SignupFormContent />
    </Suspense>
  )
}
