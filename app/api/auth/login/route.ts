import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import crypto from "crypto"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 })
    }

    // Find the user by email
    let user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    })

    if (!user) {
      // Dynamic user creation for easy signup/testing
      const newSupabaseId = crypto.randomUUID()
      user = await prisma.user.create({
        data: {
          email: email.toLowerCase(),
          supabaseId: newSupabaseId,
          name: email.split("@")[0],
          role: "STUDENT",
        },
      })
    } else if (!user.supabaseId) {
      // Ensure supabaseId is set so they can integrate with existing records
      const newSupabaseId = crypto.randomUUID()
      user = await prisma.user.update({
        where: { id: user.id },
        data: { supabaseId: newSupabaseId },
      })
    }

    const sessionUser = {
      id: user.supabaseId,
      email: user.email,
      user_metadata: {
        name: user.name,
      },
    }

    const response = NextResponse.json({ user: sessionUser })
    
    // Set the cookie for server-side auth matching
    response.cookies.set("cc_session", JSON.stringify(sessionUser), {
      path: "/",
      maxAge: 86400, // 1 day
      sameSite: "lax",
      httpOnly: false, // Accessible by both client & server
    })

    return response
  } catch (error: any) {
    console.error("Local login API error:", error)
    return NextResponse.json({ error: error.message || "Authentication failed" }, { status: 500 })
  }
}
