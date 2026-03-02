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
    const { sessionId, name, company, email, phone, preference } = await req.json();

    if (!sessionId) {
      return NextResponse.json({ error: "Missing sessionId" }, { status: 400 });
    }

    if (!email && !phone) {
      return NextResponse.json({ error: "At least one contact method required" }, { status: 400 });
    }

    const session = await readSession(sessionId);
    session.contact = { name, company, email, phone, preference };
    await writeSession(sessionId, session);

    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_APP_PASSWORD;
    const notifyEmail = process.env.NOTIFICATION_EMAIL || gmailUser;

    if (gmailUser && gmailPass && notifyEmail) {
      try {
        const origin = req.headers.get("origin") || req.headers.get("x-forwarded-host") || "https://flowandtell.dev";
        const host = origin.startsWith("http") ? origin : `https://${origin}`;
        const replyUrl = `${host}/chat/reply/${sessionId}?t=${session.replyToken}`;
        const shortId = sessionId.slice(0, 8);

        const lastVisitorMsg = [...session.messages].reverse().find((m) => m.role === "visitor");

        const lines = [
          `A visitor left their contact information on Flow & Tell:`,
          ``,
          `Name: ${name || "Not provided"}`,
          `Company: ${company || "Not provided"}`,
          `Email: ${email || "Not provided"}`,
          `Phone: ${phone || "Not provided"}`,
          ...(preference ? [`Preferred contact: ${preference.charAt(0).toUpperCase() + preference.slice(1)}`] : []),
          ``,
        ];

        if (lastVisitorMsg) {
          lines.push(`Their message:`, `"${lastVisitorMsg.text}"`, ``);
        }

        lines.push(`View conversation:`, replyUrl);

        const transporter = getTransporter();
        await transporter.sendMail({
          from: `"Flow & Tell Chat" <${gmailUser}>`,
          to: notifyEmail,
          subject: `Contact info from visitor [${shortId}]`,
          text: lines.join("\n"),
        });
      } catch (emailErr) {
        console.error("Email notification failed:", emailErr);
      }
    }

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("Contact submit error:", e);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
