"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CreditCard, Check, Star, Zap, Crown, Target } from "lucide-react"
import { mockPlans } from "@/lib/mock-data"

export default function PlansPage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className={`transition-all duration-1000 ${isVisible ? "animate-slide-up opacity-100" : "opacity-0"}`}>
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg animate-pulse-glow">
            <CreditCard className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Membership Plans</h1>
            <p className="text-gray-600 text-lg">Manage your gym membership plans and pricing</p>
          </div>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockPlans.map((plan, index) => (
          <Card
            key={plan.id}
            className={`hover-lift bg-white/80 backdrop-blur-sm border-0 shadow-xl transition-all duration-700 ${
              isVisible ? "animate-slide-up opacity-100" : "opacity-0"
            } ${plan.name.includes("Premium") ? "ring-2 ring-green-500" : ""}`}
            style={{ animationDelay: `${200 + index * 100}ms` }}
          >
            <CardHeader className="text-center pb-2">
              <div className="flex items-center justify-center space-x-2 mb-4">
                {plan.name.includes("Premium") && <Crown className="w-6 h-6 text-yellow-500" />}
                {plan.name.includes("Annual") && <Star className="w-6 h-6 text-purple-500" />}
                {plan.name.includes("Monthly") && <Zap className="w-6 h-6 text-blue-500" />}
                {plan.name.includes("Quarterly") && <Target className="w-6 h-6 text-green-500" />}
              </div>
              <CardTitle className="text-2xl font-bold text-gray-900">{plan.name}</CardTitle>
              <CardDescription className="text-gray-600">{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">${plan.price}</div>
                <div className="text-sm text-gray-500">
                  {plan.durationDays === 30 && "per month"}
                  {plan.durationDays === 90 && "per quarter"}
                  {plan.durationDays === 365 && "per year"}
                </div>
              </div>

              <div className="space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center space-x-3">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-green-600" />
                    </div>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Badge
                  className={`w-full justify-center py-2 ${
                    plan.isActive
                      ? "bg-green-100 text-green-800 border-green-200"
                      : "bg-gray-100 text-gray-800 border-gray-200"
                  }`}
                >
                  {plan.isActive ? "Active Plan" : "Inactive Plan"}
                </Badge>
              </div>

              <Button
                className={`w-full py-3 rounded-xl shadow-lg hover-glow transition-all duration-300 ${
                  plan.name.includes("Premium")
                    ? "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                    : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                }`}
              >
                Edit Plan
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
