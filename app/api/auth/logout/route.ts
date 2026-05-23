import { NextResponse } from "next/server"

export async function POST() {
  const response = NextResponse.json({ success: true })
  response.cookies.set("cc_session", "", {
    path: "/",
    expires: new Date(0),
  })
  return response
}
