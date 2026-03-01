import { NextRequest, NextResponse } from "next/server";
import { readSession, writeSession } from "@/lib/chat";

export async function POST(req: NextRequest) {
  try {
    const { sessionId, token, message } = await req.json();

    if (!sessionId || !token || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const session = await readSession(sessionId);

    if (!session.replyToken || session.replyToken !== token) {
      return NextResponse.json({ error: "Invalid token" }, { status: 403 });
    }

    let cleanMessage = message;
    const sigIndex = cleanMessage.indexOf("\n--");
    if (sigIndex !== -1) {
      cleanMessage = cleanMessage.substring(0, sigIndex);
    }
    if (cleanMessage.startsWith("--")) {
      cleanMessage = "";
    }
    cleanMessage = cleanMessage.trim();

    if (!cleanMessage) {
      return NextResponse.json({ error: "Empty message after signature removal" }, { status: 400 });
    }

    session.messages.push({ role: "owner", text: cleanMessage, timestamp: new Date().toISOString() });
    await writeSession(sessionId, session);

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("Reply error:", e);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
