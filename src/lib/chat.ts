import { Redis } from "@upstash/redis";

const redis = new Redis({
  url: (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL)!,
  token: (process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN)!,
});

const KEY_PREFIX = "chat:";
const TTL_SECONDS = 60 * 60 * 24 * 30; // 30 days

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

export async function readSession(sessionId: string): Promise<ChatSession> {
  try {
    const data = await redis.get<ChatSession>(`${KEY_PREFIX}${sessionId}`);
    if (!data) return { replyToken: "", messages: [] };
    if (Array.isArray(data)) {
      return { replyToken: "", messages: data };
    }
    return data;
  } catch {
    return { replyToken: "", messages: [] };
  }
}

export async function writeSession(sessionId: string, session: ChatSession) {
  await redis.set(`${KEY_PREFIX}${sessionId}`, session, { ex: TTL_SECONDS });
}
