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

    const members = await sql`
      SELECT 
        m.id,
        m.name,
        m.email,
        m.phone,
        m.join_date,
        m.plan_start_date,
        m.plan_end_date,
        m.status,
        m.notes,
        mp.name as plan_name
      FROM members m
      LEFT JOIN membership_plans mp ON m.plan_id = mp.id
      WHERE m.user_id = ${userId}
      ORDER BY m.created_at DESC
    `

    const formattedMembers = members.map((member) => ({
      id: member.id,
      name: member.name,
      email: member.email,
      phone: member.phone,
      joinDate: member.join_date,
      planStartDate: member.plan_start_date,
      planEndDate: member.plan_end_date,
      status: member.status,
      notes: member.notes,
      planName: member.plan_name,
    }))

    return NextResponse.json(formattedMembers)
  } catch (error) {
    console.error("Get members error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ message: "No token provided" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any
    const userId = decoded.userId

    const { name, email, phone, planId, notes } = await request.json()

    if (!name || !planId) {
      return NextResponse.json({ message: "Name and plan are required" }, { status: 400 })
    }

    // Get plan details
    const plans = await sql`
      SELECT duration_days, price FROM membership_plans 
      WHERE id = ${planId} AND user_id = ${userId}
    `

    if (plans.length === 0) {
      return NextResponse.json({ message: "Plan not found" }, { status: 404 })
    }

    const plan = plans[0]
    const joinDate = new Date()
    const planStartDate = new Date()
    const planEndDate = new Date()
    planEndDate.setDate(planEndDate.getDate() + plan.duration_days)

    // Create member
    const result = await sql`
      INSERT INTO members (
        user_id, name, email, phone, join_date, plan_id, 
        plan_start_date, plan_end_date, status, notes
      )
      VALUES (
        ${userId}, ${name}, ${email}, ${phone}, ${joinDate.toISOString().split("T")[0]}, 
        ${planId}, ${planStartDate.toISOString().split("T")[0]}, 
        ${planEndDate.toISOString().split("T")[0]}, 'active', ${notes}
      )
      RETURNING id
    `

    const memberId = result[0].id

    // Create payment record
    await sql`
      INSERT INTO payments (member_id, plan_id, amount, payment_date, payment_method)
      VALUES (${memberId}, ${planId}, ${plan.price}, ${joinDate.toISOString().split("T")[0]}, 'cash')
    `

    return NextResponse.json({
      message: "Member created successfully",
      id: memberId,
    })
  } catch (error) {
    console.error("Create member error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
