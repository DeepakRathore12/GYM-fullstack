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

    const plans = await sql`
      SELECT id, name, duration_days, price, description, is_active
      FROM membership_plans
      WHERE user_id = ${userId} AND is_active = true
      ORDER BY price ASC
    `

    const formattedPlans = plans.map((plan) => ({
      id: plan.id,
      name: plan.name,
      durationDays: plan.duration_days,
      price: Number.parseFloat(plan.price),
      description: plan.description,
      isActive: plan.is_active,
    }))

    return NextResponse.json(formattedPlans)
  } catch (error) {
    console.error("Get plans error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
