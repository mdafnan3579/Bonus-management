"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Award, Building, ArrowLeft, Eye, EyeOff, Users, TrendingUp, Shield } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/components/auth-context"
import { useRouter } from "next/navigation"

export default function SignupPage() {
  const [signupForm, setSignupForm] = useState({
    name: "",
    email: "",
    company: "",
    password: "",
    confirmPassword: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()
  const { signup } = useAuth()
  const router = useRouter()

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Validate empty fields
    if (
      !signupForm.name.trim() ||
      !signupForm.email.trim() ||
      !signupForm.company.trim() ||
      !signupForm.password.trim() ||
      !signupForm.confirmPassword.trim()
    ) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Please fill in all fields",
      })
      setIsLoading(false)
      return
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(signupForm.email)) {
      toast({
        variant: "destructive",
        title: "Invalid Email",
        description: "Please enter a valid email address",
      })
      setIsLoading(false)
      return
    }

    // Validate password length
    if (signupForm.password.length < 6) {
      toast({
        variant: "destructive",
        title: "Weak Password",
        description: "Password must be at least 6 characters long",
      })
      setIsLoading(false)
      return
    }

    // Validate password match
    if (signupForm.password !== signupForm.confirmPassword) {
      toast({
        variant: "destructive",
        title: "Password Mismatch",
        description: "Passwords do not match",
      })
      setIsLoading(false)
      return
    }

    try {
      const success = await signup(signupForm.name, signupForm.email, signupForm.company, signupForm.password)
      if (success) {
        toast({
          title: "Account Created!",
          description: "Welcome to BonusFlow! Your account has been successfully created.",
        })
        router.push("/dashboard")
      } else {
        toast({
          variant: "destructive",
          title: "Signup Failed",
          description: "Unable to create account. Please try again.",
        })
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Signup Error",
        description: "An unexpected error occurred. Please try again.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/30 to-violet-50/50 flex items-center justify-center p-4">
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
        {/* Left side - 65% on desktop */}
        <motion.div
          className="lg:col-span-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-2xl shadow-purple-100/50">
            <CardHeader className="space-y-6 pb-8">
              <div className="flex items-center justify-between">
                <Link
                  href="/"
                  className="flex items-center text-slate-500 hover:text-purple-600 transition-colors group"
                >
                  <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                  Back to Home
                </Link>
              </div>

              <div className="text-center space-y-4">
                <motion.div
                  className="flex justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                >
                  <div className="p-4 bg-gradient-to-br from-purple-500 to-violet-600 rounded-2xl shadow-lg">
                    <Award className="h-10 w-10 text-white" />
                  </div>
                </motion.div>
                <div>
                  <CardTitle className="text-4xl font-bold text-slate-800 mb-2">Join BonusFlow</CardTitle>
                  <CardDescription className="text-lg text-slate-600">
                    Create your account and revolutionize bonus management
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-8 px-8 pb-8">
              <form onSubmit={handleSignup} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div
                    className="space-y-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Label htmlFor="name" className="text-slate-700 font-medium text-sm">
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={signupForm.name}
                      onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
                      className="h-12 border-slate-200 focus:border-purple-400 focus:ring-purple-400/20 rounded-xl text-base"
                      disabled={isLoading}
                    />
                  </motion.div>

                  <motion.div
                    className="space-y-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Label htmlFor="company" className="text-slate-700 font-medium text-sm">
                      Company Name
                    </Label>
                    <Input
                      id="company"
                      type="text"
                      placeholder="Enter your company name"
                      value={signupForm.company}
                      onChange={(e) => setSignupForm({ ...signupForm, company: e.target.value })}
                      className="h-12 border-slate-200 focus:border-purple-400 focus:ring-purple-400/20 rounded-xl text-base"
                      disabled={isLoading}
                    />
                  </motion.div>
                </div>

                <motion.div
                  className="space-y-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Label htmlFor="email" className="text-slate-700 font-medium text-sm">
                    Work Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your work email"
                    value={signupForm.email}
                    onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                    className="h-12 border-slate-200 focus:border-purple-400 focus:ring-purple-400/20 rounded-xl text-base"
                    disabled={isLoading}
                  />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div
                    className="space-y-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <Label htmlFor="password" className="text-slate-700 font-medium text-sm">
                      Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a secure password"
                        value={signupForm.password}
                        onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                        className="h-12 border-slate-200 focus:border-purple-400 focus:ring-purple-400/20 rounded-xl text-base pr-12"
                        disabled={isLoading}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 hover:bg-purple-50"
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={isLoading}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 text-slate-500" />
                        ) : (
                          <Eye className="h-4 w-4 text-slate-500" />
                        )}
                      </Button>
                    </div>
                  </motion.div>

                  <motion.div
                    className="space-y-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <Label htmlFor="confirmPassword" className="text-slate-700 font-medium text-sm">
                      Confirm Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm your password"
                        value={signupForm.confirmPassword}
                        onChange={(e) => setSignupForm({ ...signupForm, confirmPassword: e.target.value })}
                        className="h-12 border-slate-200 focus:border-purple-400 focus:ring-purple-400/20 rounded-xl text-base pr-12"
                        disabled={isLoading}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 hover:bg-purple-50"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        disabled={isLoading}
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-4 w-4 text-slate-500" />
                        ) : (
                          <Eye className="h-4 w-4 text-slate-500" />
                        )}
                      </Button>
                    </div>
                  </motion.div>
                </div>

                <motion.div
                  className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <input
                    type="checkbox"
                    id="terms"
                    className="mt-1 rounded border-slate-300 text-purple-600 focus:ring-purple-500 focus:ring-offset-0"
                    required
                  />
                  <Label htmlFor="terms" className="text-sm text-slate-600 leading-relaxed">
                    I agree to BonusFlow's{" "}
                    <Link href="#" className="text-purple-600 hover:text-purple-700 font-medium">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link href="#" className="text-purple-600 hover:text-purple-700 font-medium">
                      Privacy Policy
                    </Link>
                  </Label>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
                  <Button
                    type="submit"
                    className="w-full h-14 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center space-x-2">
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                        <span>Creating your account...</span>
                      </div>
                    ) : (
                      "Create Account"
                    )}
                  </Button>
                </motion.div>
              </form>

              <motion.div
                className="text-center pt-6 border-t border-slate-100"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.0 }}
              >
                <p className="text-slate-600">
                  Already have an account?{" "}
                  <Link href="/login" className="text-purple-600 hover:text-purple-700 font-semibold hover:underline">
                    Sign in here
                  </Link>
                </p>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Right side - 35% on desktop */}
        <motion.div
          className="hidden lg:block lg:col-span-2"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="space-y-8">
            {/* Welcome Card */}
            <div className="bg-gradient-to-br from-purple-500/10 to-violet-500/10 backdrop-blur-sm rounded-3xl p-8 border border-purple-100/50">
              <div className="text-center space-y-6">
                <motion.div
                  className="flex justify-center"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                >
                  <div className="p-4 bg-gradient-to-br from-purple-500 to-violet-600 rounded-2xl shadow-lg">
                    <Building className="h-12 w-12 text-white" />
                  </div>
                </motion.div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-3">Start Your Free Trial</h3>
                  <p className="text-slate-600 leading-relaxed">
                    14 days free access to all premium features. No credit card required.
                  </p>
                </div>
              </div>
            </div>

            {/* Features List */}
            <div className="space-y-4">
              {[
                { icon: TrendingUp, text: "Weather-integrated bonus calculations", delay: 0.1 },
                { icon: Users, text: "Advanced team performance analytics", delay: 0.2 },
                { icon: Shield, text: "Enterprise-grade security & compliance", delay: 0.3 },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-4 bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + feature.delay }}
                >
                  <div className="p-2 bg-gradient-to-br from-purple-100 to-violet-100 rounded-xl">
                    <feature.icon className="h-5 w-5 text-purple-600" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">{feature.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 text-center border border-slate-100">
                <div className="text-2xl font-bold text-purple-600">500+</div>
                <div className="text-xs text-slate-600">Companies Trust Us</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 text-center border border-slate-100">
                <div className="text-2xl font-bold text-purple-600">99.9%</div>
                <div className="text-xs text-slate-600">Uptime Guarantee</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
