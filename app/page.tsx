"use client"

import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  LayoutDashboard,
  BarChart,
  Users,
  Cloud,
  Shield,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Award,
  Zap,
  CheckCircle,
  ArrowRight,
  Star,
  Menu,
  X,
} from "lucide-react"
import { motion } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import Image from "next/image"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
}

function LineGraph({ color = "#8b5cf6" }: { color?: string }) {
  return (
    <div className="w-full h-full flex items-center justify-center bg-purple-50 rounded-lg p-2 border border-purple-200">
      <svg
        className="w-full h-full"
        viewBox="0 0 100 50"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 40 C 10 20, 20 30, 30 10 C 40 0, 50 20, 60 10 C 70 0, 80 30, 90 20 C 100 10"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

function FeatureIconWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-purple-50 border border-purple-100">
      {children}
    </div>
  )
}

function AnimatedText({ text, className = "" }: { text: string; className?: string }) {
  const lines = text.split("\n")

  return (
    <div className={className}>
      {lines.map((line, lineIndex) => (
        <div key={lineIndex} className="flex justify-center">
          {Array.from(line).map((letter, letterIndex) => (
            <motion.span
              key={letterIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: lineIndex * 0.3 + letterIndex * 0.05,
                type: "spring",
                damping: 12,
                stiffness: 100,
              }}
              className="inline-block"
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </div>
      ))}
    </div>
  )
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-200/50" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6 lg:px-8 py-4">
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center space-x-3"
        >
          <Link href="/" className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-purple-600 to-violet-600 rounded-xl shadow-lg">
              <Award className="h-8 w-8 text-white" />
            </div>
            <div>
              <span className={`text-xl font-bold transition-colors ${scrolled ? "text-slate-800" : "text-white"}`}>
                BonusFlow
              </span>
              <p
                className={`text-sm hidden md:block transition-colors ${
                  scrolled ? "text-slate-600" : "text-purple-100"
                }`}
              >
                Smart Bonus Management
              </p>
            </div>
          </Link>
        </motion.div>

        <div className="hidden md:flex items-center space-x-8">
          {["Home", "Features", "Analytics", "Demo", "Contact"].map((item, index) => (
            <motion.div
              key={item}
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <Link
                href="#"
                className={`font-medium transition-colors relative group ${
                  scrolled ? "text-slate-700 hover:text-purple-600" : "text-white hover:text-purple-200"
                }`}
              >
                {item}
                <span
                  className={`absolute bottom-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300 ${
                    scrolled ? "bg-purple-600" : "bg-white"
                  }`}
                ></span>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center space-x-4"
        >
          <Button
            variant="ghost"
            asChild
            className={`hidden md:inline-flex font-medium transition-colors ${
              scrolled
                ? "text-slate-700 hover:text-purple-600 hover:bg-purple-50"
                : "text-white hover:text-purple-200 hover:bg-white/10"
            }`}
          >
            <Link href="/login">Login</Link>
          </Button>
          <Button
            asChild
            className={`font-semibold rounded-full px-6 py-2 transition-all duration-200 hover:scale-105 ${
              scrolled
                ? "bg-gradient-to-r from-purple-600 to-violet-600 text-white hover:from-purple-700 hover:to-violet-700 shadow-lg"
                : "bg-white text-purple-600 hover:bg-purple-50 shadow-lg"
            }`}
          >
            <Link href="/dashboard">Get Started</Link>
          </Button>
        </motion.div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="sm"
          className={`md:hidden transition-colors ${scrolled ? "text-slate-700" : "text-white"}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-b border-slate-200/50 shadow-lg md:hidden"
          >
            <div className="p-4 space-y-4">
              {["Home", "Features", "Analytics", "Demo", "Contact"].map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="block text-slate-700 hover:text-purple-600 transition-colors py-2 font-medium"
                >
                  {item}
                </Link>
              ))}
              <div className="pt-4 border-t border-slate-200 space-y-2">
                <Button
                  variant="ghost"
                  asChild
                  className="w-full justify-start text-slate-700 hover:text-purple-600 hover:bg-purple-50"
                >
                  <Link href="/login">Login</Link>
                </Button>
                <Button
                  asChild
                  className="w-full bg-gradient-to-r from-purple-600 to-violet-600 text-white hover:from-purple-700 hover:to-violet-700"
                >
                  <Link href="/dashboard">Get Started</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}

function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-gradient-to-r from-purple-600 to-violet-700 text-white py-12 md:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
        {/* Company Info */}
        <div className="flex flex-col items-start">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center space-x-2 mb-4 md:mb-4"
          >
            <div className="p-2 bg-white/10 rounded-xl">
              <Award className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold">BonusFlow</span>
              <p className="text-purple-200 text-sm">Smart Bonus Management</p>
            </div>
          </motion.div>
          <motion.p
            initial={{ y: 10, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-purple-100 text-sm leading-relaxed"
          >
            Revolutionizing employee compensation with weather-integrated bonus calculations and advanced analytics.
          </motion.p>
        </div>

        {/* Product Links */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-lg font-semibold mb-4">Product</h3>
          <ul className="space-y-2 text-purple-100 text-sm">
            {["Features", "Analytics", "Integrations", "Demo"].map((item) => (
              <motion.li key={item} whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                <Link href="#" className="hover:text-white transition-colors flex items-center">
                  <span className="w-1 h-1 bg-purple-300 rounded-full mr-2"></span>
                  {item}
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Company Links */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-lg font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-purple-100 text-sm">
            {["About Us", "Careers", "Blog", "Contact"].map((item) => (
              <motion.li key={item} whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                <Link href="#" className="hover:text-white transition-colors flex items-center">
                  <span className="w-1 h-1 bg-purple-300 rounded-full mr-2"></span>
                  {item}
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Legal & Social Media */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="md:col-span-2 lg:col-span-1"
        >
          <h3 className="text-lg font-semibold mb-4">Legal</h3>
          <ul className="space-y-2 text-purple-100 text-sm mb-6">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <motion.li key={item} whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                <Link href="#" className="hover:text-white transition-colors flex items-center">
                  <span className="w-1 h-1 bg-purple-300 rounded-full mr-2"></span>
                  {item}
                </Link>
              </motion.li>
            ))}
          </ul>
          <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
          <div className="flex space-x-4">
            {[
              { icon: Facebook, label: "Facebook" },
              { icon: Twitter, label: "Twitter" },
              { icon: Linkedin, label: "LinkedIn" },
              { icon: Instagram, label: "Instagram" },
            ].map((social, index) => (
              <motion.div
                key={social.label}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + index * 0.1, type: "spring" }}
                whileHover={{ y: -3 }}
              >
                <Link href="#" className="text-purple-100 hover:text-white transition-colors" aria-label={social.label}>
                  <social.icon className="w-6 h-6" />
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Copyright */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8 }}
        className="mt-12 pt-8 border-t border-purple-700 text-center text-purple-200 text-sm"
      >
        &copy; {new Date().getFullYear()} BonusFlow. All rights reserved.
      </motion.div>
    </motion.footer>
  )
}

export default function LandingPage() {
  const featuresRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (featuresRef.current) {
      observer.observe(featuresRef.current)
    }

    return () => {
      if (featuresRef.current) {
        observer.unobserve(featuresRef.current)
      }
    }
  }, [])

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero section with gradient background */}
      <div className="relative w-full bg-gradient-to-r from-purple-600 to-violet-700">
        <Navbar />
        {/* Hero content */}
        <div className="relative z-10 mt-10 flex flex-col items-center justify-center text-center px-4 md:px-8 lg:px-12 py-12 md:py-16 lg:py-20 pt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white mt-10 text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight max-w-4xl mb-4 md:mb-6"
          >
            <AnimatedText text={"Smart Bonus Management\nPowered by Weather\nAnalytics"} />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-white text-base md:text-lg lg:text-xl max-w-3xl mb-8 md:mb-10 opacity-90 leading-relaxed"
          >
            Transform your employee compensation with our innovative system that calculates bonuses based on weather
            patterns, team performance, and advanced analytics for fair and transparent rewards.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-8"
          >
            <Button
              asChild
              className="bg-white text-purple-600 hover:bg-purple-50 rounded-full px-6 py-3 md:px-8 md:py-3 text-base md:text-lg font-semibold hover:scale-105 transition-transform"
            >
              <Link href="/dashboard">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-purple-600 rounded-full px-6 py-3 md:px-8 md:py-3 text-base md:text-lg font-semibold hover:scale-105 transition-transform"
            >
              <Link href="/login">Watch Demo</Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex items-center justify-center space-x-8 text-sm text-purple-100"
          >
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-400" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-400" />
              <span>14-day free trial</span>
            </div>
          </motion.div>
        </div>

        {/* Dashboard preview image */}
        <div className="relative w-full px-4 md:px-8 lg:px-12 pb-16 md:pb-20 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="relative w-full max-w-6xl mx-auto aspect-[16/9] rounded-xl overflow-hidden shadow-2xl border border-purple-300/20 bg-white/10 backdrop-blur-sm z-20"
          >
            <div className="w-full h-full bg-gradient-to-br from-purple-100 to-violet-100 flex items-center justify-center">
              <div className="text-center space-y-4">
                <Image src='/dash.png' alt="abcd" fill />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* White background section with features */}
      <div className="relative w-full bg-white -mt-48 md:-mt-60 lg:-mt-72 pt-56 md:pt-72 lg:pt-80 pb-16 md:pb-24 lg:pb-32 flex-grow">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
          {/* Stats Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="py-12 md:py-16 bg-purple-50/50 rounded-2xl mb-16"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              {[
                { value: "500+", label: "Companies Trust Us" },
                { value: "50K+", label: "Employees Managed" },
                { value: "$2M+", label: "Bonuses Calculated" },
                { value: "99.9%", label: "Uptime Guarantee" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="text-4xl font-bold text-purple-600">{stat.value}</div>
                  <div className="text-slate-600 mt-2">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Features Grid Section */}
          <div className="py-12 md:py-16 lg:py-20" ref={featuresRef}>
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12 md:mb-16"
            >
              <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-4">
                Powerful Features for Smart Management
              </h2>
              <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to manage employee bonuses with weather integration and advanced analytics
              </p>
            </motion.div>

            {/* Features Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              {/* Weather Integration Card */}
              <motion.div variants={itemVariants}>
                <Card className="bg-white border border-purple-200 p-6 md:p-8 rounded-xl flex flex-col items-center text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <FeatureIconWrapper>
                    <Cloud className="w-6 h-6 md:w-8 md:h-8 text-purple-600" />
                  </FeatureIconWrapper>
                  <h3 className="text-lg md:text-xl font-bold mt-4 md:mt-6 text-gray-900">Weather Integration</h3>
                  <p className="text-gray-600 mt-2 md:mt-3 text-sm leading-relaxed">
                    Automatically calculate bonuses based on weather conditions during employee birthdays for unique
                    compensation.
                  </p>
                </Card>
              </motion.div>

              {/* Analytics Card */}
              <motion.div variants={itemVariants}>
                <Card className="bg-white border border-purple-200 p-6 md:p-8 rounded-xl flex flex-col shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="flex items-center justify-between w-full mb-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <BarChart className="w-4 h-4 md:w-5 md:h-5 text-purple-600" />
                      <span className="text-xs md:text-sm font-medium">Live Analytics</span>
                    </div>
                    <span className="text-green-600 text-xs md:text-sm font-medium">Active</span>
                  </div>
                  <div className="h-12 md:h-16 mb-4">
                    <LineGraph />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 text-center">Advanced Analytics</h3>
                  <p className="text-gray-600 mt-2 md:mt-3 text-sm text-center leading-relaxed">
                    Track bonus trends, team performance, and weather impact with interactive charts and reports.
                  </p>
                </Card>
              </motion.div>

              {/* Security Card */}
              <motion.div variants={itemVariants}>
                <Card className="bg-white border border-purple-200 p-6 md:p-8 rounded-xl flex flex-col items-center text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="relative flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-purple-50 border border-purple-100">
                    <Shield className="w-7 h-7 md:w-8 md:h-8 text-purple-600" />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">✓</span>
                    </div>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold mt-4 md:mt-6 text-gray-900">Secure & Reliable</h3>
                  <p className="text-gray-600 mt-2 md:mt-3 text-sm leading-relaxed">
                    Enterprise-grade security with role-based access control and complete data protection.
                  </p>
                </Card>
              </motion.div>

              {/* Team Management Card */}
              <motion.div variants={itemVariants}>
                <Card className="bg-white border border-purple-200 p-6 md:p-8 rounded-xl flex flex-col shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="flex justify-center mb-4">
                    <FeatureIconWrapper>
                      <Users className="w-6 h-6 md:w-8 md:h-8 text-purple-600" />
                    </FeatureIconWrapper>
                  </div>
                  <div className="flex items-center justify-center mb-4 -space-x-2">
                    <Avatar className="w-6 h-6 md:w-8 md:h-8 border-2 border-white shadow-sm">
                      <AvatarFallback className="text-xs bg-purple-500 text-white">E</AvatarFallback>
                    </Avatar>
                    <Avatar className="w-6 h-6 md:w-8 md:h-8 border-2 border-white shadow-sm">
                      <AvatarFallback className="text-xs bg-violet-500 text-white">S</AvatarFallback>
                    </Avatar>
                    <Avatar className="w-6 h-6 md:w-8 md:h-8 border-2 border-white shadow-sm">
                      <AvatarFallback className="text-xs bg-indigo-500 text-white">M</AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="flex justify-center gap-2 md:gap-4 mb-4 text-xs">
                    <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full">Executive</span>
                    <span className="bg-violet-100 text-violet-800 px-2 py-1 rounded-full">Manager</span>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 text-center">Team Management</h3>
                  <p className="text-gray-600 mt-2 md:mt-3 text-sm text-center leading-relaxed">
                    Manage team roles, track performance, and control access for different levels of management.
                  </p>
                </Card>
              </motion.div>

              {/* Real-time Updates Card */}
              <motion.div variants={itemVariants}>
                <Card className="bg-white border border-purple-200 p-6 md:p-8 rounded-xl flex flex-col items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <FeatureIconWrapper>
                    <Zap className="w-6 h-6 md:w-8 md:h-8 text-purple-600" />
                  </FeatureIconWrapper>
                  <h3 className="text-lg md:text-xl font-bold mt-4 md:mt-6 text-gray-900">Real-time Updates</h3>
                  <p className="text-gray-600 mt-2 md:mt-3 text-sm text-center leading-relaxed">
                    Instant bonus calculations and live weather data integration for accurate compensation.
                  </p>
                </Card>
              </motion.div>

              {/* Dashboard Card */}
              <motion.div variants={itemVariants}>
                <Card className="bg-white border border-purple-200 p-6 md:p-8 rounded-xl flex flex-col items-center text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <FeatureIconWrapper>
                    <LayoutDashboard className="w-6 h-6 md:w-8 md:h-8 text-purple-600" />
                  </FeatureIconWrapper>
                  <h3 className="text-lg md:text-xl font-bold mt-4 md:mt-6 text-gray-900">Comprehensive Dashboard</h3>
                  <p className="text-gray-600 mt-2 md:mt-3 text-sm leading-relaxed">
                    Get a complete overview of employee performance, bonus calculations, and weather insights.
                  </p>
                </Card>
              </motion.div>
            </motion.div>
          </div>

          {/* Testimonials Section */}
          <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="py-20 px-6 bg-gradient-to-r from-purple-50 to-violet-50 rounded-2xl"
          >
            <div className="text-center  mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">Loved by HR Teams Worldwide</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                See what industry leaders are saying about our innovative bonus management system.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "Sarah Johnson",
                  role: "HR Director",
                  company: "TechCorp Inc.",
                  content:
                    "This system revolutionized our bonus structure. The weather integration adds a unique fairness factor that employees love.",
                  rating: 5,
                },
                {
                  name: "Michael Chen",
                  role: "CEO",
                  company: "StartupXYZ",
                  content:
                    "Incredible analytics and user-friendly interface. Our team productivity increased by 30% since implementation.",
                  rating: 5,
                },
                {
                  name: "Emily Rodriguez",
                  role: "Operations Manager",
                  company: "Global Solutions",
                  content:
                    "The automated calculations save us hours every month. Best investment we've made for our HR department.",
                  rating: 5,
                },
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                >
                  <Card className="bg-white/90 backdrop-blur-sm border-purple-200/50 shadow-lg h-full">
                    <div className="p-6 md:p-8">
                      <div className="flex items-center space-x-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-slate-700 text-base leading-relaxed mb-6">"{testimonial.content}"</p>
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-violet-600 rounded-full flex items-center justify-center text-white font-bold">
                          {testimonial.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <div className="font-semibold text-slate-800">{testimonial.name}</div>
                          <div className="text-sm text-slate-600">{testimonial.role}</div>
                          <div className="text-sm text-slate-500">{testimonial.company}</div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>
        </div>
      </div>

      {/* CTA section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full bg-gradient-to-r from-purple-600 to-violet-700 py-12 md:py-16 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 text-center">
          <motion.h3
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-white text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6"
          >
            Ready to Transform Your HR Process?
          </motion.h3>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-purple-100 text-base md:text-lg max-w-2xl mx-auto mb-6 md:mb-8"
          >
            Join thousands of companies already using BonusFlow to create fair, transparent, and innovative bonus
            systems.
          </motion.p>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              asChild
              className="bg-white text-purple-600 hover:bg-purple-50 rounded-full px-6 py-3 md:px-8 md:py-3 text-base md:text-lg font-semibold"
            >
              <Link href="/dashboard">Start managing bonuses today</Link>
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Footer Section */}
      <Footer />
    </div>
  )
}
