"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/components/auth-provider"
import { LogOut, Menu, Bell, Search, Settings, X } from "lucide-react"

type DashboardHeaderProps = {
  onOpenSidebar?: () => void // optional hook for your layout
}

export function DashboardHeader({ onOpenSidebar }: DashboardHeaderProps) {
  const { logout } = useAuth()
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)

  return (
    <>
      {/* Header */}
      <div
        className="
          sticky top-0 z-40
          flex items-center gap-x-2 sm:gap-x-4
          h-14 sm:h-16 lg:h-20
          border-b border-gray-200/60
          bg-white/80 backdrop-blur-xl
          px-3 sm:px-4 lg:px-8
          supports-[padding:max(0px)]:pt-[env(safe-area-inset-top)]
          shadow-sm
        "
      >
        {/* Mobile: sidebar open */}
        <button
          type="button"
          aria-label="Open sidebar"
          onClick={onOpenSidebar}
          className="-m-2.5 p-2.5 text-gray-700 rounded-xl hover:bg-gray-50 lg:hidden"
        >
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>

        {/* Divider for mobile */}
        <div className="h-6 w-px bg-gray-200 lg:hidden" aria-hidden="true" />

        {/* Search (desktop/tablet visible) */}
        <div className="hidden md:flex flex-1 items-center max-w-xl">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              placeholder="Search members, plans, payments..."
              className="pl-10 h-11 lg:h-12 rounded-2xl border-0 bg-gray-50/80 focus:bg-white transition-all duration-200"
              aria-label="Search"
            />
          </div>
        </div>

        {/* Right actions */}
        <div className="ml-auto flex items-center gap-x-1 sm:gap-x-2 lg:gap-x-4">
          {/* Mobile search toggle */}
          <Button
            variant="ghost"
            size="sm"
            aria-label="Open search"
            onClick={() => setMobileSearchOpen(true)}
            className="md:hidden rounded-xl p-2.5"
          >
            <Search className="h-5 w-5 text-gray-700" />
          </Button>

          {/* Notifications */}
          <Button
            variant="ghost"
            size="sm"
            aria-label="Notifications"
            className="relative rounded-xl p-2.5"
          >
            <Bell className="h-5 w-5 sm:h-6 sm:w-6 text-gray-700" />
            <Badge
              className="
                absolute -top-1 -right-1
                h-5 w-5 sm:h-6 sm:w-6
                rounded-full bg-red-500 text-[10px] sm:text-xs text-white
                p-0 flex items-center justify-center
                motion-safe:animate-pulse
              "
            >
              3
            </Badge>
          </Button>

          {/* Settings (hide on very small to save space) */}
          <Button variant="ghost" size="sm" aria-label="Settings" className="hidden sm:inline-flex rounded-xl p-2.5">
            <Settings className="h-5 w-5 sm:h-6 sm:w-6 text-gray-700" />
          </Button>

          {/* Logout: icon on xs, label appears from md+ */}
          <Button
            variant="ghost"
            size="sm"
            onClick={logout}
            className="rounded-xl px-3 py-2 text-gray-700 hover:text-gray-900"
            aria-label="Logout"
          >
            <LogOut className="h-5 w-5 md:mr-2" />
            <span className="hidden md:inline">Logout</span>
          </Button>
        </div>
      </div>

      {/* Mobile search overlay (md-) */}
      {mobileSearchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile search"
          className="
            md:hidden fixed inset-x-0 top-0 z-50
            bg-white/95 backdrop-blur-xl border-b border-gray-200
            pt-[env(safe-area-inset-top)] px-3 pb-3
            shadow-lg
          "
        >
          <div className="flex items-center gap-2 h-14">
            <button
              aria-label="Close search"
              onClick={() => setMobileSearchOpen(false)}
              className="-m-2.5 p-2.5 rounded-xl hover:bg-gray-50"
            >
              <X className="h-6 w-6 text-gray-700" />
            </button>
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                autoFocus
                placeholder="Search members, plans, payments..."
                className="pl-10 h-11 rounded-2xl border-0 bg-gray-50/90 focus:bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
