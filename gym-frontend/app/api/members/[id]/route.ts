import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ message: "No token provided" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any
    const userId = decoded.userId
    const memberId = params.id

    const { name, email, phone, status, notes } = await request.json()

    if (!name) {
      return NextResponse.json({ message: "Name is required" }, { status: 400 })
    }

    // Update member
    await sql`
      UPDATE members 
      SET name = ${name}, email = ${email}, phone = ${phone}, 
          status = ${status}, notes = ${notes}, updated_at = CURRENT_TIMESTAMP
      WHERE id = ${memberId} AND user_id = ${userId}
    `

    return NextResponse.json({
      message: "Member updated successfully",
    })
  } catch (error) {
    console.error("Update member error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ message: "No token provided" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any
    const userId = decoded.userId
    const memberId = params.id

    // Delete member (payments will be cascade deleted)
    await sql`
      DELETE FROM members 
      WHERE id = ${memberId} AND user_id = ${userId}
    `

    return NextResponse.json({
      message: "Member deleted successfully",
    })
  } catch (error) {
    console.error("Delete member error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
