export interface Member {
  id: number
  name: string
  email: string
  phone: string
  joinDate: string
  planName: string
  planStartDate: string
  planEndDate: string
  status: "active" | "expired" | "suspended"
  notes?: string
  avatar?: string
}

export interface Plan {
  id: number
  name: string
  durationDays: number
  price: number
  description: string
  isActive: boolean
  features: string[]
}

export interface Payment {
  id: number
  memberId: number
  memberName: string
  planName: string
  amount: number
  paymentDate: string
  paymentMethod: string
  notes?: string
}

export const mockPlans: Plan[] = [
  {
    id: 1,
    name: "Monthly Basic",
    durationDays: 30,
    price: 49.99,
    description: "Perfect for beginners starting their fitness journey",
    isActive: true,
    features: ["Gym access", "Basic equipment", "Locker room", "Free WiFi"],
  },
  {
    id: 2,
    name: "Monthly Premium",
    durationDays: 30,
    price: 79.99,
    description: "Complete access with personal training sessions",
    isActive: true,
    features: ["All Basic features", "Group classes", "Personal training", "Nutrition consultation", "Sauna access"],
  },
  {
    id: 3,
    name: "Quarterly Basic",
    durationDays: 90,
    price: 129.99,
    description: "3-month commitment with 10% savings",
    isActive: true,
    features: ["All Basic features", "10% discount", "Guest passes (2/month)", "Priority booking"],
  },
  {
    id: 4,
    name: "Quarterly Premium",
    durationDays: 90,
    price: 199.99,
    description: "3-month premium with maximum benefits",
    isActive: true,
    features: ["All Premium features", "15% discount", "Unlimited guest passes", "Meal planning", "Recovery sessions"],
  },
  {
    id: 5,
    name: "Annual Basic",
    durationDays: 365,
    price: 499.99,
    description: "Best value for committed fitness enthusiasts",
    isActive: true,
    features: ["All Basic features", "20% discount", "Free merchandise", "Birthday perks", "Freeze option"],
  },
  {
    id: 6,
    name: "Annual Premium",
    durationDays: 365,
    price: 799.99,
    description: "Ultimate fitness package with all benefits",
    isActive: true,
    features: ["All Premium features", "25% discount", "VIP treatment", "Exclusive events", "Home workout plans"],
  },
]

export const mockMembers: Member[] = [
  {
    id: 1,
    name: "John Smith",
    email: "john.smith@email.com",
    phone: "+1 (555) 123-4567",
    joinDate: "2024-01-15",
    planName: "Monthly Premium",
    planStartDate: "2024-01-15",
    planEndDate: "2024-02-14",
    status: "active",
    notes: "Interested in personal training sessions",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    phone: "+1 (555) 234-5678",
    joinDate: "2024-01-20",
    planName: "Monthly Premium",
    planStartDate: "2024-01-20",
    planEndDate: "2024-02-19",
    status: "active",
    notes: "Prefers morning workout sessions",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 3,
    name: "Mike Wilson",
    email: "mike.wilson@email.com",
    phone: "+1 (555) 345-6789",
    joinDate: "2023-12-01",
    planName: "Monthly Basic",
    planStartDate: "2023-12-01",
    planEndDate: "2023-12-31",
    status: "expired",
    notes: "Needs renewal reminder",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily.davis@email.com",
    phone: "+1 (555) 456-7890",
    joinDate: "2024-01-10",
    planName: "Quarterly Basic",
    planStartDate: "2024-01-10",
    planEndDate: "2024-04-09",
    status: "active",
    notes: "Yoga enthusiast, interested in classes",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 5,
    name: "David Brown",
    email: "david.brown@email.com",
    phone: "+1 (555) 567-8901",
    joinDate: "2024-01-25",
    planName: "Monthly Premium",
    planStartDate: "2024-01-25",
    planEndDate: "2024-02-24",
    status: "active",
    notes: "Powerlifter, needs heavy equipment access",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 6,
    name: "Lisa Garcia",
    email: "lisa.garcia@email.com",
    phone: "+1 (555) 678-9012",
    joinDate: "2023-11-15",
    planName: "Monthly Basic",
    planStartDate: "2023-11-15",
    planEndDate: "2023-12-15",
    status: "expired",
    notes: "Former member, interested in returning",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 7,
    name: "Tom Anderson",
    email: "tom.anderson@email.com",
    phone: "+1 (555) 789-0123",
    joinDate: "2024-01-05",
    planName: "Quarterly Premium",
    planStartDate: "2024-01-05",
    planEndDate: "2024-04-04",
    status: "active",
    notes: "Marathon runner, cardio focused",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 8,
    name: "Jennifer Lee",
    email: "jennifer.lee@email.com",
    phone: "+1 (555) 890-1234",
    joinDate: "2024-01-30",
    planName: "Monthly Basic",
    planStartDate: "2024-01-30",
    planEndDate: "2024-02-29",
    status: "active",
    notes: "New to fitness, needs guidance",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 9,
    name: "Robert Taylor",
    email: "robert.taylor@email.com",
    phone: "+1 (555) 901-2345",
    joinDate: "2024-02-01",
    planName: "Annual Premium",
    planStartDate: "2024-02-01",
    planEndDate: "2025-01-31",
    status: "active",
    notes: "VIP member, long-term commitment",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 10,
    name: "Amanda White",
    email: "amanda.white@email.com",
    phone: "+1 (555) 012-3456",
    joinDate: "2024-01-28",
    planName: "Monthly Premium",
    planStartDate: "2024-01-28",
    planEndDate: "2024-02-27",
    status: "active",
    notes: "Crossfit enthusiast, high intensity workouts",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 11,
    name: "Chris Martinez",
    email: "chris.martinez@email.com",
    phone: "+1 (555) 123-9876",
    joinDate: "2024-01-12",
    planName: "Quarterly Basic",
    planStartDate: "2024-01-12",
    planEndDate: "2024-04-11",
    status: "suspended",
    notes: "Payment issue, needs follow-up",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 12,
    name: "Rachel Green",
    email: "rachel.green@email.com",
    phone: "+1 (555) 234-8765",
    joinDate: "2024-02-05",
    planName: "Annual Basic",
    planStartDate: "2024-02-05",
    planEndDate: "2025-02-04",
    status: "active",
    notes: "Student discount applied, loves group classes",
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

export const mockPayments: Payment[] = [
  {
    id: 1,
    memberId: 1,
    memberName: "John Smith",
    planName: "Monthly Premium",
    amount: 79.99,
    paymentDate: "2024-01-15",
    paymentMethod: "Credit Card",
  },
  {
    id: 2,
    memberId: 2,
    memberName: "Sarah Johnson",
    planName: "Monthly Premium",
    amount: 79.99,
    paymentDate: "2024-01-20",
    paymentMethod: "Cash",
  },
  {
    id: 3,
    memberId: 3,
    memberName: "Mike Wilson",
    planName: "Monthly Basic",
    amount: 49.99,
    paymentDate: "2023-12-01",
    paymentMethod: "Debit Card",
  },
  {
    id: 4,
    memberId: 4,
    memberName: "Emily Davis",
    planName: "Quarterly Basic",
    amount: 129.99,
    paymentDate: "2024-01-10",
    paymentMethod: "Credit Card",
  },
  {
    id: 5,
    memberId: 5,
    memberName: "David Brown",
    planName: "Monthly Premium",
    amount: 79.99,
    paymentDate: "2024-01-25",
    paymentMethod: "Cash",
  },
  {
    id: 6,
    memberId: 7,
    memberName: "Tom Anderson",
    planName: "Quarterly Premium",
    amount: 199.99,
    paymentDate: "2024-01-05",
    paymentMethod: "Bank Transfer",
  },
  {
    id: 7,
    memberId: 8,
    memberName: "Jennifer Lee",
    planName: "Monthly Basic",
    amount: 49.99,
    paymentDate: "2024-01-30",
    paymentMethod: "Credit Card",
  },
  {
    id: 8,
    memberId: 9,
    memberName: "Robert Taylor",
    planName: "Annual Premium",
    amount: 799.99,
    paymentDate: "2024-02-01",
    paymentMethod: "Credit Card",
  },
  {
    id: 9,
    memberId: 10,
    memberName: "Amanda White",
    planName: "Monthly Premium",
    amount: 79.99,
    paymentDate: "2024-01-28",
    paymentMethod: "Debit Card",
  },
  {
    id: 10,
    memberId: 12,
    memberName: "Rachel Green",
    planName: "Annual Basic",
    amount: 499.99,
    paymentDate: "2024-02-05",
    paymentMethod: "Credit Card",
  },
]

export const revenueData = [
  { month: "Aug", revenue: 4500, members: 45 },
  { month: "Sep", revenue: 5200, members: 52 },
  { month: "Oct", revenue: 4800, members: 48 },
  { month: "Nov", revenue: 6100, members: 61 },
  { month: "Dec", revenue: 5800, members: 58 },
  { month: "Jan", revenue: 6500, members: 65 },
]

export const memberStatusData = [
  { name: "Active", value: 85, color: "#22c55e" },
  { name: "Expired", value: 12, color: "#ef4444" },
  { name: "Expiring Soon", value: 8, color: "#f59e0b" },
]

// Helper functions
export function getMockStats() {
  const activeMembers = mockMembers.filter((m) => m.status === "active").length
  const expiredMembers = mockMembers.filter((m) => m.status === "expired").length
  const suspendedMembers = mockMembers.filter((m) => m.status === "suspended").length
  const totalRevenue = mockPayments.reduce((sum, payment) => sum + payment.amount, 0)

  // Calculate this month's revenue (February 2024)
  const thisMonth = new Date().getMonth()
  const thisYear = new Date().getFullYear()
  const monthlyRevenue = mockPayments
    .filter((p) => {
      const paymentDate = new Date(p.paymentDate)
      return paymentDate.getMonth() === thisMonth && paymentDate.getFullYear() === thisYear
    })
    .reduce((sum, payment) => sum + payment.amount, 0)

  // Calculate expiring members (within 7 days)
  const today = new Date()
  const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
  const expiringMembers = mockMembers.filter((m) => {
    const endDate = new Date(m.planEndDate)
    return m.status === "active" && endDate >= today && endDate <= nextWeek
  }).length

  // Calculate new members this month
  const newMembersThisMonth = mockMembers.filter((m) => {
    const joinDate = new Date(m.joinDate)
    return joinDate.getMonth() === thisMonth && joinDate.getFullYear() === thisYear
  }).length

  return {
    totalMembers: mockMembers.length,
    activeMembers,
    expiredMembers,
    suspendedMembers,
    expiringMembers,
    totalRevenue,
    monthlyRevenue,
    newMembersThisMonth,
    averageRevenuePerMember: totalRevenue / mockMembers.length,
    memberRetentionRate: (activeMembers / mockMembers.length) * 100,
  }
}

export function getRecentActivities() {
  return [
    {
      id: 1,
      type: "new_member",
      title: "New member joined: Amanda White",
      description: "Signed up for Monthly Premium plan",
      time: "2 hours ago",
      icon: "UserPlus",
      color: "green",
    },
    {
      id: 2,
      type: "payment",
      title: "Payment received from Robert Taylor",
      description: "$799.99 for Annual Premium plan",
      time: "5 hours ago",
      icon: "CreditCard",
      color: "blue",
    },
    {
      id: 3,
      type: "expiry_warning",
      title: "Membership expiring soon: John Smith",
      description: "Monthly Premium expires in 3 days",
      time: "1 day ago",
      icon: "AlertCircle",
      color: "orange",
    },
    {
      id: 4,
      type: "class_booking",
      title: "Class fully booked: Evening Yoga",
      description: "All 20 spots filled for tonight's session",
      time: "2 days ago",
      icon: "Calendar",
      color: "purple",
    },
    {
      id: 5,
      type: "member_update",
      title: "Member status updated: Chris Martinez",
      description: "Account suspended due to payment issue",
      time: "3 days ago",
      icon: "UserX",
      color: "red",
    },
  ]
}
