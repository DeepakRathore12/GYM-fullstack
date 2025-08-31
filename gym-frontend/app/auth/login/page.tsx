"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/components/auth-provider"
import { useToast } from "@/hooks/use-toast"
import { Dumbbell, Eye, EyeOff, Shield, Sparkles, ArrowRight, Star, Lock } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("demo@gymflow.com")
  const [password, setPassword] = useState("demo123")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const { login } = useAuth()
  const { toast } = useToast()
  const router = useRouter()

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const success = await login(email, password)
      if (success) {
        toast({
          title: "Welcome back!",
          description: "You have been successfully logged in.",
        })
        router.push("/dashboard")
      } else {
        toast({
          title: "Login failed",
          description: "Use demo@gymflow.com / demo123 for demo access",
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-200/30 rounded-full blur-3xl animate-float" />
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="max-w-md w-full space-y-8 relative z-10">
        {/* Header */}
        <div
          className={`text-center transition-all duration-1000 ${isVisible ? "animate-slide-up opacity-100" : "opacity-0"}`}
        >
          <Link href="/" className="flex items-center justify-center space-x-3 mb-8 hover-glow p-3 rounded-2xl">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-2xl animate-pulse-glow">
              <Dumbbell className="h-9 w-9 text-white" />
            </div>
            <span className="text-4xl font-bold gradient-text">GymFlow</span>
          </Link>
          <h2 className="text-4xl font-bold text-gray-900 mb-3">Welcome back</h2>
          <p className="text-gray-600 text-xl">Sign in to your gym management dashboard</p>
        </div>

        {/* Demo Credentials Banner */}
        <div
          className={`glass rounded-3xl p-8 mb-8 hover-lift transition-all duration-1000 delay-200 ${isVisible ? "animate-scale-in opacity-100" : "opacity-0"}`}
        >
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Sparkles className="w-6 h-6 text-green-600" />
            <h3 className="text-xl font-bold text-gray-900">Demo Credentials</h3>
            <Star className="w-5 h-5 text-yellow-500" />
          </div>
          <div className="grid grid-cols-1 gap-4">
            <div className="flex items-center justify-between p-4 bg-white/50 rounded-2xl">
              <span className="font-medium text-gray-700 flex items-center">
                <Shield className="w-4 h-4 mr-2" />
                Email:
              </span>
              <code className="bg-green-100 text-green-800 px-4 py-2 rounded-xl font-mono text-sm font-bold">
                demo@gymflow.com
              </code>
            </div>
            <div className="flex items-center justify-between p-4 bg-white/50 rounded-2xl">
              <span className="font-medium text-gray-700 flex items-center">
                <Lock className="w-4 h-4 mr-2" />
                Password:
              </span>
              <code className="bg-green-100 text-green-800 px-4 py-2 rounded-xl font-mono text-sm font-bold">
                demo123
              </code>
            </div>
          </div>
        </div>

        {/* Login Card */}
        <Card
          className={`hover-lift bg-white/80 backdrop-blur-xl border-0 shadow-2xl transition-all duration-1000 delay-400 ${isVisible ? "animate-slide-up opacity-100" : "opacity-0"}`}
        >
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-3xl font-bold text-gray-900">Demo Login</CardTitle>
            <CardDescription className="text-gray-600 text-lg">
              Use the pre-filled credentials to explore the dashboard
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Enter your email"
                  className="h-14 rounded-2xl border-0 bg-gray-50/80 focus:bg-white transition-all duration-300 text-lg"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Enter your password"
                    className="h-14 rounded-2xl border-0 bg-gray-50/80 focus:bg-white transition-all duration-300 text-lg pr-14"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-4 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-6 w-6 text-gray-400" />
                    ) : (
                      <Eye className="h-6 w-6 text-gray-400" />
                    )}
                  </Button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-14 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold rounded-2xl shadow-2xl hover-glow transition-all duration-300 text-lg"
                disabled={loading}
              >
                {loading ? (
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Signing in...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-3">
                    <Shield className="w-6 h-6" />
                    <span>Sign In to Demo</span>
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-sm text-gray-600">
                Want to go back?{" "}
                <Link
                  href="/"
                  className="text-green-600 hover:text-green-700 font-medium hover:underline transition-colors"
                >
                  Return to homepage
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Features Preview */}
        <div
          className={`grid grid-cols-3 gap-4 transition-all duration-1000 delay-600 ${isVisible ? "animate-slide-up opacity-100" : "opacity-0"}`}
        >
          {[
            { icon: Shield, label: "Secure", color: "text-green-600", bg: "bg-green-100" },
            { icon: Sparkles, label: "Modern", color: "text-blue-600", bg: "bg-blue-100" },
            { icon: Dumbbell, label: "Powerful", color: "text-purple-600", bg: "bg-purple-100" },
          ].map((feature, index) => (
            <div key={feature.label} className="text-center p-6 glass rounded-2xl hover-lift">
              <div className={`w-12 h-12 ${feature.bg} rounded-2xl flex items-center justify-center mx-auto mb-3`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <p className="text-sm font-medium text-gray-700">{feature.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
