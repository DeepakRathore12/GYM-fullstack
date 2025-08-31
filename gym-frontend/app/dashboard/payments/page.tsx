"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { TrendingUp, Search, Filter, DollarSign, CreditCard, Calendar, User } from "lucide-react"
import { mockPayments } from "@/lib/mock-data"

export default function PaymentsPage() {
  const [payments] = useState(mockPayments)
  const [searchTerm, setSearchTerm] = useState("")
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const filteredPayments = payments.filter(
    (payment) =>
      payment.memberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.planName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.paymentMethod.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const totalRevenue = payments.reduce((sum, payment) => sum + payment.amount, 0)
  const thisMonthRevenue = payments
    .filter((p) => new Date(p.paymentDate).getMonth() === new Date().getMonth())
    .reduce((sum, payment) => sum + payment.amount, 0)

  const getPaymentMethodBadge = (method: string) => {
    const styles = {
      "Credit Card": "bg-blue-100 text-blue-800 border-blue-200",
      "Debit Card": "bg-green-100 text-green-800 border-green-200",
      Cash: "bg-yellow-100 text-yellow-800 border-yellow-200",
      "Bank Transfer": "bg-purple-100 text-purple-800 border-purple-200",
    }
    return (
      <Badge
        className={`${styles[method as keyof typeof styles] || "bg-gray-100 text-gray-800"} font-medium px-3 py-1`}
      >
        {method}
      </Badge>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className={`transition-all duration-1000 ${isVisible ? "animate-slide-up opacity-100" : "opacity-0"}`}>
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg animate-pulse-glow">
            <TrendingUp className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Payments</h1>
            <p className="text-gray-600 text-lg">Track and manage all gym payments</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div
        className={`grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-1000 delay-200 ${isVisible ? "animate-slide-up opacity-100" : "opacity-0"}`}
      >
        <Card className="hover-lift bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-3xl font-bold text-emerald-600 mt-2">${totalRevenue.toLocaleString()}</p>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center hover-glow">
                <DollarSign className="w-7 h-7 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-lift bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">This Month</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">${thisMonthRevenue.toLocaleString()}</p>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center hover-glow">
                <Calendar className="w-7 h-7 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-lift bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Payments</p>
                <p className="text-3xl font-bold text-purple-600 mt-2">{payments.length}</p>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center hover-glow">
                <CreditCard className="w-7 h-7 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card
        className={`hover-lift bg-white/80 backdrop-blur-sm border-0 shadow-xl transition-all duration-1000 delay-400 ${isVisible ? "animate-slide-up opacity-100" : "opacity-0"}`}
      >
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-6 w-6" />
                <Input
                  placeholder="Search payments by member, plan, or payment method..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-14 rounded-2xl border-0 bg-gray-50/80 focus:bg-white transition-all duration-300 text-lg"
                />
              </div>
            </div>
            <Button variant="outline" className="px-6 py-4 rounded-2xl border-0 bg-gray-50/80 hover:bg-white">
              <Filter className="h-5 w-5 mr-2" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Payments List */}
      <div className="grid gap-6">
        {filteredPayments.map((payment, index) => (
          <Card
            key={payment.id}
            className={`hover-lift bg-white/80 backdrop-blur-sm border-0 shadow-xl transition-all duration-700 ${
              isVisible ? "animate-slide-up opacity-100" : "opacity-0"
            }`}
            style={{ animationDelay: `${600 + index * 100}ms` }}
          >
            <CardContent className="p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <DollarSign className="w-8 h-8 text-white" />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{payment.memberName}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-blue-600" />
                        <span>{payment.planName}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-green-600" />
                        <span>{new Date(payment.paymentDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-right space-y-3">
                  <div className="text-3xl font-bold text-emerald-600">${payment.amount}</div>
                  <div>{getPaymentMethodBadge(payment.paymentMethod)}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredPayments.length === 0 && (
        <Card className="hover-lift bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <CardContent className="p-16 text-center">
            <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-8">
              <TrendingUp className="h-16 w-16 text-gray-400" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">No payments found</h3>
            <p className="text-gray-600 mb-8 text-xl">Try adjusting your search criteria</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
