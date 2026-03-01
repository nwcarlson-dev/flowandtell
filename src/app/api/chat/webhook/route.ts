import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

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
    const formData = await req.formData();
    const body = formData.get("Body")?.toString() ?? "";

    // Expected format: [sessionId] reply text
    const match = body.match(/^\[([^\]]+)\]\s*([\s\S]+)$/);

    if (!match) {
      // No session ID found — can't route the reply
      return new NextResponse(
        '<?xml version="1.0" encoding="UTF-8"?><Response></Response>',
        { headers: { "Content-Type": "text/xml" } }
      );
    }

    const sessionId = match[1];
    const replyText = match[2].trim();

    await ensureDir();

    const messages = await readChat(sessionId);
    messages.push({ role: "owner", text: replyText, timestamp: new Date().toISOString() });
    await writeChat(sessionId, messages);

    return new NextResponse(
      '<?xml version="1.0" encoding="UTF-8"?><Response></Response>',
      { headers: { "Content-Type": "text/xml" } }
    );
  } catch (e) {
    console.error("Webhook error:", e);
    return new NextResponse(
      '<?xml version="1.0" encoding="UTF-8"?><Response></Response>',
      { headers: { "Content-Type": "text/xml" }, status: 500 }
    );
  }
}
