"use client"

import { useState, useEffect } from "react"
import { Link as ScrollLink } from "react-scroll"
import { Button } from "@/components/ui/button"
import { Dumbbell, Menu, X } from "lucide-react"
import Link from "next/link"
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-xl shadow-lg" : "bg-transparent"
        }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <ScrollLink to="/" className="flex items-center space-x-3 hover-glow p-2 rounded-xl">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
              <Dumbbell className="h-6 w-6 text-white" />
            </div>
            <span className={`text-xl font-bold ${isScrolled ? "text-gray-900" : "text-white"}`}>GymFlow</span>
          </ScrollLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {["Features", "Demo", "Pricing", "Support"].map((item) => (
              <ScrollLink
                key={item}
                to={` ${item.toLowerCase()}`}
                className={`font-medium cursor-pointer transition-colors duration-300 ${isScrolled ? "text-gray-700 hover:text-green-600" : "text-white hover:text-green-400"
                  }`}
              >
                {item}
              </ScrollLink>
            ))}
          </div>

          {/* CTA Button */}

          <div
            className="hidden md:flex items-center justify-center
             px-6 py-3 rounded-xl font-semibold text-white 
             bg-gradient-to-br from-green-500 to-green-600
             hover:from-green-600 hover:to-green-700
             focus:ring-2 focus:ring-green-400 focus:ring-offset-2
             transition-all duration-200 cursor-pointer shadow-lg"
            aria-label="Try Demo"
            role="button"
            tabIndex={0}
            onClick={() => {
              window.location.href = "/auth/login";
            }}
          >
            Try Demo
          </div>


          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg ${isScrolled ? "text-gray-900" : "text-white"}`}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-xl rounded-2xl mt-2 shadow-lg">
              {["Features", "Pricing", "Demo", "Support"].map((item) => (
                <ScrollLink
                  key={item}
                  to={`${item.toLowerCase()}`}
                  className="block px-3 py-2 text-gray-700 hover:text-green-600 font-medium transition-colors duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </ScrollLink>
              ))}
              <div className="pt-4">
                <Button asChild className="w-full bg-green-600 hover:bg-green-700 text-white rounded-xl">
                  <Link href="/auth/login">Try Demo</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
