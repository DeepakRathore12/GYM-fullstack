"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Star, Zap, Shield } from "lucide-react"

export function CTASection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.1 },
    )

    const section = document.getElementById("support")
    if (section) {
      observer.observe(section)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="support"
      className="py-24 bg-gradient-to-br from-green-600 via-green-700 to-blue-800 relative overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className={`transition-all duration-1000 ${isVisible ? "animate-slide-up opacity-100" : "opacity-0"}`}>
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/20 text-white mb-8">
              <Zap className="w-5 h-5 mr-2 text-yellow-400" />
              <span className="font-medium">Ready to Transform Your Gym?</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Start Managing Your Gym Like a <span className="text-yellow-400">Pro</span>
            </h2>

            <p className="text-xl text-green-100 mb-12 max-w-3xl mx-auto">
              Join thousands of gym owners who have streamlined their operations with GymFlow. No setup fees, no
              long-term contracts, just results.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <Button
                asChild
                size="lg"
                className="text-lg px-10 py-6 bg-white text-green-700 hover:bg-gray-100 hover-glow rounded-full shadow-2xl font-bold"
              >
                <Link href="/auth/login">
                  <Star className="mr-2 h-5 w-5" />
                  Try Demo Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="text-lg px-10 py-6 border-white/30 text-white hover:bg-white/10 rounded-full hover-lift bg-transparent"
              >
                <Link href="#features">
                  <Shield className="mr-2 h-5 w-5" />
                  Learn More
                </Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
              {[
                { number: "500+", label: "Happy Gyms" },
                { number: "50K+", label: "Members Managed" },
                { number: "99.9%", label: "Uptime" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className={`text-center transition-all duration-1000 ${isVisible ? "animate-slide-up opacity-100" : "opacity-0"}`}
                  style={{ animationDelay: `${600 + index * 200}ms` }}
                >
                  <div className="text-3xl font-bold text-yellow-400 mb-2">{stat.number}</div>
                  <div className="text-green-100">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
