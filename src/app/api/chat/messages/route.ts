import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data", "chats");

interface Message {
  role: "visitor" | "owner";
  text: string;
  timestamp: string;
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

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get("sessionId");

  if (!sessionId) {
    return NextResponse.json({ error: "Missing sessionId" }, { status: 400 });
  }

  const messages = await readChat(sessionId);
  return NextResponse.json({ messages });
}
