import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ message: "No token provided" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any
    const userId = decoded.userId

    // Get member counts
    const memberStats = await sql`
      SELECT 
        COUNT(*) as total_members,
        COUNT(CASE WHEN status = 'active' THEN 1 END) as active_members,
        COUNT(CASE WHEN status = 'expired' THEN 1 END) as expired_members,
        COUNT(CASE WHEN status = 'active' AND plan_end_date <= CURRENT_DATE + INTERVAL '7 days' THEN 1 END) as expiring_members
      FROM members 
      WHERE user_id = ${userId}
    `

    // Get revenue stats
    const revenueStats = await sql`
      SELECT 
        COALESCE(SUM(amount), 0) as total_revenue,
        COALESCE(SUM(CASE WHEN payment_date >= DATE_TRUNC('month', CURRENT_DATE) THEN amount END), 0) as monthly_revenue
      FROM payments p
      JOIN members m ON p.member_id = m.id
      WHERE m.user_id = ${userId}
    `

    // Get new members this month
    const newMembersStats = await sql`
      SELECT COUNT(*) as new_members_this_month
      FROM members
      WHERE user_id = ${userId}
        AND join_date >= DATE_TRUNC('month', CURRENT_DATE)
    `

    const stats = {
      totalMembers: Number.parseInt(memberStats[0].total_members),
      activeMembers: Number.parseInt(memberStats[0].active_members),
      expiredMembers: Number.parseInt(memberStats[0].expired_members),
      expiringMembers: Number.parseInt(memberStats[0].expiring_members),
      totalRevenue: Number.parseFloat(revenueStats[0].total_revenue),
      monthlyRevenue: Number.parseFloat(revenueStats[0].monthly_revenue),
      newMembersThisMonth: Number.parseInt(newMembersStats[0].new_members_this_month),
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error("Dashboard stats error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
