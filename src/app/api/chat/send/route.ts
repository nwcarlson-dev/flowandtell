import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { readSession, writeSession } from "@/lib/chat";

function getTransporter() {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    const { sessionId, message } = await req.json();

    if (!sessionId || !message) {
      return NextResponse.json({ error: "Missing sessionId or message" }, { status: 400 });
    }

    let session;
    try {
      session = await readSession(sessionId);
    } catch (readErr) {
      console.error("Redis read failed:", readErr);
      return NextResponse.json({ error: "storage_read_failed" }, { status: 500 });
    }

    if (!session.replyToken) {
      session.replyToken = crypto.randomUUID();
    }

    session.messages.push({ role: "visitor", text: message, timestamp: new Date().toISOString() });

    try {
      await writeSession(sessionId, session);
    } catch (writeErr) {
      console.error("Redis write failed:", writeErr);
      return NextResponse.json({ error: "storage_write_failed" }, { status: 500 });
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_APP_PASSWORD;
    const notifyEmail = process.env.NOTIFICATION_EMAIL || gmailUser;

    if (gmailUser && gmailPass && notifyEmail) {
      try {
        const origin = req.headers.get("origin") || req.headers.get("x-forwarded-host") || "https://flowandtell.dev";
        const host = origin.startsWith("http") ? origin : `https://${origin}`;
        const replyUrl = `${host}/chat/reply/${sessionId}?t=${session.replyToken}`;
        const shortId = sessionId.slice(0, 8);

        const transporter = getTransporter();
        await transporter.sendMail({
          from: `"Flow & Tell Chat" <${gmailUser}>`,
          to: notifyEmail,
          subject: `New chat message [${shortId}]`,
          text: [
            `A visitor sent you a message on Flow & Tell:`,
            ``,
            `"${message}"`,
            ``,
            `Reply here:`,
            replyUrl,
          ].join("\n"),
        });
      } catch (emailErr) {
        console.error("Email notification failed:", emailErr);
      }
    }

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("Chat send error:", e);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
