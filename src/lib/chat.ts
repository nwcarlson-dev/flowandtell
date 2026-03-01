import fs from "fs/promises";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data", "chats");

export interface Message {
  role: "visitor" | "owner";
  text: string;
  timestamp: string;
}

export interface ChatSession {
  replyToken: string;
  contact?: {
    name?: string;
    company?: string;
    email?: string;
    phone?: string;
    preference?: string;
  };
  messages: Message[];
}

export async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function readSession(sessionId: string): Promise<ChatSession> {
  const file = path.join(DATA_DIR, `${sessionId}.json`);
  try {
    const raw = await fs.readFile(file, "utf-8");
    const data = JSON.parse(raw);
    if (Array.isArray(data)) {
      return { replyToken: "", messages: data };
    }
    return data;
  } catch {
    return { replyToken: "", messages: [] };
  }
}

export async function writeSession(sessionId: string, session: ChatSession) {
  await ensureDir();
  const file = path.join(DATA_DIR, `${sessionId}.json`);
  await fs.writeFile(file, JSON.stringify(session, null, 2));
}
