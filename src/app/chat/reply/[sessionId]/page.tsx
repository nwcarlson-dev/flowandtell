"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useSearchParams } from "next/navigation";

interface Message {
  role: "visitor" | "owner";
  text: string;
  timestamp: string;
}

export default function ReplyPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const sessionId = params.sessionId as string;
  const token = searchParams.get("t") || "";

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [validated, setValidated] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const fetchMessages = useCallback(async () => {
    try {
      const res = await fetch(`/api/chat/messages?sessionId=${sessionId}`);
      if (res.ok) {
        const data = await res.json();
        setMessages(data.messages ?? []);
        setValidated(true);
      }
    } catch {
      setError("Failed to load conversation.");
    }
  }, [sessionId]);

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, [fetchMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || sending) return;
    setSending(true);
    setError("");

    try {
      const res = await fetch("/api/chat/reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, token, message: text }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Failed to send reply.");
        setSending(false);
        return;
      }

      setInput("");
      await fetchMessages();
    } catch {
      setError("Failed to send reply.");
    }
    setSending(false);
  }

  if (!validated && !error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-gray-500">Loading conversation...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <header className="border-b border-gray-200 bg-white px-6 py-4">
        <h1 className="text-lg font-semibold text-gray-900">Flow & Tell — Chat Reply</h1>
        <p className="text-sm text-gray-500">Session {sessionId.slice(0, 8)}</p>
      </header>

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col p-6">
        <div className="flex-1 space-y-3 overflow-y-auto rounded-xl border border-gray-200 bg-white p-4">
          {messages.length === 0 && (
            <p className="text-center text-sm text-gray-400">No messages yet.</p>
          )}
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === "visitor" ? "justify-start" : "justify-end"}`}>
              <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === "visitor"
                  ? "rounded-bl-md bg-gray-100 text-gray-900"
                  : "rounded-br-md bg-blue-600 text-white"
              }`}>
                <p>{msg.text}</p>
                <p className={`mt-1 text-[10px] ${msg.role === "visitor" ? "text-gray-400" : "text-blue-200"}`}>
                  {new Date(msg.timestamp).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {error && (
          <p className="mt-2 text-sm text-red-600">{error}</p>
        )}

        <form onSubmit={handleSend} className="mt-4 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your reply..."
            className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            disabled={!input.trim() || sending}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-40"
          >
            {sending ? "Sending..." : "Reply"}
          </button>
        </form>
      </main>
    </div>
  );
}
