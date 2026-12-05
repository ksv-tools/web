"use client";

/**
 * Trợ lý KSV: nút tròn góc phải dưới, mở khung hỏi đáp về cách dùng trang và công cụ.
 * Giai đoạn 1: tra trong kho kiến thức lib/tro-ly/kien-thuc.ts, không dùng AI. Câu chưa trả lời được (hoặc người dùng
 * báo "chưa đúng ý") ghi vào Sheet "Hỏi trợ lý" để bổ sung.
 * Giai đoạn 2: tài khoản đã duyệt hỏi được AI (action tro-ly-ai) khi kho không có câu trả lời chắc chắn.
 * Ghi chú đầy đủ: lib/tro-ly/CLAUDE.md.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useRef, useState } from "react";
import { api, STATUS_OK, useAuth } from "@/components/Auth";
import { DEFAULT_TIPS, PAGE_TIPS, type Entry } from "@/lib/tro-ly/kien-thuc";
import { relatedContext } from "@/lib/tro-ly/loc";
import { byId, MAYBE, norm, search, SURE } from "@/lib/tro-ly/tim";

type Msg =
  | { from: "me"; text: string }
  | {
      from: "bot";
      text: string;
      entry?: Entry;
      choices?: Entry[];
      ask?: string;
      rated?: boolean;
      /** Câu trả lời do AI viết. */
      ai?: boolean;
      /** Đang chờ AI trả lời. */
      wait?: boolean;
    };

/** Câu hỏi nhắc tới văn bản pháp luật (đã bỏ dấu). */
const DOC_WORDS = / (van ban|thong tu|ttlt|nghi quyet|nghi dinh|bo luat|cong van|quy che|quy dinh|dieu \d+) /;
/** Mục kho câu hỏi nói về cách dùng mục Văn bản: vẫn trả lời bằng kho. */
const DOC_HOWTO = ["tim-van-ban", "luu-van-ban", "van-ban-noi-bo", "tai-van-ban", "de-xuat-van-ban"];

const HELLO =
  "Chào anh/chị! Tôi là **Trợ lý KSV Tools**, hướng dẫn dùng trang web và các công cụ. Gõ câu hỏi hoặc bấm một gợi ý.";
const NOT_FOUND =
  "Tôi chưa có câu trả lời cho câu này. Câu hỏi đã được ghi lại để bổ sung. Anh/chị thử hỏi cách khác, xem trang Hướng dẫn, hoặc liên hệ người quản trị.";
const AI_HINT = "\n*Đăng nhập bằng tài khoản đã duyệt để hỏi Trợ lý AI (cả câu hỏi pháp luật).*";

function tipsFor(path: string): Entry[] {
  const ids = PAGE_TIPS.find((t) => path.startsWith(t.prefix))?.ids ?? DEFAULT_TIPS;
  return ids.map(byId).filter((e): e is Entry => !!e);
}

/** Gửi câu hỏi chưa trả lời được lên máy chủ (không chờ, lỗi thì bỏ qua). */
function logQuestion(q: string, path: string, kind: string, matched = "") {
  void api("tro-ly-log", { q: q.slice(0, 300), path, kind, matched }).catch(() => undefined);
}

/** Các mục có thật trên trang: AI hay bịa đường dẫn, liên kết ngoài danh sách này chỉ hiện chữ. */
const PAGES = /^\/((van-ban|cong-cu|huong-dan|dang-nhap|tai-khoan|gioi-thieu|bieu-mau|de-xuat|chinh-sach|casewriter)([/?#]|$)|[?#]|$)/;

type AiResult = { ok: boolean; answer?: string; error?: string; left?: number | null; retry?: boolean };

/** Mẫu AI chính quá 10 giây chưa trả lời thì hỏi thêm bằng mẫu nhẹ (fast); quá 30 giây thì báo không trả lời được. */
const SWITCH_MS = 10_000;
const GIVE_UP_MS = 30_000;

function askServer(body: Record<string, unknown>, onSwitch: () => void): Promise<AiResult> {
  return new Promise((resolve) => {
    let done = false;
    let fastSent = false;
    let pending = 0;
    const finish = (r: AiResult) => {
      if (done) return;
      done = true;
      clearTimeout(switchTimer);
      clearTimeout(giveUpTimer);
      resolve(r);
    };
    const send = (fast: boolean) => {
      pending++;
      api("tro-ly-ai", { ...body, fast })
        .then((r) => r as AiResult)
        .catch((): AiResult => ({ ok: false, error: "Không kết nối được máy chủ, thử lại sau." }))
        .then((r) => {
          pending--;
          if (r.ok) return finish(r);
          if (!fast && r.retry && !fastSent) return goFast(); // mẫu chính bận: hỏi mẫu nhẹ ngay
          if (pending === 0) finish(r);
        });
    };
    const goFast = () => {
      if (fastSent || done) return;
      fastSent = true;
      onSwitch();
      send(true);
    };
    const switchTimer = setTimeout(goFast, SWITCH_MS);
    const giveUpTimer = setTimeout(
      () => finish({ ok: false, error: "Trợ lý AI chưa trả lời được câu này (quá 30 giây). Anh/chị thử hỏi lại sau ít phút." }),
      GIVE_UP_MS,
    );
    send(false);
  });
}

/** Liên kết [tên](đường dẫn): chỉ đường dẫn nội bộ tới trang có thật mới bấm được, còn lại hiện chữ. */
function InlineLink({ part }: { part: string }) {
  const m = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part)!;
  const internal = PAGES.test(m[2]);
  return internal ? (
    <Link href={m[2]} className="ast-inline-link">
      {m[1]}
    </Link>
  ) : (
    <>{m[1]}</>
  );
}

/** Chữ đơn giản: **đậm**, *nghiêng*, [liên kết](/đường-dẫn), dòng "- " thành gạch đầu dòng. */
function Rich({ text }: { text: string }) {
  // Chữ đậm/nghiêng có thể bọc liên kết (AI hay viết **[tên](/van-ban/xem?id=…)**) → xử lý lại phần bên trong.
  const inline = (s: string): React.ReactNode[] =>
    s.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) =>
      part.startsWith("[") && part.endsWith(")") ? (
        <InlineLink key={i} part={part} />
      ) : part.startsWith("**") ? (
        <b key={i}>{inline(part.slice(2, -2))}</b>
      ) : part.startsWith("*") && part.length > 2 ? (
        <em key={i}>{inline(part.slice(1, -1))}</em>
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
  for (const raw of lines) {
    const l = raw.replace(/^\s*[*•]\s+/, "- ").replace(/^#+\s*/, "");
    if (l.startsWith("- ")) list.push(l.slice(2));
    else if (!l.trim()) flush();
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
  const { user } = useAuth();
  const canAi = !!user && user.status === STATUS_OK;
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

  /** Hỏi AI: thêm ô "đang trả lời", gửi kèm vài lượt trước, rồi thay bằng câu trả lời. */
  const askAi = async (question: string, before: Msg[]) => {
    if (!user) return;
    const history = before
      .slice(1)
      .filter((m) => !(m.from === "bot" && (m.wait || m.choices)))
      .slice(-6)
      .map((m) => ({ role: m.from === "me" ? "user" : "assistant", text: m.text }));
    setMsgs((m) => [...m, { from: "bot", text: "Đang suy nghĩ…", wait: true }]);
    let reply: Msg;
    try {
      const prev = [...before].reverse().find((m) => m.from === "me" && m.text !== question)?.text ?? "";
      const ctx = await relatedContext(question, prev);
      const r = await askServer({ token: user.token, q: question, path, history, ctx }, () =>
        setMsgs((m) => m.map((x) => (x.from === "bot" && x.wait ? { ...x, text: "Đang thử cách nhanh hơn…" } : x))),
      );
      if (r.ok && typeof r.answer === "string") {
        const left = typeof r.left === "number" && r.left <= 5 ? `\n*Còn ${r.left} câu hỏi AI hôm nay.*` : "";
        reply = { from: "bot", text: r.answer + left, ai: true, ask: question };
      } else {
        reply = { from: "bot", text: r.error || "Trợ lý AI gặp lỗi, thử lại sau." };
      }
    } catch {
      reply = { from: "bot", text: "Không kết nối được máy chủ, thử lại sau." };
    }
    setMsgs((m) => [...m.filter((x) => !(x.from === "bot" && x.wait)), reply]);
  };

  const busy = msgs.some((m) => m.from === "bot" && m.wait);

  const ask = (q: string) => {
    const question = q.trim();
    if (!question || busy) return;
    setText("");
    const hits = search(question, path).filter(
      (h) => h.score >= SURE || (h.score >= MAYBE && !["chao", "cam-on"].includes(h.e.id)),
    );
    const mine: Msg = { from: "me", text: question };
    // Hỏi tìm một văn bản cụ thể (không phải hỏi cách tìm): để AI chọn trong danh sách văn bản, kho câu hỏi hay khớp nhầm.
    const findDoc = canAi && DOC_WORDS.test(` ${norm(question)} `) && !DOC_HOWTO.includes(hits[0]?.e.id ?? "");
    if (hits.length && hits[0].score >= SURE && !findDoc) {
      setMsgs((m) => [...m, mine, { from: "bot", text: hits[0].e.a, entry: hits[0].e, ask: question }]);
      return;
    }
    if (canAi) {
      const before = [...msgs, mine];
      setMsgs(before);
      void askAi(question, before);
      return;
    }
    let reply: Msg;
    if (hits.length) {
      reply = { from: "bot", text: "Có phải anh/chị muốn hỏi:", choices: hits.slice(0, 3).map((h) => h.e), ask: question };
      logQuestion(question, path, "gần đúng", hits[0].e.id);
    } else {
      reply = { from: "bot", text: NOT_FOUND + AI_HINT };
      logQuestion(question, path, "không có");
    }
    setMsgs((m) => [...m, mine, reply]);
  };

  const pick = (e: Entry) => setMsgs((m) => [...m, { from: "me", text: e.q }, answer(e)]);

  const notRight = (i: number) => {
    const m = msgs[i];
    if (m.from !== "bot" || m.rated) return;
    logQuestion(m.ask || m.entry?.q || "", path, "chưa đúng ý", m.entry?.id);
    if (canAi && m.ask && !m.ai && !busy) {
      const before = msgs.map((x, j) => (j === i ? { ...x, rated: true } : x));
      setMsgs(before);
      void askAi(m.ask, before);
      return;
    }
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
              <span>{canAi ? "Hướng dẫn dùng trang, hỏi đáp pháp luật (AI)" : "Hướng dẫn dùng trang và công cụ"}</span>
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
                <div key={i} className={`ast-msg ast-bot${m.wait ? " ast-wait" : ""}`}>
                  <Rich text={m.text} />
                  {m.ai && <p className="ast-ai-note">Trả lời bởi AI, có thể sai — đối chiếu văn bản gốc trước khi dùng.</p>}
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
                    <button type="button" className="ast-rate" disabled={m.rated || busy} onClick={() => notRight(i)}>
                      {m.rated ? "Đã ghi nhận" : canAi && m.ask ? "Chưa đúng ý? Hỏi AI" : "Chưa đúng ý?"}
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
              maxLength={canAi ? 1000 : 300}
              aria-label="Câu hỏi cho trợ lý"
            />
            <button type="submit" className="btn btn-primary btn-sm" disabled={!text.trim() || busy}>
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
