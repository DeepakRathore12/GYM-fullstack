"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from "recharts"
import {
  Users,
  DollarSign,
  TrendingUp,
  AlertCircle,
  Activity,
  Calendar,
  CreditCard,
  UserCheck,
  UserPlus,
  Bell,
  Target,
} from "lucide-react"
import { getMockStats, revenueData, memberStatusData, getRecentActivities } from "@/lib/mock-data"

export default function DashboardPage() {
  const [stats, setStats] = useState(getMockStats())
  const [activities, setActivities] = useState(getRecentActivities())
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const statsCards = [
    {
      title: "Total Members",
      value: stats.totalMembers,
      change: `+${stats.newMembersThisMonth} this month`,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-500/10",
      trend: "+12%",
      trendUp: true,
    },
    {
      title: "Active Members",
      value: stats.activeMembers,
      change: `${Math.round((stats.activeMembers / stats.totalMembers) * 100)}% retention rate`,
      icon: UserCheck,
      color: "text-green-600",
      bgColor: "bg-green-500/10",
      trend: "+8%",
      trendUp: true,
    },
    {
      title: "Monthly Revenue",
      value: `$${stats.monthlyRevenue.toLocaleString()}`,
      change: `$${stats.totalRevenue.toLocaleString()} total`,
      icon: DollarSign,
      color: "text-emerald-600",
      bgColor: "bg-emerald-500/10",
      trend: "+23%",
      trendUp: true,
    },
    {
      title: "Expiring Soon",
      value: stats.expiringMembers,
      change: "Need attention this week",
      icon: AlertCircle,
      color: "text-orange-600",
      bgColor: "bg-orange-500/10",
      trend: "-5%",
      trendUp: false,
    },
  ]

  const iconMap = {
    UserPlus,
    CreditCard,
    AlertCircle,
    Calendar,
    UserX: Users,
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className={`transition-all duration-1000 ${isVisible ? "animate-slide-up opacity-100" : "opacity-0"}`}>
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg animate-pulse-glow">
            <Activity className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 text-lg">Welcome back! Here's what's happening at your gym.</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div
        className={`flex flex-wrap gap-4 transition-all duration-1000 delay-200 ${isVisible ? "animate-slide-up opacity-100" : "opacity-0"}`}
      >
        {[
          { icon: UserPlus, label: "Add Member", color: "bg-green-500" },
          { icon: Bell, label: "Send Notifications", color: "bg-blue-500" },
          { icon: Calendar, label: "Schedule Class", color: "bg-purple-500" },
          { icon: Target, label: "View Reports", color: "bg-orange-500" },
        ].map((action, index) => (
          <button
            key={action.label}
            className={`flex items-center space-x-3 px-6 py-3 ${action.color} text-white rounded-xl shadow-lg hover-lift transition-all duration-300`}
          >
            <action.icon className="w-5 h-5" />
            <span className="font-medium">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((card, index) => (
          <Card
            key={card.title}
            className={`hover-lift bg-white/80 backdrop-blur-sm border-0 shadow-xl transition-all duration-700 ${
              isVisible ? "animate-slide-up opacity-100" : "opacity-0"
            }`}
            style={{ animationDelay: `${400 + index * 100}ms` }}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">{card.title}</CardTitle>
              <div className={`w-12 h-12 rounded-2xl ${card.bgColor} flex items-center justify-center hover-glow`}>
                <card.icon className={`h-6 w-6 ${card.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 mb-2">{card.value}</div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-gray-600">{card.change}</p>
                <span
                  className={`text-xs font-medium px-3 py-1 rounded-full ${
                    card.trendUp ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                  }`}
                >
                  {card.trend}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card
          className={`hover-lift bg-white/80 backdrop-blur-sm border-0 shadow-xl transition-all duration-1000 ${
            isVisible ? "animate-slide-in-left opacity-100" : "opacity-0"
          }`}
          style={{ animationDelay: "800ms" }}
        >
          <CardHeader>
            <CardTitle className="flex items-center space-x-3">
              <TrendingUp className="w-6 h-6 text-green-600" />
              <span>Revenue Trend</span>
            </CardTitle>
            <CardDescription>Monthly revenue and member growth over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                revenue: {
                  label: "Revenue",
                  color: "hsl(var(--chart-1))",
                },
                members: {
                  label: "Members",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#666" />
                  <YAxis stroke="#666" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area type="monotone" dataKey="revenue" stroke="#22c55e" strokeWidth={3} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card
          className={`hover-lift bg-white/80 backdrop-blur-sm border-0 shadow-xl transition-all duration-1000 ${
            isVisible ? "animate-slide-in-right opacity-100" : "opacity-0"
          }`}
          style={{ animationDelay: "1000ms" }}
        >
          <CardHeader>
            <CardTitle className="flex items-center space-x-3">
              <Users className="w-6 h-6 text-blue-600" />
              <span>Member Status</span>
            </CardTitle>
            <CardDescription>Current member status distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                active: {
                  label: "Active",
                  color: "#22c55e",
                },
                expired: {
                  label: "Expired",
                  color: "#ef4444",
                },
                expiring: {
                  label: "Expiring Soon",
                  color: "#f59e0b",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={memberStatusData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    innerRadius={40}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {memberStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card
        className={`hover-lift bg-white/80 backdrop-blur-sm border-0 shadow-xl transition-all duration-1000 ${
          isVisible ? "animate-slide-up opacity-100" : "opacity-0"
        }`}
        style={{ animationDelay: "1200ms" }}
      >
        <CardHeader>
          <CardTitle className="flex items-center space-x-3">
            <Activity className="w-6 h-6 text-purple-600" />
            <span>Recent Activity</span>
          </CardTitle>
          <CardDescription>Latest member activities and system updates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activities.map((activity, index) => {
              const IconComponent = iconMap[activity.icon as keyof typeof iconMap] || Activity
              const colorClasses = {
                green: { bg: "bg-green-500/10", text: "text-green-600" },
                blue: { bg: "bg-blue-500/10", text: "text-blue-600" },
                orange: { bg: "bg-orange-500/10", text: "text-orange-600" },
                purple: { bg: "bg-purple-500/10", text: "text-purple-600" },
                red: { bg: "bg-red-500/10", text: "text-red-600" },
              }
              const colors = colorClasses[activity.color as keyof typeof colorClasses] || colorClasses.blue

              return (
                <div
                  key={activity.id}
                  className={`flex items-center space-x-4 p-4 rounded-xl hover:bg-gray-50/80 transition-all duration-300 stagger-item`}
                >
                  <div className={`w-12 h-12 rounded-2xl ${colors.bg} flex items-center justify-center hover-glow`}>
                    <IconComponent className={`w-6 h-6 ${colors.text}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                    <p className="text-xs text-gray-500">{activity.description}</p>
                    <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                  </div>
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
