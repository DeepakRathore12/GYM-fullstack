"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { useRouter } from "next/navigation"

interface User {
  id: number
  email: string
  name: string
  gymName?: string
  avatar?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  loading: boolean
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Demo user data
const DEMO_USER = {
  id: 1,
  email: "demo@gymflow.com",
  name: "John Smith",
  gymName: "FitZone Gym",
  avatar: "/placeholder.svg?height=40&width=40",
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check if user is logged in from localStorage
    const savedUser = localStorage.getItem("gymflow_user")
    const savedToken = localStorage.getItem("gymflow_token")

    if (savedUser && savedToken) {
      try {
        const parsedUser = JSON.parse(savedUser)
        setUser(parsedUser)
      } catch (error) {
        console.error("Error parsing saved user:", error)
        localStorage.removeItem("gymflow_user")
        localStorage.removeItem("gymflow_token")
      }
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true)

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Check demo credentials
    if (email === "demo@gymflow.com" && password === "demo123") {
      const token = `demo_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

      setUser(DEMO_USER)
      localStorage.setItem("gymflow_user", JSON.stringify(DEMO_USER))
      localStorage.setItem("gymflow_token", token)
      localStorage.setItem("gymflow_login_time", new Date().toISOString())

      setLoading(false)
      return true
    }

    setLoading(false)
    return false
  }

  const logout = () => {
    localStorage.removeItem("gymflow_user")
    localStorage.removeItem("gymflow_token")
    localStorage.removeItem("gymflow_login_time")
    setUser(null)
    router.push("/")
  }

  const isAuthenticated = !!user

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, isAuthenticated }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
