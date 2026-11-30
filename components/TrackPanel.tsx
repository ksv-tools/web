"use client";

/**
 * Theo dõi bị can (giống thẻ "Theo dõi bị can" của app TinhTamGiam.exe):
 * danh sách lưu ngay trong trình duyệt của máy đang dùng (localStorage), không gửi lên máy chủ.
 * Riêng tư theo tài khoản: phải đăng nhập mới thấy; mỗi tài khoản một danh sách (khóa theo email), đăng xuất là ẩn.
 * Chuyển máy: Xuất file rồi Nhập file ở máy kia.
 */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "./Auth";
import { addDays, DAY, fmt, maskDate, parseDate, spanDays, thoiHan, todayUTC, weekday } from "@/lib/thoi-han-tam-giam/calc";

/** Dữ liệu điền sẵn khi bấm "Thêm vào theo dõi" ở phần kết quả tính. */
export type TrackPrefill = { from: number; to: number; note: string; nonce: number };

type TrackItem = { id: string; name: string; from: string; to: string; note: string };

const iso = (t: number) => new Date(t).toISOString().slice(0, 10);
const fromIso = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return Date.UTC(y!, m! - 1, d!);
};
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const keyFor = (email: string) => `ksv-theo-doi-tam-giam:${email.trim().toLowerCase()}`;

function isItem(x: unknown): x is TrackItem {
  const o = x as TrackItem;
  return !!o && typeof o.name === "string" && /^\d{4}-\d{2}-\d{2}$/.test(o.from) && /^\d{4}-\d{2}-\d{2}$/.test(o.to);
}

function load(key: string): TrackItem[] {
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(v) ? v.filter(isItem).map((x) => ({ ...x, id: x.id || newId(), note: x.note ?? "" })) : [];
  } catch {
    return [];
  }
}

export function TrackPanel({ prefill }: { prefill: TrackPrefill | null }) {
  const { user, ready } = useAuth();
  const key = user?.email ? keyFor(user.email) : "";

  const [items, setItems] = useState<TrackItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  /** Mặc định gọn thành một nút; bấm để bung ra. */
  const [open, setOpen] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // Tải danh sách của tài khoản (hoặc của máy) khi trang mở / đổi tài khoản.
  useEffect(() => {
    // Đổi tài khoản / đăng xuất: xóa ngay danh sách đang hiện, rồi mới nạp danh sách của tài khoản mới.
    setItems([]);
    setSelected(null);
    setMsg(null);
    setLoaded(false);
    if (!ready || !key) return;
    setItems(load(key));
    setLoaded(true);
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) setItems(load(key));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [ready, key]);

  const save = (list: TrackItem[]) => {
    if (!key) return;
    setItems(list);
    try {
      localStorage.setItem(key, JSON.stringify(list));
    } catch {
      setMsg({ ok: false, text: "Trình duyệt chặn lưu trữ: danh sách chỉ giữ đến khi đóng trang. Hãy Xuất file để lưu." });
    }
  };

  useEffect(() => {
    if (!prefill) return;
    setFrom(fmt(prefill.from));
    setTo(fmt(prefill.to));
    setNote(prefill.note);
    setOpen(true);
    const t = setTimeout(() => nameRef.current?.focus(), 80);
    return () => clearTimeout(t);
  }, [prefill]);

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const a = parseDate(from);
    const b = parseDate(to);
    if (!name.trim() || a === null || b === null || b < a) {
      setMsg({ ok: false, text: "Nhập đủ họ tên, từ ngày, đến ngày (đến ngày không trước từ ngày)." });
      return;
    }
    save([...items, { id: newId(), name: name.trim().slice(0, 120), from: iso(a), to: iso(b), note: note.trim().slice(0, 200) }]);
    setMsg({ ok: true, text: `Đã thêm "${name.trim()}".` });
    setName("");
    setFrom("");
    setTo("");
    setNote("");
    nameRef.current?.focus();
  };

  const removeSelected = () => {
    const it = items.find((x) => x.id === selected);
    if (!it) return setMsg({ ok: false, text: "Bấm chọn một dòng trong bảng trước khi xóa." });
    if (!confirm(`Xóa "${it.name}" khỏi danh sách?`)) return;
    save(items.filter((x) => x.id !== it.id));
    setSelected(null);
    setMsg({ ok: true, text: `Đã xóa "${it.name}".` });
  };

  const exportFile = () => {
    const blob = new Blob([JSON.stringify(items, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `theo-doi-tam-giam-${iso(todayUTC())}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const importFile = async (f: File | undefined) => {
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      const list = (Array.isArray(data) ? data : []).filter(isItem).map((x) => ({ ...x, id: x.id || newId(), note: x.note ?? "" }));
      const have = new Set(items.map((x) => `${x.name}|${x.from}|${x.to}`));
      const fresh = list.filter((x) => !have.has(`${x.name}|${x.from}|${x.to}`));
      save([...items, ...fresh]);
      setMsg({ ok: true, text: `Đã nhập ${fresh.length} bị can (bỏ qua ${list.length - fresh.length} trùng).` });
    } catch {
      setMsg({ ok: false, text: "File không hợp lệ." });
    }
    if (fileRef.current) fileRef.current.value = "";
  };

  const today = todayUTC();
  const rows = [...items].sort((x, y) => (x.to < y.to ? -1 : x.to > y.to ? 1 : 0));

  if (!ready) return null;

  const toggle = (
    <button type="button" className={`tg-toggle${open ? " is-open" : ""}`} aria-expanded={open} aria-controls="tg-track-body"
      onClick={() => setOpen(!open)}>
      <span className="tg-toggle-main">
        <span className="tg-toggle-name">Theo dõi bị can</span>
        <span className="tg-toggle-sub">{user ? `Riêng tư · tài khoản ${user.email}` : "Riêng tư theo từng tài khoản · cần đăng nhập"}</span>
      </span>
      {user && items.length > 0 && <span className="tg-badge" aria-label={`${items.length} bị can`}>{items.length}</span>}
      <span className="tg-chev" aria-hidden="true" />
    </button>
  );

  if (!user) {
    return (
      <section className="tg-track" id="theo-doi">
        {toggle}
        {open && (
          <div id="tg-track-body" className="panel tg-track-panel">
            <div className="tg-track-msg">
              <p>
                Danh sách theo dõi là <b>riêng tư cho từng tài khoản</b>: đăng nhập để xem và thêm bị can của bạn. Người
                khác đăng nhập tài khoản của họ trên cùng máy sẽ không thấy danh sách này.
              </p>
              <Link href="/dang-nhap" className="btn btn-primary">
                Đăng nhập để dùng
              </Link>
            </div>
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="tg-track" id="theo-doi">
      {toggle}
      {open && (
    <div id="tg-track-body" className="panel tg-track-panel">
      <form className="tg-add" onSubmit={add}>
        <input ref={nameRef} className="tg-input tg-add-name" placeholder="Họ tên / mã hồ sơ" value={name}
          onChange={(e) => setName(e.target.value)} aria-label="Họ tên / mã hồ sơ" />
        <input className="tg-input" inputMode="numeric" placeholder="Từ ngày" maxLength={10} value={from}
          onChange={(e) => setFrom(maskDate(e.target.value))} aria-label="Từ ngày" />
        <input className="tg-input" inputMode="numeric" placeholder="Đến ngày" maxLength={10} value={to}
          onChange={(e) => setTo(maskDate(e.target.value))} aria-label="Đến ngày (hết hạn)" />
        <input className="tg-input tg-add-note" placeholder="Ghi chú (số lệnh, tội danh…)" value={note}
          onChange={(e) => setNote(e.target.value)} aria-label="Ghi chú" />
        <button type="submit" className="btn btn-primary">
          Thêm
        </button>
      </form>

      <div className="tg-actions tg-track-tools">
        <button type="button" className="btn btn-outline btn-sm" onClick={removeSelected} disabled={!selected}>
          Xóa dòng chọn
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={exportFile} disabled={!items.length}>
          Xuất file sao lưu
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => fileRef.current?.click()}>
          Nhập file
        </button>
        <input ref={fileRef} type="file" accept=".json,application/json" hidden onChange={(e) => void importFile(e.target.files?.[0])} />
      </div>
      {msg && <p className={`pw-msg ${msg.ok ? "ok" : "err"}`}>{msg.text}</p>}

      {loaded && rows.length === 0 ? (
        <p className="tg-track-msg">Chưa có bị can nào. Tính xong ở trên rồi bấm “Thêm vào theo dõi”, hoặc nhập trực tiếp.</p>
      ) : (
        <div className="table-wrap">
          <table className="table tg-table">
            <thead>
              <tr>
                <th>Bị can</th>
                <th>Từ ngày</th>
                <th>Đến ngày (hết hạn)</th>
                <th>Thời hạn</th>
                <th>Còn lại</th>
                <th>Hạn đề nghị gia hạn</th>
                <th>Ghi chú</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((it) => {
                const a = fromIso(it.from);
                const b = fromIso(it.to);
                const left = Math.round((b - today) / DAY);
                const n = spanDays(a, b);
                const cls = left < 0 ? "is-err" : left <= 10 ? "is-warn" : "is-ok";
                return (
                  <tr
                    key={it.id}
                    className={selected === it.id ? "is-selected" : undefined}
                    onClick={() => setSelected(selected === it.id ? null : it.id)}
                    aria-selected={selected === it.id}
                  >
                    <td>
                      <b>{it.name}</b>
                    </td>
                    <td>{fmt(a)}</td>
                    <td>
                      {fmt(b)} <span className="tg-sub">({weekday(b)})</span>
                    </td>
                    <td>
                      {thoiHan(n)} ({n})
                    </td>
                    <td>
                      <span className={`tg-pill ${cls}`}>{left < 0 ? `Hết hạn ${-left} ngày` : `Còn ${left} ngày`}</span>
                    </td>
                    <td>{fmt(addDays(b, -10))}</td>
                    <td className="tg-sub">{it.note}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <p className="tg-sub tg-track-note">
        Chỉ tài khoản này thấy danh sách; đăng xuất là danh sách ẩn đi. Danh sách lưu ngay trong trình duyệt của máy này,
        không gửi lên máy chủ. Sang máy khác: bấm <b>Xuất file sao lưu</b>, rồi ở máy kia đăng nhập và bấm <b>Nhập file</b>.
        Xóa dữ liệu trình duyệt sẽ mất danh sách, nên xuất file sao lưu định kỳ. Máy dùng chung: nhớ đăng xuất khi xong.
      </p>
    </div>
      )}
    </section>
  );
}
