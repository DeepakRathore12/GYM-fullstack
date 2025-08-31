"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAuth } from "@/components/auth-provider"
import {
  LayoutDashboard,
  Users,
  CreditCard,
  Bell,
  Settings,
  Dumbbell,
  TrendingUp,
  Calendar,
  BarChart3,
  Sparkles,
  Crown,
  Star,
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Members", href: "/dashboard/members", icon: Users },
  { name: "Plans", href: "/dashboard/plans", icon: CreditCard },
  { name: "Payments", href: "/dashboard/payments", icon: TrendingUp },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { name: "Notifications", href: "/dashboard/notifications", icon: Bell },
  { name: "Schedule", href: "/dashboard/schedule", icon: Calendar },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const { user } = useAuth()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
      <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white/95 backdrop-blur-xl border-r border-gray-200/50 px-6 pb-4 shadow-2xl">
        {/* Logo */}
        <div
          className={`flex h-16 shrink-0 items-center transition-all duration-1000 ${isVisible ? "animate-slide-in-left opacity-100" : "opacity-0"}`}
        >
          <Link href="/dashboard" className="flex items-center space-x-3 hover-glow p-3 rounded-2xl">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg animate-pulse-glow">
              <Dumbbell className="h-7 w-7 text-white" />
            </div>
            <span className="text-2xl font-bold gradient-text">GymFlow</span>
          </Link>
        </div>

        {/* User Profile */}
        <div
          className={`p-6 bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl border border-green-200/50 shadow-lg hover-lift transition-all duration-1000 delay-200 ${isVisible ? "animate-slide-in-left opacity-100" : "opacity-0"}`}
        >
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg animate-pulse-glow">
              <span className="text-white font-bold text-xl">
                {user?.name
                  ?.split(" ")
                  .map((n) => n[0])
                  .join("") || "JS"}
              </span>
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">{user?.name}</p>
              <div className="flex items-center space-x-2">
                <Crown className="w-4 h-4 text-green-600" />
                <p className="text-sm text-green-600 font-medium">{user?.gymName || "Gym Owner"}</p>
              </div>
              <div className="flex items-center space-x-1 mt-1">
                <Star className="w-3 h-3 text-yellow-500" />
                <span className="text-xs text-gray-500">Premium Account</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-1 flex-col">
          <ul role="list" className="flex flex-1 flex-col gap-y-7">
            <li>
              <ul role="list" className="-mx-2 space-y-3">
                {navigation.map((item, index) => (
                  <li
                    key={item.name}
                    className={`transition-all duration-700 ${isVisible ? "animate-slide-in-left opacity-100" : "opacity-0"}`}
                    style={{ animationDelay: `${300 + index * 100}ms` }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        pathname === item.href
                          ? "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-xl animate-pulse-glow"
                          : "text-gray-700 hover:text-green-600 hover:bg-gradient-to-r hover:from-green-50 hover:to-blue-50",
                        "group flex gap-x-4 rounded-2xl p-4 text-sm leading-6 font-semibold transition-all duration-300 hover-lift",
                      )}
                    >
                      <item.icon
                        className={cn(
                          pathname === item.href ? "text-white" : "text-gray-400 group-hover:text-green-600",
                          "h-6 w-6 shrink-0 transition-all duration-300",
                        )}
                        aria-hidden="true"
                      />
                      {item.name}
                      {pathname === item.href && (
                        <div className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </nav>

        {/* Demo Badge */}
        <div
          className={`p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl border border-purple-200/50 shadow-lg transition-all duration-1000 delay-1000 ${isVisible ? "animate-slide-in-left opacity-100" : "opacity-0"}`}
        >
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-3">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <p className="text-lg font-bold text-purple-800">Demo Mode</p>
            </div>
            <p className="text-sm text-purple-600">Explore all features with sample data</p>
          </div>
        </div>
      </div>
    </div>
  )
}
