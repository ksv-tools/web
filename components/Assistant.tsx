"use client";

/**
 * Trợ lý KSV: nút tròn góc phải dưới, mở khung hỏi đáp về cách dùng trang và công cụ.
 * Giai đoạn 1: tra trong kho kiến thức lib/tro-ly/kien-thuc.ts, không dùng AI, không gửi câu hỏi đi đâu —
 * trừ câu trợ lý chưa trả lời được (hoặc người dùng báo "chưa đúng ý"), ghi vào Sheet "Hỏi trợ lý" để bổ sung.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useRef, useState } from "react";
import { api } from "@/components/Auth";
import { DEFAULT_TIPS, PAGE_TIPS, type Entry } from "@/lib/tro-ly/kien-thuc";
import { byId, MAYBE, search, SURE } from "@/lib/tro-ly/tim";

type Msg =
  | { from: "me"; text: string }
  | { from: "bot"; text: string; entry?: Entry; choices?: Entry[]; ask?: string; rated?: boolean };

const HELLO =
  "Chào anh/chị! Tôi là **Trợ lý KSV Tools**, hướng dẫn dùng trang web và các công cụ. Gõ câu hỏi hoặc bấm một gợi ý.";
const NOT_FOUND =
  "Tôi chưa có câu trả lời cho câu này. Câu hỏi đã được ghi lại để bổ sung. Anh/chị thử hỏi cách khác, xem trang Hướng dẫn, hoặc liên hệ người quản trị.";

function tipsFor(path: string): Entry[] {
  const ids = PAGE_TIPS.find((t) => path.startsWith(t.prefix))?.ids ?? DEFAULT_TIPS;
  return ids.map(byId).filter((e): e is Entry => !!e);
}

/** Gửi câu hỏi chưa trả lời được lên máy chủ (không chờ, lỗi thì bỏ qua). */
function logQuestion(q: string, path: string, kind: string, matched = "") {
  void api("tro-ly-log", { q: q.slice(0, 300), path, kind, matched }).catch(() => undefined);
}

/** Chữ đơn giản: **đậm**, *nghiêng*, dòng "- " thành gạch đầu dòng. */
function Rich({ text }: { text: string }) {
  const inline = (s: string) =>
    s.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) =>
      part.startsWith("**") ? (
        <b key={i}>{part.slice(2, -2)}</b>
      ) : part.startsWith("*") && part.length > 2 ? (
        <em key={i}>{part.slice(1, -1)}</em>
      ) : (
        <Fragment key={i}>{part}</Fragment>
      ),
    );
  const lines = text.split("\n");
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) {
      out.push(
        <ul key={`u${out.length}`}>
          {list.map((l, i) => (
            <li key={i}>{inline(l)}</li>
          ))}
        </ul>,
      );
      list = [];
    }
  };
  for (const l of lines) {
    if (l.startsWith("- ")) list.push(l.slice(2));
    else {
      flush();
      out.push(<p key={`p${out.length}`}>{inline(l)}</p>);
    }
  }
  flush();
  return <>{out}</>;
}

export function Assistant() {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: HELLO }]);
  const [text, setText] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const answer = (e: Entry): Msg => ({ from: "bot" as const, text: e.a, entry: e });

  const ask = (q: string) => {
    const question = q.trim();
    if (!question) return;
    setText("");
    const hits = search(question, path).filter(
      (h) => h.score >= SURE || (h.score >= MAYBE && !["chao", "cam-on"].includes(h.e.id)),
    );
    let reply: Msg;
    if (hits.length && hits[0].score >= SURE) {
      reply = { from: "bot", text: hits[0].e.a, entry: hits[0].e, ask: question };
    } else if (hits.length) {
      reply = { from: "bot", text: "Có phải anh/chị muốn hỏi:", choices: hits.slice(0, 3).map((h) => h.e), ask: question };
      logQuestion(question, path, "gần đúng", hits[0].e.id);
    } else {
      reply = { from: "bot", text: NOT_FOUND };
      logQuestion(question, path, "không có");
    }
    setMsgs((m) => [...m, { from: "me", text: question }, reply]);
  };

  const pick = (e: Entry) => setMsgs((m) => [...m, { from: "me", text: e.q }, answer(e)]);

  const notRight = (i: number) => {
    const m = msgs[i];
    if (m.from !== "bot" || m.rated) return;
    logQuestion(m.ask || m.entry?.q || "", path, "chưa đúng ý", m.entry?.id);
    setMsgs((all) => [
      ...all.map((x, j) => (j === i ? { ...x, rated: true } : x)),
      { from: "bot", text: "Cảm ơn anh/chị, câu hỏi đã được ghi lại để bổ sung. Anh/chị thử hỏi cách khác, hoặc chọn một gợi ý:" },
    ]);
  };

  const tips = tipsFor(path);
  const last = msgs[msgs.length - 1];
  const showTips = !(last.from === "bot" && last.choices);

  return (
    <>
      {open && (
        <div className="ast-panel" role="dialog" aria-label="Trợ lý KSV">
          <div className="ast-head">
            <span className="ast-avatar" aria-hidden="true">
              <ChatIcon />
            </span>
            <div>
              <b>Trợ lý KSV</b>
              <span>Hướng dẫn dùng trang và công cụ</span>
            </div>
            <button type="button" className="ast-x" onClick={() => setOpen(false)} aria-label="Đóng trợ lý">
              ×
            </button>
          </div>

          <div className="ast-list" ref={listRef} aria-live="polite">
            {msgs.map((m, i) =>
              m.from === "me" ? (
                <div key={i} className="ast-msg ast-me">
                  {m.text}
                </div>
              ) : (
                <div key={i} className="ast-msg ast-bot">
                  <Rich text={m.text} />
                  {m.choices && (
                    <div className="ast-chips">
                      {m.choices.map((c) => (
                        <button type="button" key={c.id} className="ast-chip" onClick={() => pick(c)}>
                          {c.q}
                        </button>
                      ))}
                    </div>
                  )}
                  {m.entry?.links && (
                    <div className="ast-links">
                      {m.entry.links.map((l) => (
                        <Link
                          key={l.href}
                          href={l.href}
                          className="ast-link"
                          onClick={() => {
                            if (window.matchMedia("(max-width: 640px)").matches) setOpen(false);
                          }}
                        >
                          {l.label} →
                        </Link>
                      ))}
                    </div>
                  )}
                  {m.entry && !["chao", "cam-on"].includes(m.entry.id) && (
                    <button type="button" className="ast-rate" disabled={m.rated} onClick={() => notRight(i)}>
                      {m.rated ? "Đã ghi nhận" : "Chưa đúng ý?"}
                    </button>
                  )}
                </div>
              ),
            )}
          </div>

          {showTips && (
            <div className="ast-chips ast-tips">
              {tips.map((t) => (
                <button type="button" key={t.id} className="ast-chip" onClick={() => pick(t)}>
                  {t.q}
                </button>
              ))}
            </div>
          )}

          <form
            className="ast-form"
            onSubmit={(e) => {
              e.preventDefault();
              ask(text);
            }}
          >
            <input
              ref={inputRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Gõ câu hỏi…"
              maxLength={300}
              aria-label="Câu hỏi cho trợ lý"
            />
            <button type="submit" className="btn btn-primary btn-sm" disabled={!text.trim()}>
              Gửi
            </button>
          </form>
          <p className="ast-note">Không nhập thông tin vụ án, tên người, hồ sơ.</p>
        </div>
      )}

      <button
        type="button"
        className={`ast-fab${open ? " is-open" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Đóng trợ lý" : "Hỏi trợ lý"}
        aria-expanded={open}
      >
        {open ? <span aria-hidden="true">×</span> : <ChatIcon />}
        {!open && <span className="ast-fab-label">Hỏi trợ lý</span>}
      </button>
    </>
  );
}

function ChatIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
      <path d="M9 10h.01M12 10h.01M15 10h.01" />
    </svg>
  );
}
