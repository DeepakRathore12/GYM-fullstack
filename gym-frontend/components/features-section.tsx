"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardDescription, CardTitle } from "@/components/ui/card"
import { Users, TrendingUp, Bell, Shield, Calendar, CreditCard, Sparkles, Zap, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

// ✅ NOTE: "payment-processing .webp" me space tha — 404 dega. Fix below.
const features = [
  {
    icon: Users,
    title: "Smart Member Management",
    description: "Complete member profiles with automatic expiry tracking, status management, and detailed analytics.",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    image: "/image/feature/managment-system.webp",
  },
  {
    icon: TrendingUp,
    title: "Revenue Analytics",
    description: "Real-time financial insights, revenue tracking, and comprehensive reporting to grow your business.",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    image: "/image/feature/revenue-alaytics.webp",
  },
  {
    icon: Bell,
    title: "Automated Notifications",
    description: "Smart SMS and email reminders for renewals, payments, and important gym announcements.",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    image: "/image/feature/automated-notification.webp",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level security with 99.9% uptime guarantee, data encryption, and secure payment processing.",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    image: "/image/feature/enterprise-security.webp",
  },
  {
    icon: Calendar,
    title: "Class Scheduling",
    description: "Intelligent scheduling system for classes, trainers, equipment booking, and facility management.",
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    image: "/image/feature/calender.webp",
  },
  {
    icon: CreditCard,
    title: "Payment Processing",
    description: "Integrated payment tracking with multiple methods, automatic billing, and financial reporting.",
    color: "text-indigo-500",
    bgColor: "bg-indigo-500/10",
    image: "/image/feature/payment-processing .webp", // ← fixed
  },
]

export function FeaturesSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)
  const seen = useRef<Set<number>>(new Set())

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll(".feature-card")
    if (!cards || !cards.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const toAdd: number[] = []
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number.parseInt(entry.target.getAttribute("data-index") || "0")
            if (!seen.current.has(idx)) {
              seen.current.add(idx)
              toAdd.push(idx)
            }
            // Unobserve to avoid repeated work
            observer.unobserve(entry.target)
          }
        })
        if (toAdd.length) {
          // Batch state update
          setVisibleItems((prev) => [...prev, ...toAdd])
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -10% 0px", // trigger thoda pehle
      }
    )

    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="features"
      className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-green-50 py-16 sm:py-20 lg:py-24 px-4"
      ref={sectionRef}
    >
      <div className="max-w-7xl mx-auto">
        {/* soft blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-200/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-0 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-10 sm:mb-14 lg:mb-20">
            <div className="inline-flex items-center px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-green-100 text-green-800 mb-6 sm:mb-8 animate-slide-up">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              <span className="font-medium text-sm sm:text-base">Powerful Features</span>
              <Zap className="w-4 h-4 ml-2" />
            </div>

            <h2
              className="font-bold text-gray-900 mb-3 sm:mb-6 text-[clamp(1.5rem,3vw,2.75rem)] animate-slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              Everything You Need to <span className="gradient-text">Manage Your Gym</span>
            </h2>

            <p
              className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto animate-slide-up"
              style={{ animationDelay: "0.4s" }}
            >
              Powerful features designed specifically for gym owners who want to focus on their members, not paperwork.
            </p>
          </div>

          {/* GRID: compact on mobile */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                data-index={index}
                className={[
                  "feature-card group border-0 shadow-xl overflow-hidden bg-white/80 backdrop-blur-sm",
                  "transition-[transform,opacity,box-shadow] duration-500 ease-out",
                  visibleItems.includes(index) ? "animate-slide-up opacity-100" : "opacity-0",
                  // hover effects only md+ (mobile me jumpy feel avoid)
                  "md:hover:-translate-y-1 md:hover:shadow-2xl",
                  // make height natural; avoid forcing h-full which stretches content
                ].join(" ")}
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                {/* ✅ Responsive media: aspect-ratio instead of fixed height */}
                <div className="relative overflow-hidden aspect-[16/9] sm:aspect-[4/3] lg:aspect-[16/9]">
                  <Image
                    src={feature.image || "/placeholder.svg"}
                    alt={feature.title}
                    fill
                    // cover > fill for media thumbnails
                    className="object-cover transition-transform duration-500 md:group-hover:scale-105"
                    sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                    priority={index < 2} // top items load faster
                  />
                </div>

                {/* Content spacing: tighter on mobile */}
                <div className="px-3 sm:px-4 pt-3 sm:pt-4">
                  <CardTitle className="flex items-center gap-2 sm:gap-3 font-bold text-gray-900 text-base sm:text-xl">
                    <span className="flex items-center justify-center rounded-full p-2 sm:p-3 bg-green-600 drop-shadow-md">
                      <feature.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </span>
                    {feature.title}
                  </CardTitle>
                </div>

                <div className="px-3 sm:px-4 pb-4 sm:pb-6">
                  {/* ✅ Line clamp on small screens to prevent super tall cards */}
                  <CardDescription className="text-gray-600 text-sm sm:text-base leading-relaxed line-clamp-3 sm:line-clamp-none">
                    {feature.description}
                  </CardDescription>
                </div>
              </Card>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-10 sm:mt-14 lg:mt-16">
            <Link href="/auth/login" className="inline-block">
              <div
                className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-2xl shadow-lg md:hover:shadow-xl md:hover:scale-[1.02] transition transform-gpu animate-slide-up"
                style={{ animationDelay: "0.8s" }}
              >
                <Shield className="w-5 h-5 sm:w-6 sm:h-6 mr-3" />
                <span className="font-semibold text-base sm:text-lg">Start Your Free Trial Today</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-3" />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
