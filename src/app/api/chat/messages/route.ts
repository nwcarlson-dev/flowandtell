import { NextRequest, NextResponse } from "next/server";
import { readSession } from "@/lib/chat";

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get("sessionId");

  if (!sessionId) {
    return NextResponse.json({ error: "Missing sessionId" }, { status: 400 });
  }

  const session = await readSession(sessionId);
  return NextResponse.json({ messages: session.messages });
}
