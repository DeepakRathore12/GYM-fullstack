import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ message: "No token provided" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any
    const userId = decoded.userId

    // Get members expiring in the next 3 days
    const expiringMembers = await sql`
      SELECT m.id, m.name, m.email, m.phone, m.plan_end_date, mp.name as plan_name
      FROM members m
      JOIN membership_plans mp ON m.plan_id = mp.id
      WHERE m.user_id = ${userId} 
        AND m.status = 'active'
        AND m.plan_end_date BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '3 days'
    `

    let sentCount = 0

    for (const member of expiringMembers) {
      const daysUntilExpiry = Math.ceil(
        (new Date(member.plan_end_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24),
      )

      const message = `Hi ${member.name}, your ${member.plan_name} membership expires in ${daysUntilExpiry} day(s) on ${new Date(member.plan_end_date).toLocaleDateString()}. Please renew to continue enjoying our services.`

      // Send SMS if phone number exists
      if (member.phone) {
        try {
          await sendSMS(member.phone, message)

          // Log notification
          await sql`
            INSERT INTO notifications (user_id, member_id, type, message, status, sent_at)
            VALUES (${userId}, ${member.id}, 'sms', ${message}, 'sent', CURRENT_TIMESTAMP)
          `
          sentCount++
        } catch (error) {
          console.error("SMS send failed:", error)
          await sql`
            INSERT INTO notifications (user_id, member_id, type, message, status, error_message)
            VALUES (${userId}, ${member.id}, 'sms', ${message}, 'failed', ${error.message})
          `
        }
      }

      // Send email if email exists
      if (member.email) {
        try {
          await sendEmail(member.email, "Membership Renewal Reminder", message)

          // Log notification
          await sql`
            INSERT INTO notifications (user_id, member_id, type, subject, message, status, sent_at)
            VALUES (${userId}, ${member.id}, 'email', 'Membership Renewal Reminder', ${message}, 'sent', CURRENT_TIMESTAMP)
          `
          sentCount++
        } catch (error) {
          console.error("Email send failed:", error)
          await sql`
            INSERT INTO notifications (user_id, member_id, type, subject, message, status, error_message)
            VALUES (${userId}, ${member.id}, 'email', 'Membership Renewal Reminder', ${message}, 'failed', ${error.message})
          `
        }
      }
    }

    return NextResponse.json({
      message: `Sent ${sentCount} notifications to ${expiringMembers.length} members`,
      sentCount,
      totalMembers: expiringMembers.length,
    })
  } catch (error) {
    console.error("Send reminders error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}

async function sendSMS(phone: string, message: string) {
  if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN) {
    throw new Error("Twilio credentials not configured")
  }

  const accountSid = process.env.TWILIO_ACCOUNT_SID
  const authToken = process.env.TWILIO_AUTH_TOKEN
  const fromPhone = process.env.TWILIO_PHONE_NUMBER

  const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${accountSid}:${authToken}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      From: fromPhone!,
      To: phone,
      Body: message,
    }),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Twilio API error: ${error}`)
  }

  return response.json()
}

async function sendEmail(to: string, subject: string, message: string) {
  if (!process.env.SENDGRID_API_KEY) {
    throw new Error("SendGrid API key not configured")
  }

  const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.SENDGRID_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      personalizations: [
        {
          to: [{ email: to }],
          subject: subject,
        },
      ],
      from: {
        email: process.env.FROM_EMAIL || "noreply@gymflow.com",
        name: "GymFlow",
      },
      content: [
        {
          type: "text/plain",
          value: message,
        },
      ],
    }),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`SendGrid API error: ${error}`)
  }

  return response.json()
}
