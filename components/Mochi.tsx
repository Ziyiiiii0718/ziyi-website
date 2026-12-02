"use client";

import { useEffect, useRef, useState } from "react";
import { CatFace, Paw } from "./Icons";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING: Msg = { role: "assistant", content: "Hi! I'm Mochi, Ziyi's AI cat. Ask me anything about her. Mrrp!" };
const SUGGESTIONS = ["What does Ziyi study?", "Is she open to co-op?", "What has she built?"];

/** The floating cat + chat window. Talks to /api/chat. */
export default function Mochi() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const open = () => setOpen(true);
    window.addEventListener("open-mochi", open);
    return () => window.removeEventListener("open-mochi", open);
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  async function ask(q: string) {
    const text = q.trim();
    if (!text || busy) return;
    const next = [...msgs, { role: "user" as const, content: text }];
    setMsgs(next);
    setDraft("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: next.filter((m) => m !== GREETING) }),
      });
      const data = (await res.json()) as { reply?: string };
      setMsgs((m) => [...m, { role: "assistant", content: data.reply || "Mrrp? Something went wrong." }]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", content: "Mochi lost the connection. Try again?" }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mochi">
      {open && (
        <div className="mochi-panel" role="dialog" aria-label="Chat with Mochi">
          <div className="mochi-head">
            <span className="mochi-avatar">
              <CatFace size={28} />
            </span>
            <span>
              <strong>Mochi</strong>
              <small>Ziyi&apos;s AI cat</small>
            </span>
            <button type="button" className="mochi-close" onClick={() => setOpen(false)} aria-label="Close chat">
              ×
            </button>
          </div>
          <div className="mochi-list" ref={listRef} aria-live="polite">
            {msgs.map((m, i) => (
              <p key={i} className={`bubble ${m.role === "user" ? "me" : "bot"}`}>
                {m.content}
              </p>
            ))}
            {busy && (
              <p className="bubble bot typing" aria-label="Mochi is typing">
                <Paw size={12} />
                <Paw size={12} />
                <Paw size={12} />
              </p>
            )}
          </div>
          <div className="mochi-suggest">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => ask(s)} disabled={busy}>
                {s}
              </button>
            ))}
          </div>
          <form
            className="mochi-form"
            onSubmit={(e) => {
              e.preventDefault();
              ask(draft);
            }}
          >
            <label htmlFor="mochi-q" className="sr-only">
              Ask Mochi a question
            </label>
            <input
              id="mochi-q"
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask about Ziyi…"
              maxLength={500}
              autoComplete="off"
            />
            <button type="submit" disabled={busy || !draft.trim()} aria-label="Send">
              <Paw size={20} />
            </button>
          </form>
        </div>
      )}
      <div className="mochi-dock">
        {!open && <span className="mochi-hint">psst — ask me about Ziyi!</span>}
        <button type="button" className="mochi-btn" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close chat with Mochi" : "Open chat with Mochi, Ziyi's AI cat"} aria-expanded={open}>
          <span className="mochi-ping" aria-hidden="true" />
          <CatFace size={46} />
        </button>
      </div>
    </div>
  );
}

/** A button anywhere on the page that opens Mochi. */
export function OpenMochiButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event("open-mochi"))}>
      {children}
    </button>
  );
}
