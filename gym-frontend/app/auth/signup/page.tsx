"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { Dumbbell, Eye, EyeOff, Users } from "lucide-react"

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    gymName: "",
    members: 50,
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Password mismatch",
        description: "Passwords do not match. Please try again.",
        variant: "destructive",
      })
      return
    }

    if (formData.password.length < 6) {
      toast({
        title: "Password too short",
        description: "Password must be at least 6 characters long.",
        variant: "destructive",
      })
      return
    }

    setLoading(true)

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        toast({
          title: "Account created!",
          description: "Your account has been created successfully. Please sign in.",
        })
        router.push("/auth/login")
      } else {
        const error = await response.json()
        toast({
          title: "Signup failed",
          description: error.message || "An error occurred during signup.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* Left Side - Branding */}
      <div className="hidden md:flex items-center justify-center relative"
        style={{
          backgroundImage: `url(/image/feature/signup-background.webp)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="text-center max-w-md px-8">
          <div className="flex justify-center mb-6 drop-shadow-lg">
            <Dumbbell className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-4xl font-extrabold text-white drop-shadow-lg">Welcome to GymFlow</h1>
          <p className="mt-4 text-white/80 text-lg drop-shadow-2xl">
            The ultimate gym management system. Track members, manage workouts, and grow your fitness business — all in one place.
          </p>
        </div>
      </div>

      {/* Right Side - Signup Form */}
      <div className="flex items-center justify-center px-6 py-8 bg-gray-50">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center md:text-left">
            <h2 className="text-3xl font-bold text-gray-900">Create your account</h2>
            <p className="mt-2 text-gray-600">Start your free trial today</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="rounded-xl"
              />
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="rounded-xl"
              />
            </div>

            <div>
              <Label htmlFor="gymName">Gym Name (Optional)</Label>
              <Input
                id="gymName"
                name="gymName"
                type="text"
                value={formData.gymName}
                onChange={handleChange}
                placeholder="Enter your gym name"
                className="rounded-xl"
              />
            </div>

            {/* Members Range */}
            <div>
              <Label htmlFor="members">Expected Members</Label>
              <div className="flex items-center justify-between">
                <Users className="w-5 h-5 text-green-600" />
                <span className="font-semibold text-gray-800">{formData.members} Members</span>
              </div>
              <input
                type="range"
                id="members"
                name="members"
                min="0"
                max="500"
                value={formData.members}
                onChange={handleChange}
                className="w-full accent-green-600 mt-2"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>0</span>
                <span>250</span>
                <span>500+</span>
              </div>
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="Create a password"
                  className="rounded-xl pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </Button>
              </div>
            </div>

            <div>
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                placeholder="Confirm password"
                className="rounded-xl"
              />
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-xl shadow-lg hover:from-green-600 hover:to-green-700 transition-all"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create Account"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-green-600 hover:underline font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
