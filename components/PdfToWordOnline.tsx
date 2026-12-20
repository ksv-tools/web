"use client";

/**
 * Chuyển PDF sang Word ngay trên web: mọi xử lý chạy trong trình duyệt. File PDF mở bằng pdf.js trên máy người dùng;
 * ảnh trang gửi thẳng tới Google Gemini bằng khóa của người dùng (web không có máy chủ, không nhận hay lưu hồ sơ).
 * Đọc bằng máy (không gửi đi đâu) chỉ có trong app tải về.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { buildDocx, buildTxt, countMarks, type Section } from "@/lib/pdf-word/docx";
import { GeminiError, listModels, readImage, recheckMarks } from "@/lib/pdf-word/gemini";
import { openFiles, toJpegBase64, type Part } from "@/lib/pdf-word/pages";
import { Icon } from "./Icon";

const KEY_STORE = "ksv_gemini_key";
const AI_SIDE = 2200; // cạnh dài ảnh gửi AI, giống app
const VIEW_SIDE = 1400;
const WORKERS = 3; // đọc 3 phần cùng lúc

type Status = "cho" | "xep_hang" | "dang_doc" | "xong" | "loi";
type Item = { part: Part; status: Status; text: string; error: string; edited: boolean };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function toHtml(text: string): string {
  if (!text) return "";
  return text
    .split("\n")
    .map((line) => {
      if (!line) return "<div><br></div>";
      let out = "";
      let pos = 0;
      for (const m of line.matchAll(/\[\[([\s\S]*?)\]\]/g)) {
        out += esc(line.slice(pos, m.index));
        out +=
          m[1].trim() === "?"
            ? '<mark class="q" title="Không đọc được. Gõ chữ đúng, bấm đúp để bỏ tô vàng">?</mark>'
            : `<mark title="Chưa chắc chắn. Đối chiếu ảnh, sửa nếu sai, bấm đúp để bỏ tô vàng">${esc(m[1])}</mark>`;
        pos = m.index! + m[0].length;
      }
      return `<div>${out}${esc(line.slice(pos))}</div>`;
    })
    .join("");
}

function serialize(node: Node): string {
  let s = "";
  node.childNodes.forEach((c) => {
    if (c.nodeType === Node.TEXT_NODE) s += c.nodeValue ?? "";
    else if (c.nodeName === "BR") s += "\n";
    else if (c.nodeName === "MARK") {
      const t = c.textContent ?? "";
      if (t) s += `[[${t}]]`;
    } else if (c.nodeName === "DIV" || c.nodeName === "P") {
      if (s && !s.endsWith("\n")) s += "\n";
      const inner = serialize(c);
      s += inner.endsWith("\n") ? inner : inner + "\n";
    } else s += serialize(c);
  });
  return s;
}

function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

const STATUS_TEXT: Record<Status, string> = { cho: "Chưa đọc", xep_hang: "Chờ đọc", dang_doc: "Đang đọc…", xong: "Đã đọc", loi: "Lỗi" };

export function PdfToWordOnline() {
  const [key, setKey] = useState("");
  const [rememberKey, setRememberKey] = useState(false);
  const [models, setModels] = useState<string[] | null>(null);
  const [keyMsg, setKeyMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [checking, setChecking] = useState(false);

  const [name, setName] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [opening, setOpening] = useState("");
  const [openErr, setOpenErr] = useState("");
  const [cur, setCur] = useState(0);
  const [preview, setPreview] = useState<string>("");
  const [confirmed, setConfirmed] = useState(false);
  const [running, setRunning] = useState(false);
  const [notice, setNotice] = useState("");
  const [labels, setLabels] = useState(true);
  const [keepMarks, setKeepMarks] = useState(true);
  const [drag, setDrag] = useState(false);

  const itemsRef = useRef<Item[]>([]);
  itemsRef.current = items;
  const stopRef = useRef(false);
  const editorRef = useRef<HTMLDivElement>(null);
  const shownRef = useRef("");
  const previews = useRef(new Map<string, string>());
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY_STORE);
      if (saved) {
        setKey(saved);
        setRememberKey(true);
      }
    } catch {
      /* trình duyệt chặn lưu trữ */
    }
  }, []);

  const update = useCallback((i: number, patch: Partial<Item>) => {
    setItems((list) => list.map((it, j) => (j === i ? { ...it, ...patch } : it)));
  }, []);

  // ---------------------------------------------------------------- khóa

  async function checkKey(): Promise<string[] | null> {
    const k = key.trim();
    if (!k) {
      setKeyMsg({ ok: false, text: "Hãy dán khóa Gemini vào ô trên." });
      return null;
    }
    setChecking(true);
    try {
      const list = await listModels(k);
      setModels(list);
      setKeyMsg({ ok: true, text: `Khóa dùng được (${list.length} model).` });
      try {
        if (rememberKey) localStorage.setItem(KEY_STORE, k);
        else localStorage.removeItem(KEY_STORE);
      } catch {
        /* bỏ qua */
      }
      return list;
    } catch (e) {
      setModels(null);
      setKeyMsg({ ok: false, text: (e as Error).message });
      return null;
    } finally {
      setChecking(false);
    }
  }

  // ---------------------------------------------------------------- mở file

  async function pick(list: FileList | File[] | null) {
    const files = Array.from(list ?? []);
    if (!files.length || running) return;
    setOpenErr("");
    setOpening("Đang mở file…");
    try {
      const parts = await openFiles(files, (d, t) => setOpening(`Đang mở trang ${d}/${t}…`));
      previews.current.forEach((u) => URL.revokeObjectURL(u));
      previews.current.clear();
      const first = files[0].name.replace(/\.[^.]+$/, "");
      setName(files.length > 1 ? `${first} và ${files.length - 1} file khác` : first);
      setItems(parts.map((part) => ({ part, status: "cho", text: "", error: "", edited: false })));
      setCur(Math.max(0, parts.findIndex((p) => !p.blank)));
      shownRef.current = "";
      setNotice("");
    } catch (e) {
      setOpenErr((e as Error).message);
    } finally {
      setOpening("");
    }
  }

  // ảnh trang đang xem
  useEffect(() => {
    const it = items[cur];
    if (!it) {
      setPreview("");
      return;
    }
    const cached = previews.current.get(it.part.id);
    if (cached) {
      setPreview(cached);
      return;
    }
    let live = true;
    setPreview("");
    it.part.render(VIEW_SIDE).then((c) =>
      c.toBlob((b) => {
        if (!b || !live) return;
        const url = URL.createObjectURL(b);
        previews.current.set(it.part.id, url);
        setPreview(url);
      }, "image/jpeg", 0.85),
    );
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur, items.length, name]);

  // ô sửa chữ: chỉ vẽ lại khi đổi phần hoặc chữ đổi từ bên ngoài (AI đọc xong), không vẽ lại khi đang gõ
  useEffect(() => {
    const it = items[cur];
    const box = editorRef.current;
    if (!it || !box) return;
    const sig = `${cur}|${it.status}|${it.text}`;
    if (sig !== shownRef.current && document.activeElement !== box) {
      box.innerHTML = toHtml(it.text);
      shownRef.current = sig;
    }
  }, [items, cur]);

  function onEdit() {
    const box = editorRef.current;
    if (!box) return;
    const text = serialize(box).replace(/ /g, " ").replace(/\n$/, "");
    shownRef.current = `${cur}|xong|${text}`;
    update(cur, { text, edited: true, status: "xong" });
  }

  function onDblClick(e: React.MouseEvent) {
    const m = (e.target as HTMLElement).closest("mark");
    if (!m) return;
    m.replaceWith(document.createTextNode(m.textContent === "?" ? "" : (m.textContent ?? "")));
    editorRef.current?.normalize();
    onEdit();
  }

  function clearMarks() {
    const box = editorRef.current;
    if (!box) return;
    box.querySelectorAll("mark").forEach((m) => m.replaceWith(document.createTextNode(m.textContent === "?" ? "[?]" : (m.textContent ?? ""))));
    box.normalize();
    onEdit();
  }

  // ---------------------------------------------------------------- đọc

  async function readAll(indices: number[]) {
    if (running || !indices.length) return;
    const list = models ?? (await checkKey());
    if (!list) return;
    stopRef.current = false;
    setRunning(true);
    setNotice("");
    for (const i of indices) update(i, { status: "xep_hang", error: "" });
    const queue = [...indices];
    const k = key.trim();
    const work = async () => {
      while (queue.length && !stopRef.current) {
        const i = queue.shift()!;
        const it = itemsRef.current[i];
        update(i, { status: "dang_doc" });
        try {
          const canvas = await it.part.render(AI_SIDE);
          const { text } = await readImage(k, list, await toJpegBase64(canvas));
          update(i, { status: "xong", text, edited: false, error: "" });
        } catch (e) {
          const err = e as GeminiError;
          update(i, { status: itemsRef.current[i].text ? "xong" : "loi", error: err.message });
          if (err.fatal) {
            stopRef.current = true;
            setNotice(err.message);
          }
        }
      }
    };
    await Promise.all(Array.from({ length: WORKERS }, work));
    setItems((all) => all.map((it) => (it.status === "xep_hang" ? { ...it, status: it.text ? "xong" : "cho" } : it)));
    setRunning(false);
  }

  /** Soát lại: AI nhìn lại ảnh, chỉ đổi chữ ở các chỗ tô vàng (chữ đổi vẫn tô vàng để người dùng đối chiếu). */
  async function recheckAll() {
    const todo = items.map((it, i) => (it.status === "xong" && /\[\[/.test(it.text) ? i : -1)).filter((i) => i >= 0);
    if (running || !todo.length) return;
    const list = models ?? (await checkKey());
    if (!list) return;
    stopRef.current = false;
    setRunning(true);
    setNotice("");
    const queue = [...todo];
    const k = key.trim();
    let changed = 0;
    const work = async () => {
      while (queue.length && !stopRef.current) {
        const i = queue.shift()!;
        const it = itemsRef.current[i];
        update(i, { status: "dang_doc" });
        try {
          const canvas = await it.part.render(AI_SIDE);
          const r = await recheckMarks(k, list, await toJpegBase64(canvas), it.text);
          const now = itemsRef.current[i];
          // người dùng sửa tay trong lúc chờ thì bỏ kết quả của trang đó
          update(i, now.text === it.text ? { status: "xong", text: r.text, error: "" } : { status: "xong" });
          if (now.text === it.text) changed += r.changed;
        } catch (e) {
          const err = e as GeminiError;
          update(i, { status: "xong", error: err.message });
          if (err.fatal) {
            stopRef.current = true;
            setNotice(err.message);
          }
        }
      }
    };
    await Promise.all(Array.from({ length: WORKERS }, work));
    setRunning(false);
    setNotice((n) => n || `AI đã soát lại ${todo.length} trang, đổi ${changed} chỗ tô vàng (chữ mới vẫn tô vàng, đối chiếu với ảnh).`);
  }

  function readAllClick() {
    const todo = items.map((it, i) => (!it.part.blank && it.status !== "xong" && !it.edited ? i : -1)).filter((i) => i >= 0);
    if (todo.length) return readAll(todo);
    const real = items.map((it, i) => (it.part.blank ? -1 : i)).filter((i) => i >= 0);
    if (window.confirm(`Cả ${real.length} phần đã đọc rồi. Đọc lại toàn bộ (thay chữ hiện có, kể cả chữ đã sửa)?`)) readAll(real);
  }

  function readThis() {
    const it = items[cur];
    if (it?.edited && !window.confirm("Trang này đã sửa tay. Đọc lại sẽ thay toàn bộ chữ đã sửa của trang này.")) return;
    readAll([cur]);
  }

  // ---------------------------------------------------------------- xuất

  function sections(): Section[] {
    return items.filter((it) => it.text.trim()).map((it) => ({ label: it.part.label, text: it.text }));
  }

  function exportFile(kind: "docx" | "txt") {
    const s = sections();
    if (!s.length) return;
    const safe = (name || "ket-qua").replace(/[<>:"/\\|?*\x00-\x1f]/g, "_").slice(0, 150);
    if (kind === "docx") download(buildDocx(safe, s, labels, keepMarks), `${safe}.docx`);
    else download(buildTxt(s, labels), `${safe}.txt`);
  }

  // ---------------------------------------------------------------- giao diện

  const real = items.filter((it) => !it.part.blank || it.status !== "cho");
  const done = real.filter((it) => it.status === "xong").length;
  const marks = items.reduce((n, it) => n + countMarks(it.text), 0);
  const it = items[cur];
  const canRead = !!key.trim() && confirmed && !running;

  return (
    <div className="pw">
      <div className="pw-setup">
        <div className="panel">
          <h3>1. Khóa AI (Google Gemini)</h3>
          <div className="pw-key">
            <input
              className="input"
              type="password"
              value={key}
              onChange={(e) => {
                setKey(e.target.value);
                setModels(null);
                setKeyMsg(null);
              }}
              placeholder="Dán khóa bắt đầu bằng AIza hoặc AQ.…"
              autoComplete="off"
              spellCheck={false}
            />
            <button type="button" className="btn btn-outline btn-sm" onClick={checkKey} disabled={checking}>
              {checking ? "Đang kiểm tra…" : "Kiểm tra khóa"}
            </button>
          </div>
          <label className="pw-check">
            <input type="checkbox" checked={rememberKey} onChange={(e) => setRememberKey(e.target.checked)} /> Nhớ khóa trên trình duyệt này
          </label>
          {keyMsg && <p className={`pw-msg ${keyMsg.ok ? "ok" : "err"}`}>{keyMsg.text}</p>}
          <p className="panel-msg">
            Tạo khóa miễn phí tại{" "}
            <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer" className="link">
              Google AI Studio
            </a>
            . Khóa chỉ dùng trong trình duyệt của bạn để gọi Google, trang web không nhận hay lưu khóa.
          </p>
        </div>

        <div className="panel">
          <h3>2. Chọn file</h3>
          <button
            type="button"
            className={`pw-drop${drag ? " over" : ""}`}
            onClick={() => fileInput.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDrag(false);
              pick(e.dataTransfer.files);
            }}
            disabled={running || !!opening}
          >
            <Icon name="file" size={28} />
            <b>{opening || (name ? `Đang mở: ${name}` : "Chọn PDF scan hoặc ảnh")}</b>
            <span>{name ? `${items.length} phần. Bấm để chọn file khác.` : "hoặc kéo thả vào đây. Chọn nhiều ảnh thì ghép theo thứ tự đã chọn."}</span>
          </button>
          <input
            ref={fileInput}
            type="file"
            hidden
            multiple
            accept="application/pdf,.pdf,image/*"
            onChange={(e) => {
              pick(e.target.files);
              e.target.value = "";
            }}
          />
          {openErr && <p className="pw-msg err">{openErr}</p>}
        </div>

        <div className="panel pw-secret">
          <h3>3. Xác nhận</h3>
          <div className="pw-warn" role="alert">
            <b>Xác nhận tài liệu này KHÔNG phải tài liệu mật.</b>
            Tài liệu có độ mật, hồ sơ chưa ẩn danh thì không được gửi: hãy dùng <b>Đọc bằng máy</b> trong{" "}
            <Link href="/cong-cu/chuyen-pdf-sang-word" className="link">
              app tải về
            </Link>
            .
          </div>
          <p className="panel-msg">
            Ảnh các trang được gửi lên máy chủ Google (Gemini) để đọc. Khóa gói miễn phí: Google có thể dùng dữ liệu gửi
            lên để cải thiện sản phẩm. AI có thể đọc sai mà không tô vàng; trích dẫn phải đối chiếu bản gốc.
          </p>
          <label className="pw-check">
            <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} /> Tôi xác nhận tài liệu này không phải tài liệu mật
          </label>
        </div>
      </div>

      {items.length > 0 && (
        <div className="pw-work">
          <div className="pw-bar">
            <div className="pw-progress">
              <b>{name}</b>
              <span>
                Đã đọc {done}/{real.length} phần{marks ? ` · ${marks} chữ vàng` : ""}
                {running ? " · đang đọc (20 giây đến 5 phút mỗi phần)…" : ""}
              </span>
            </div>
            {running ? (
              <button type="button" className="btn btn-outline" onClick={() => (stopRef.current = true)}>
                Dừng đọc
              </button>
            ) : (
              <>
                <button type="button" className="btn btn-primary" onClick={readAllClick} disabled={!canRead} title={canRead ? "" : "Cần khóa AI và xác nhận ở bước 1, 3"}>
                  Đọc tất cả bằng AI
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={recheckAll}
                  disabled={!canRead || marks === 0}
                  title="AI nhìn lại ảnh, chỉ chọn chữ đúng cho các chỗ đang tô vàng; phần còn lại giữ nguyên"
                >
                  Soát chỗ tô vàng bằng AI
                </button>
              </>
            )}
            <button type="button" className="btn btn-outline" onClick={() => exportFile("docx")} disabled={!done}>
              <Icon name="download" size={16} /> Tải Word
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => exportFile("txt")} disabled={!done}>
              Tải TXT
            </button>
          </div>
          {!canRead && !running && <p className="pw-msg err">Để đọc: dán khóa AI ở bước 1 và tích xác nhận ở bước 3.</p>}
          {notice && <p className="pw-msg err">{notice}</p>}
          <div className="pw-opts">
            <label className="pw-check">
              <input type="checkbox" checked={labels} onChange={(e) => setLabels(e.target.checked)} /> Ghi tên trang trước mỗi đoạn
            </label>
            <label className="pw-check">
              <input type="checkbox" checked={keepMarks} onChange={(e) => setKeepMarks(e.target.checked)} /> Giữ tô vàng chữ chưa kiểm trong Word
            </label>
          </div>

          <div className="pw-grid">
            <nav className="pw-list" aria-label="Các phần">
              {items.map((x, i) => {
                const n = countMarks(x.text);
                return (
                  <button
                    key={x.part.id}
                    type="button"
                    className={`pw-item${i === cur ? " is-cur" : ""}${x.part.blank && x.status === "cho" ? " is-blank" : ""}`}
                    onClick={() => setCur(i)}
                  >
                    <b>{x.part.label}</b>
                    <span className={`pw-st st-${x.status}`}>
                      {x.part.blank && x.status === "cho" ? "Trang trắng" : x.edited ? "Đã sửa tay" : STATUS_TEXT[x.status]}
                      {n ? <em> · {n} vàng</em> : null}
                    </span>
                  </button>
                );
              })}
            </nav>
            <div className="pw-view">{preview ? <img src={preview} alt={it?.part.label ?? ""} /> : <div className="pw-wait">Đang dựng ảnh trang…</div>}</div>
            <div className="pw-edit">
              <div className="pw-edit-bar">
                <span>{it?.part.label}</span>
                <span className="pw-marks">{it && countMarks(it.text) ? `${countMarks(it.text)} chữ vàng cần đối chiếu` : ""}</span>
                <button type="button" className="btn btn-ghost btn-sm" onClick={readThis} disabled={!canRead || it?.status === "dang_doc"}>
                  Đọc lại trang này
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={clearMarks}>
                  Bỏ hết tô vàng
                </button>
              </div>
              {it?.error && <p className="pw-msg err">{it.error}</p>}
              {it?.part.blank && it.status === "cho" && (
                <p className="pw-msg">Phần này gần như trắng, khi đọc tất cả sẽ bỏ qua. Có chữ thì bấm Đọc lại trang này.</p>
              )}
              <div
                ref={editorRef}
                className="pw-text"
                contentEditable={it?.status !== "dang_doc" && it?.status !== "xep_hang"}
                suppressContentEditableWarning
                spellCheck={false}
                onInput={onEdit}
                onDoubleClick={onDblClick}
                onPaste={(e) => {
                  e.preventDefault();
                  document.execCommand("insertText", false, e.clipboardData.getData("text/plain"));
                }}
                data-empty={it?.status === "dang_doc" ? "Đang đọc…" : "Chưa có chữ. Bấm Đọc tất cả bằng AI, hoặc gõ trực tiếp vào đây."}
              />
            </div>
          </div>
          <p className="panel-msg">
            Mọi thứ chỉ nằm trong trang này trên trình duyệt của bạn: đóng hoặc tải lại trang là mất. Tải Word trước khi đóng.
          </p>
        </div>
      )}
    </div>
  );
}
