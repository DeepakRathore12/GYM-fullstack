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

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any

      const users = await sql`
        SELECT id, name, email, gym_name
        FROM users
        WHERE id = ${decoded.userId}
      `

      if (users.length === 0) {
        return NextResponse.json({ message: "User not found" }, { status: 404 })
      }

      const user = users[0]

      return NextResponse.json({
        id: user.id,
        name: user.name,
        email: user.email,
        gymName: user.gym_name,
      })
    } catch (jwtError) {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 })
    }
  } catch (error) {
    console.error("Auth check error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
