"use client";

import { useState, useRef, useEffect, useCallback } from "react";

interface Message {
  role: "visitor" | "owner";
  text: string;
  timestamp: string;
}

function getSessionId(): string {
  const key = "flowandtell-chat-session";
  let id = localStorage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(key, id);
  }
  return id;
}

function loadLocalMessages(sessionId: string): Message[] {
  try {
    const raw = localStorage.getItem(`flowandtell-msgs-${sessionId}`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalMessages(sessionId: string, msgs: Message[]) {
  try {
    localStorage.setItem(`flowandtell-msgs-${sessionId}`, JSON.stringify(msgs));
  } catch { /* quota exceeded */ }
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [waitingForReply, setWaitingForReply] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [submittingContact, setSubmittingContact] = useState(false);

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preference, setPreference] = useState("");

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const sessionIdRef = useRef<string>("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasVisitorMessage = useRef(false);

  useEffect(() => {
    const sid = getSessionId();
    sessionIdRef.current = sid;
    const saved = loadLocalMessages(sid);
    if (saved.length > 0) {
      setMessages(saved);
      hasVisitorMessage.current = saved.some((m) => m.role === "visitor");
    }
  }, []);

  useEffect(() => {
    function handleOpenChat() {
      setOpen(true);
    }
    window.addEventListener("open-chat", handleOpenChat);
    return () => window.removeEventListener("open-chat", handleOpenChat);
  }, []);

  const fetchMessages = useCallback(async () => {
    if (!sessionIdRef.current) return;
    try {
      const res = await fetch(`/api/chat/messages?sessionId=${sessionIdRef.current}`);
      if (res.ok) {
        const data = await res.json();
        const serverMsgs: Message[] = data.messages ?? [];

        if (serverMsgs.length > 0) {
          setMessages(serverMsgs);
          saveLocalMessages(sessionIdRef.current, serverMsgs);

          const hasOwnerReply = serverMsgs.some((m) => m.role === "owner");
          if (hasOwnerReply && waitingForReply) {
            setWaitingForReply(false);
            if (timerRef.current) {
              clearTimeout(timerRef.current);
              timerRef.current = null;
            }
          }
        }
      }
    } catch {
      /* retry on next poll */
    }
  }, [waitingForReply]);

  useEffect(() => {
    if (!open) return;
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, [open, fetchMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, showContactForm]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function startReplyTimer() {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setWaitingForReply(false);
      setShowContactForm(true);
    }, 60000);
  }

  async function handleSend() {
    const text = input.trim();
    if (!text || sending) return;
    setSending(true);
    setInput("");

    const optimistic: Message = { role: "visitor", text, timestamp: new Date().toISOString() };
    setMessages((prev) => {
      const updated = [...prev, optimistic];
      saveLocalMessages(sessionIdRef.current, updated);
      return updated;
    });

    try {
      await fetch("/api/chat/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: sessionIdRef.current, message: text }),
      });

      if (!hasVisitorMessage.current) {
        hasVisitorMessage.current = true;
        setWaitingForReply(true);
        startReplyTimer();
      }
    } catch {
      /* message stored optimistically */
    }
    setSending(false);
  }

  async function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!contactEmail.trim() && !phone.trim()) return;
    setSubmittingContact(true);

    try {
      await fetch("/api/chat/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: sessionIdRef.current,
          name: name.trim() || undefined,
          company: company.trim() || undefined,
          email: contactEmail.trim() || undefined,
          phone: phone.trim() || undefined,
          preference: preference || undefined,
        }),
      });
      setContactSubmitted(true);
    } catch {
      /* silent */
    }
    setSubmittingContact(false);
  }

  const hasPhone = phone.trim().length > 0;
  const hasEmail = contactEmail.trim().length > 0;
  const hasAnyContact = hasPhone || hasEmail;
  const needsPreference = hasPhone;

  useEffect(() => {
    if (!hasPhone) setPreference("");
  }, [hasPhone]);

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-accent)] text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
          aria-label="Open chat"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      )}

      {open && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[520px] w-[360px] flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-accent)] px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-white">Flow & Tell</p>
              <p className="text-xs text-white/70">We typically reply in a few minutes</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="flex h-7 w-7 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/20 hover:text-white"
              aria-label="Close chat"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M2 2L12 12M12 2L2 12" />
              </svg>
            </button>
          </div>

          {/* Messages area */}
          <div className="flex-1 overflow-y-auto px-4 py-4">
            {messages.length === 0 && (
              <div className="flex h-full items-center justify-center">
                <p className="text-center text-sm text-[var(--color-text-muted)]">
                  Send us a message and we&rsquo;ll get back to you shortly.
                </p>
              </div>
            )}

            <div className="space-y-3">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "visitor" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      msg.role === "visitor"
                        ? "rounded-br-md bg-[var(--color-accent)] text-white"
                        : "rounded-bl-md bg-[var(--color-bg)] text-[var(--color-text)]"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {waitingForReply && (
              <div className="mt-4 flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
                <span className="flex gap-1">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--color-text-muted)]" style={{ animationDelay: "0ms" }} />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--color-text-muted)]" style={{ animationDelay: "150ms" }} />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--color-text-muted)]" style={{ animationDelay: "300ms" }} />
                </span>
                We&rsquo;ve been notified — hang tight!
              </div>
            )}

            {showContactForm && !contactSubmitted && (
              <div className="mt-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4">
                <p className="mb-3 text-sm font-medium text-[var(--color-text)]">
                  We&rsquo;re not available right now. Leave your details and we&rsquo;ll reach out!
                </p>
                <form onSubmit={handleContactSubmit} className="space-y-2.5">
                  <input
                    type="text"
                    placeholder="Name (optional)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)]"
                  />
                  <input
                    type="text"
                    placeholder="Company (optional)"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)]"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)]"
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)]"
                  />

                  {needsPreference && (
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-[var(--color-text-muted)]">Preferred contact method</p>
                      <div className="flex flex-wrap gap-2">
                        {["call", "text", ...(hasEmail ? ["email"] : [])].map((opt) => (
                          <label
                            key={opt}
                            className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                              preference === opt
                                ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
                                : "border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)]"
                            }`}
                          >
                            <input
                              type="radio"
                              name="preference"
                              value={opt}
                              checked={preference === opt}
                              onChange={(e) => setPreference(e.target.value)}
                              className="sr-only"
                            />
                            {opt.charAt(0).toUpperCase() + opt.slice(1)}
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {!hasAnyContact && (
                    <p className="text-xs text-[var(--color-text-muted)]">Please provide at least one contact method.</p>
                  )}

                  <button
                    type="submit"
                    disabled={!hasAnyContact || (needsPreference && !preference) || submittingContact}
                    className="w-full rounded-lg bg-[var(--color-accent)] py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)] disabled:opacity-40"
                  >
                    {submittingContact ? "Sending..." : "Submit"}
                  </button>
                </form>
              </div>
            )}

            {contactSubmitted && (
              <div className="mt-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4 text-center">
                <p className="text-sm font-medium text-[var(--color-text)]">Thanks! We&rsquo;ll be in touch soon.</p>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="border-t border-[var(--color-border)] px-3 py-3">
            <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm text-[var(--color-text)] outline-none transition-colors placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)]"
              />
              <button
                type="submit"
                disabled={!input.trim() || sending}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent)] text-white transition-colors hover:bg-[var(--color-accent-hover)] disabled:opacity-40"
                aria-label="Send message"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2L7 9" />
                  <path d="M14 2L9.5 14L7 9L2 6.5L14 2Z" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
