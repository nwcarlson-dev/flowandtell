import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import twilio from "twilio";

const DATA_DIR = path.join(process.cwd(), "data", "chats");

interface Message {
  role: "visitor" | "owner";
  text: string;
  timestamp: string;
}

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readChat(sessionId: string): Promise<Message[]> {
  const file = path.join(DATA_DIR, `${sessionId}.json`);
  try {
    const raw = await fs.readFile(file, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeChat(sessionId: string, messages: Message[]) {
  const file = path.join(DATA_DIR, `${sessionId}.json`);
  await fs.writeFile(file, JSON.stringify(messages, null, 2));
}

export async function POST(req: NextRequest) {
  try {
    const { sessionId, message } = await req.json();

    if (!sessionId || !message) {
      return NextResponse.json({ error: "Missing sessionId or message" }, { status: 400 });
    }

    await ensureDir();

    const messages = await readChat(sessionId);
    messages.push({ role: "visitor", text: message, timestamp: new Date().toISOString() });
    await writeChat(sessionId, messages);

    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const twilioPhone = process.env.TWILIO_PHONE_NUMBER;
    const yourPhone = process.env.YOUR_PHONE_NUMBER;

    if (accountSid && authToken && twilioPhone && yourPhone) {
      const client = twilio(accountSid, authToken);
      await client.messages.create({
        body: `[${sessionId}] ${message}`,
        from: twilioPhone,
        to: yourPhone,
      });
    }

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("Chat send error:", e);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
