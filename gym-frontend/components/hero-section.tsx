"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Star, Users, TrendingUp, Shield, Sparkles } from "lucide-react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  useEffect(() => setIsVisible(true), [])

  return (
    // ✅ Use dvh/svh for mobile-safe viewport height
    <section className="relative min-h-[100svh] lg:min-h-[100dvh] flex items-center justify-center overflow-hidden hero-bg">
      {/* ✅ Multiple sources + playsInline + poster */}
      <video
        className="absolute inset-0 w-full h-full object-cover min-w-full min-h-full"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/video/herosection-poster.jpg"
      >
        <source src="/video/herosection.webm" type="video/webm" />
        <source src="/video/herosection.mp4" type="video/mp4" />
        {/* Optional HLS for broader iOS support if you have it:
        <source src="/video/herosection.m3u8" type="application/vnd.apple.mpegurl" /> */}
      </video>

      {/* Fallback image on very small screens (perf-friendly) */}
      <div className="absolute inset-0 sm:hidden">
        <img
          src="/video/herosection-poster.jpg"
          alt=""
          className="w-full h-full object-cover"
          loading="eager"
        />
      </div>

      {/* Overlay (keep filters off the <video> itself on mobile) */}
      <div className="absolute inset-0 hero-gradient pointer-events-none" />

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-green-500/20 rounded-full animate-float" />
        <div className="absolute top-40 right-20 w-16 h-16 bg-green-400/20 rounded-full animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-40 left-20 w-24 h-24 bg-green-600/20 rounded-full animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-20 right-10 w-12 h-12 bg-green-300/20 rounded-full animate-float" style={{ animationDelay: "0.5s" }} />
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-5xl mx-auto text-center">
          <div className={`inline-flex items-center px-6 py-3 rounded-full glass text-white mb-8 transition-all duration-1000 ${isVisible ? "animate-slide-up opacity-100" : "opacity-0"}`}>
            <Star className="w-5 h-5 mr-2 text-yellow-400" />
            <span className="text-sm font-medium">Trusted by 500+ Gyms Worldwide</span>
            <Sparkles className="w-4 h-4 ml-2 text-green-400" />
          </div>

          <h1 className={`text-[clamp(2rem,6vw,6rem)] font-bold text-white mb-6 leading-[1.05] transition-all duration-1000 delay-200 ${isVisible ? "animate-slide-up opacity-100" : "opacity-0"}`}>
            Digital Gym Management.{" "}
            <span className="gradient-text animate-gradient bg-clip-text text-transparent">Simplified.</span>
          </h1>

          <p className={`text-base sm:text-xl text-gray-200 mb-10 sm:mb-12 max-w-4xl mx-auto leading-relaxed transition-all duration-1000 delay-400 ${isVisible ? "animate-slide-up opacity-100" : "opacity-0"}`}>
            Track members, revenue, and renewals automatically—no paper, no guesswork. Everything you need to run your gym efficiently in one powerful platform.
          </p>

          <div className={`flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-12 sm:mb-16 transition-all duration-1000 delay-600 ${isVisible ? "animate-slide-up opacity-100" : "opacity-0"}`}>
            <Button asChild size="lg" className="text-base sm:text-lg px-8 sm:px-10 py-5 sm:py-6 bg-green-600 hover:bg-green-700 hover-glow rounded-full shadow-2xl">
              <Link href="/auth/login">
                <Star className="mr-2 h-5 w-5" />
                Try Demo Login
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>

            <Button asChild variant="outline" size="lg" className="text-base sm:text-lg px-8 sm:px-10 py-5 sm:py-6 glass text-white hover:bg-white/20 border-white/30 rounded-full hover-lift bg-transparent">
              <Link href="#features">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 max-w-4xl mx-auto py-6 sm:py-10">
            {[
              { icon: Users, number: "500+", label: "Gyms Trust Us", delay: "1000" },
              { icon: TrendingUp, number: "50K+", label: "Members Managed", delay: "1200" },
              { icon: Shield, number: "99.9%", label: "Uptime", delay: "1400" },
            ].map((stat, i) => (
              <div
                key={i}
                className={`text-center glass rounded-2xl p-6 sm:p-8 hover-lift transition-all duration-1000 ${isVisible ? "animate-slide-up opacity-100" : "opacity-0"}`}
                style={{ animationDelay: `${stat.delay}ms` }}
              >
                <stat.icon className="w-8 h-8 sm:w-10 sm:h-10 text-green-400 mx-auto mb-3 sm:mb-4" />
                <div className="text-3xl sm:text-4xl font-bold text-white mb-1 sm:mb-2 gradient-text">{stat.number}</div>
                <div className="text-gray-300 font-medium text-sm sm:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator (sm+ only; avoids crowding tiny screens) */}
      <div className="hidden sm:block absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
