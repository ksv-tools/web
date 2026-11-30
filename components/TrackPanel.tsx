"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { api, useAuth } from "./Auth";
import { addDays, DAY, fmt, maskDate, parseDate, spanDays, thoiHan, todayUTC, weekday } from "@/lib/thoi-han-tam-giam/calc";
import { createVault, decryptData, newId, openVault, sealVault, type TrackItem, type Vault } from "@/lib/thoi-han-tam-giam/vault";

/** Dữ liệu điền sẵn khi bấm "Thêm vào theo dõi" ở phần kết quả tính. */
export type TrackPrefill = { from: number; to: number; note: string; nonce: number };

const iso = (t: number) => new Date(t).toISOString().slice(0, 10);
const fromIso = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return Date.UTC(y!, m! - 1, d!);
};

type Phase = "loading" | "new" | "locked" | "open" | "error";

export function TrackPanel({ prefill }: { prefill: TrackPrefill | null }) {
  const { user, ready } = useAuth();
  const token = user?.token ?? "";

  const [phase, setPhase] = useState<Phase>("loading");
  const [loadErr, setLoadErr] = useState("");
  const [remote, setRemote] = useState("");
  const [vault, setVault] = useState<Vault | null>(null);
  const [items, setItems] = useState<TrackItem[]>([]);
  const [saveMsg, setSaveMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const saving = useRef(false);
  const lastSent = useRef("");
  /** Lần "Thêm vào theo dõi" đã điền vào ô nhập (để khóa/mở lại không điền lại). */
  const usedNonce = useRef(0);

  // ---- tải dữ liệu đã mã hóa của tài khoản ----
  const load = useCallback(async () => {
    if (!token) return;
    setPhase("loading");
    const r = await api("track-get", { token });
    if (!r.ok) {
      setLoadErr(r.error ?? "Không tải được danh sách theo dõi.");
      setPhase("error");
      return;
    }
    const data = String(r.data ?? "");
    setRemote(data);
    lastSent.current = data;
    setVault(null);
    setItems([]);
    setPhase(data ? "locked" : "new");
  }, [token]);

  useEffect(() => {
    if (ready && token) void load();
  }, [ready, token, load]);

  // ---- lưu (mã hóa rồi gửi lên) ----
  const persist = useCallback(
    async (v: Vault, list: TrackItem[]) => {
      saving.current = true;
      setSaveMsg({ ok: true, text: "Đang lưu…" });
      const data = await sealVault(v, list);
      const r = await api("track-set", { token, data });
      saving.current = false;
      if (r.ok) {
        lastSent.current = data;
        setRemote(data);
        setSaveMsg({ ok: true, text: "Đã lưu vào tài khoản (đã mã hóa)." });
      } else setSaveMsg({ ok: false, text: r.error ?? "Chưa lưu được, thử lại." });
    },
    [token],
  );

  const update = (list: TrackItem[]) => {
    setItems(list);
    if (vault) void persist(vault, list);
  };

  // ---- máy khác vừa sửa: lấy bản mới khi quay lại trang ----
  useEffect(() => {
    if (phase !== "open" || !vault) return;
    const onFocus = async () => {
      if (saving.current || document.visibilityState !== "visible") return;
      const r = await api("track-get", { token });
      const data = String(r.data ?? "");
      if (!r.ok || !data || data === lastSent.current) return;
      try {
        setItems(await decryptData(vault, data));
        lastSent.current = data;
        setRemote(data);
      } catch {
        /* mật khẩu đã đổi ở máy khác: giữ nguyên, lần mở sau sẽ hỏi lại */
      }
    };
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onFocus);
    return () => {
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onFocus);
    };
  }, [phase, vault, token]);

  if (!ready) return null;

  return (
    <section className="panel tg-track" id="theo-doi" aria-labelledby="tg-track-h">
      <div className="tg-track-head">
        <h2 id="tg-track-h">Theo dõi bị can · riêng tài khoản</h2>
        {phase === "open" && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setVault(null);
              setItems([]);
              setPhase("locked");
              setSaveMsg(null);
            }}
          >
            Khóa lại
          </button>
        )}
      </div>

      {!user ? (
        <div className="tg-track-msg">
          <p>
            Lưu danh sách bị can đang tạm giam, tự đếm ngày còn lại và nhắc hạn đề nghị gia hạn. Mỗi tài khoản một danh
            sách riêng, dùng được trên mọi máy đã đăng nhập.
          </p>
          <Link href="/dang-nhap" className="btn btn-primary">
            Đăng nhập để dùng
          </Link>
        </div>
      ) : phase === "loading" ? (
        <p className="tg-track-msg">Đang tải danh sách…</p>
      ) : phase === "error" ? (
        <div className="tg-track-msg">
          <p className="pw-msg err">{loadErr}</p>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => void load()}>
            Thử lại
          </button>
        </div>
      ) : phase === "new" ? (
        <SetPassword
          onDone={async (pw) => {
            const v = await createVault(pw);
            setVault(v);
            setItems([]);
            setPhase("open");
            await persist(v, []);
          }}
        />
      ) : phase === "locked" ? (
        <Unlock
          onUnlock={async (pw) => {
            const { vault: v, items: list } = await openVault(remote, pw);
            setVault(v);
            setItems(list);
            setPhase("open");
          }}
        />
      ) : (
        <TrackList
          items={items}
          onChange={update}
          prefill={prefill && prefill.nonce !== usedNonce.current ? prefill : null}
          onPrefillUsed={(n) => (usedNonce.current = n)}
          saveMsg={saveMsg}
        />
      )}
    </section>
  );
}

/* ---------------- Đặt mật khẩu lần đầu ---------------- */

function SetPassword({ onDone }: { onDone: (pw: string) => Promise<void> }) {
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [agree, setAgree] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pw.length < 8) return setErr("Mật khẩu theo dõi cần ít nhất 8 ký tự.");
    if (pw !== pw2) return setErr("Hai lần nhập mật khẩu chưa khớp.");
    if (!agree) return setErr("Hãy tích ô xác nhận đã ghi nhớ mật khẩu.");
    setErr("");
    setBusy(true);
    await onDone(pw);
    setBusy(false);
  };

  return (
    <form className="tg-lock" onSubmit={submit}>
      <p>
        Đặt <b>mật khẩu theo dõi</b> (khác mật khẩu đăng nhập). Danh sách được mã hóa ngay trên máy bằng mật khẩu này rồi
        mới lưu vào tài khoản: <b>người quản trị trang cũng không đọc được</b>.
      </p>
      <div className="alert alert-warn">
        Quên mật khẩu theo dõi thì <b>không ai khôi phục được</b> danh sách, chỉ có thể làm lại từ đầu.
      </div>
      <div className="tg-lock-fields">
        <input className="tg-input tg-pw" type="password" autoComplete="new-password" placeholder="Mật khẩu theo dõi"
          value={pw} onChange={(e) => setPw(e.target.value)} />
        <input className="tg-input tg-pw" type="password" autoComplete="new-password" placeholder="Nhập lại"
          value={pw2} onChange={(e) => setPw2(e.target.value)} />
      </div>
      <label className="pw-check">
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} /> Tôi đã ghi nhớ mật khẩu theo dõi
      </label>
      {err && <p className="pw-msg err">{err}</p>}
      <button type="submit" className="btn btn-primary" disabled={busy}>
        {busy ? "Đang tạo…" : "Bắt đầu theo dõi"}
      </button>
    </form>
  );
}

/* ---------------- Mở khóa ---------------- */

function Unlock({ onUnlock }: { onUnlock: (pw: string) => Promise<void> }) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pw) return;
    setBusy(true);
    setErr("");
    try {
      await onUnlock(pw);
    } catch (x) {
      setErr((x as Error).message === "WRONG_PASSWORD" ? "Mật khẩu theo dõi không đúng." : "Không mở được danh sách.");
    }
    setBusy(false);
  };

  return (
    <form className="tg-lock" onSubmit={submit}>
      <p>Danh sách đang được khóa. Nhập mật khẩu theo dõi để mở.</p>
      <div className="tg-lock-fields">
        <input className="tg-input tg-pw" type="password" autoComplete="current-password" placeholder="Mật khẩu theo dõi"
          value={pw} onChange={(e) => setPw(e.target.value)} autoFocus />
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? "Đang mở…" : "Mở danh sách"}
        </button>
      </div>
      {err && <p className="pw-msg err">{err}</p>}
    </form>
  );
}

/* ---------------- Danh sách ---------------- */

function TrackList({
  items,
  onChange,
  prefill,
  onPrefillUsed,
  saveMsg,
}: {
  items: TrackItem[];
  onChange: (list: TrackItem[]) => void;
  prefill: TrackPrefill | null;
  onPrefillUsed: (nonce: number) => void;
  saveMsg: { ok: boolean; text: string } | null;
}) {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [note, setNote] = useState("");
  const [err, setErr] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!prefill) return;
    setFrom(fmt(prefill.from));
    setTo(fmt(prefill.to));
    setNote(prefill.note);
    onPrefillUsed(prefill.nonce);
    nameRef.current?.focus();
  }, [prefill, onPrefillUsed]);

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const a = parseDate(from);
    const b = parseDate(to);
    if (!name.trim()) return setErr("Nhập họ tên hoặc mã hồ sơ.");
    if (a === null || b === null) return setErr("Từ ngày, đến ngày chưa hợp lệ (ví dụ 03072026).");
    if (b < a) return setErr("Đến ngày phải sau từ ngày.");
    setErr("");
    onChange([...items, { id: newId(), name: name.trim().slice(0, 120), from: iso(a), to: iso(b), note: note.trim().slice(0, 200) }]);
    setName("");
    setFrom("");
    setTo("");
    setNote("");
  };

  const remove = (it: TrackItem) => {
    if (confirm(`Xóa "${it.name}" khỏi danh sách theo dõi?`)) onChange(items.filter((x) => x.id !== it.id));
  };

  const today = todayUTC();
  const rows = [...items].sort((x, y) => (x.to < y.to ? -1 : 1));

  return (
    <div className="tg-track-body">
      <form className="tg-add" onSubmit={add}>
        <input ref={nameRef} className="tg-input tg-add-name" placeholder="Họ tên / mã hồ sơ" value={name}
          onChange={(e) => setName(e.target.value)} aria-label="Họ tên / mã hồ sơ" />
        <input className="tg-input" inputMode="numeric" placeholder="Từ ngày" maxLength={10} value={from}
          onChange={(e) => setFrom(maskDate(e.target.value))} aria-label="Từ ngày" />
        <input className="tg-input" inputMode="numeric" placeholder="Đến ngày" maxLength={10} value={to}
          onChange={(e) => setTo(maskDate(e.target.value))} aria-label="Đến ngày" />
        <input className="tg-input tg-add-note" placeholder="Ghi chú (số lệnh, tội danh…)" value={note}
          onChange={(e) => setNote(e.target.value)} aria-label="Ghi chú" />
        <button type="submit" className="btn btn-primary">
          Thêm
        </button>
      </form>
      {err && <p className="pw-msg err">{err}</p>}

      {rows.length === 0 ? (
        <p className="tg-track-msg">Chưa có bị can nào. Tính xong ở trên rồi bấm “Thêm vào theo dõi”, hoặc nhập trực tiếp.</p>
      ) : (
        <div className="table-wrap">
          <table className="table tg-table">
            <thead>
              <tr>
                <th>Bị can</th>
                <th>Thời hạn</th>
                <th>Hết hạn</th>
                <th>Còn lại</th>
                <th>Hạn đề nghị gia hạn</th>
                <th aria-label="Xóa"></th>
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
                  <tr key={it.id}>
                    <td>
                      <b>{it.name}</b>
                      {it.note && <div className="tg-sub">{it.note}</div>}
                    </td>
                    <td>
                      {fmt(a)} → {fmt(b)}
                      <div className="tg-sub">{thoiHan(n)} ({n} ngày)</div>
                    </td>
                    <td>
                      {fmt(b)}
                      <div className="tg-sub">{weekday(b)}</div>
                    </td>
                    <td>
                      <span className={`tg-pill ${cls}`}>{left < 0 ? `Hết hạn ${-left} ngày` : `Còn ${left} ngày`}</span>
                    </td>
                    <td>{fmt(addDays(b, -10))}</td>
                    <td>
                      <button type="button" className="tg-del" onClick={() => remove(it)} aria-label={`Xóa ${it.name}`}>
                        ✕
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {saveMsg && <p className={`pw-msg ${saveMsg.ok ? "" : "err"}`}>{saveMsg.text}</p>}
    </div>
  );
}
