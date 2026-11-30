"use client";

import { useCallback, useEffect, useState } from "react";
import { api, useAuth } from "./Auth";
import { type Device, deviceDay } from "./DevicesPanel";

type Account = {
  email: string;
  name: string;
  unit: string;
  role: string;
  phone: string;
  via: string;
  status: string;
  created: string;
  approved: string;
  note: string;
  notified: string;
  owner: boolean;
  devices?: Device[];
};

const OK = "Đã duyệt";
const PENDING = "Chờ duyệt";
const NO = "Từ chối";
const LOCK = "Khóa";

type LogRow = { at: string; email: string; what: string; detail: string };

function dayTime(v: string) {
  const d = v ? new Date(v) : null;
  return d && !isNaN(d.getTime()) ? d.toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" }) : "";
}

type Filter = "cho" | "duyet" | "khac" | "tat-ca" | "may" | "nhat-ky";
const FILTERS: { id: Filter; label: string; test: (a: Account) => boolean }[] = [
  { id: "cho", label: "Chờ duyệt", test: (a) => a.status === PENDING },
  { id: "duyet", label: "Đã duyệt", test: (a) => a.status === OK },
  { id: "khac", label: "Từ chối, khóa", test: (a) => a.status === NO || a.status === LOCK },
  { id: "tat-ca", label: "Tất cả", test: () => true },
];

function day(v: string) {
  const d = v ? new Date(v) : null;
  return d && !isNaN(d.getTime()) ? d.toLocaleDateString("vi-VN") : "";
}

/** Trang Quản trị: duyệt, từ chối, khóa tài khoản. Duyệt / từ chối thì máy chủ gửi email báo ngay. */
export function AdminAccounts() {
  const { user } = useAuth();
  const [list, setList] = useState<Account[] | null>(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState("");
  const [filter, setFilter] = useState<Filter>("cho");
  const [q, setQ] = useState("");
  const [log, setLog] = useState<LogRow[]>([]);
  const [max, setMax] = useState(2);

  const load = useCallback(async () => {
    if (!user?.admin) return;
    const r = await api("acc-list", { token: user.token });
    if (!r.ok) return setErr(r.error ?? "Không tải được danh sách.");
    setErr("");
    const accs = (r.accounts as Account[]) ?? [];
    accs.sort((a, b) => (b.created || "").localeCompare(a.created || ""));
    setList(accs);
    setLog((r.log as LogRow[]) ?? []);
    setMax(Number(r.maxDevices ?? 2));
  }, [user]);

  useEffect(() => {
    void load();
  }, [load]);

  if (!user?.admin) return null;

  const set = async (a: Account, status: string) => {
    if (status === NO && !confirm(`Từ chối tài khoản ${a.email}? Người này sẽ nhận email báo.`)) return;
    if (status === LOCK && !confirm(`Khóa tài khoản ${a.email}? Người này sẽ mất quyền ngay.`)) return;
    setBusy(a.email);
    const r = await api("acc-set", { token: user.token, email: a.email, status });
    setBusy("");
    if (!r.ok) return setErr(r.error ?? "Không cập nhật được.");
    setList((l) => l?.map((x) => (x.email === a.email ? { ...x, status, approved: x.approved || (status === OK ? new Date().toISOString() : "") } : x)) ?? l);
    void load();
  };

  const removeDevice = async (a: Account, d: Device) => {
    if (!confirm(`Gỡ máy ${d.name} khỏi tài khoản ${a.email}? App trên máy đó sẽ phải kích hoạt lại.`)) return;
    setBusy(a.email);
    const r = await api("dev-remove", { token: user.token, email: a.email, device: d.id });
    setBusy("");
    if (!r.ok) return setErr(r.error ?? "Không gỡ được máy.");
    setList((l) => l?.map((x) => (x.email === a.email ? { ...x, devices: x.devices?.filter((y) => y.id !== d.id) } : x)) ?? l);
    void load();
  };

  const pending = list?.filter((a) => a.status === PENDING).length ?? 0;
  const needle = q.trim().toLowerCase();
  const match = (...parts: string[]) => !needle || parts.join(" ").toLowerCase().includes(needle);
  const byAccount = FILTERS.find((f) => f.id === filter);
  const shown = (list ?? [])
    .filter(byAccount?.test ?? (() => false))
    .filter((a) => match(a.name, a.email, a.unit, a.role));
  const machines = (list ?? [])
    .flatMap((a) => (a.devices ?? []).map((d) => ({ a, d })))
    .sort((x, y) => (y.d.seen || "").localeCompare(x.d.seen || ""));
  const shownMachines = machines.filter(({ a, d }) => match(a.name, a.email, a.unit, d.name, d.apps));
  const nameOf = (email: string) => list?.find((a) => a.email === email)?.name ?? "";
  const shownLog = log.filter((r) => match(r.email, nameOf(r.email), r.what, r.detail));
  const approved = list?.filter((a) => a.status === OK) ?? [];
  const stats = [
    { label: "Chờ duyệt", value: pending },
    { label: "Đã duyệt", value: approved.length },
    { label: "Đã kích hoạt app", value: approved.filter((a) => a.devices?.length).length },
    { label: "Máy đang dùng", value: machines.length },
  ];

  return (
    <div className="panel">
      <div className="acc-head">
        <h2>
          Tài khoản{" "}
          {pending > 0 && <span className="acc-badge">{pending} chờ duyệt</span>}
        </h2>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => void load()}>
          Tải lại
        </button>
      </div>
      <p className="muted" style={{ marginBottom: 14 }}>
        Duyệt hoặc từ chối thì người đăng ký nhận email báo ngay. Tài khoản đã duyệt dùng không hết hạn; khóa thì mất quyền
        ngay ở lần mở trang sau.
      </p>
      {list && (
        <dl className="acc-stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="acc-tools">
        <div className="auth-tabs acc-filter" role="tablist">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" role="tab" aria-selected={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label} {list ? `(${list.filter(f.test).length})` : ""}
            </button>
          ))}
          <button type="button" role="tab" aria-selected={filter === "may"} onClick={() => setFilter("may")}>
            Máy đã kích hoạt {list ? `(${machines.length})` : ""}
          </button>
          <button type="button" role="tab" aria-selected={filter === "nhat-ky"} onClick={() => setFilter("nhat-ky")}>
            Nhật ký
          </button>
        </div>
        <input className="acc-search" placeholder="Tìm tên, email, đơn vị…" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {err && <p className="alert alert-err">{err}</p>}
      {!list ? (
        <p className="muted">Đang tải…</p>
      ) : filter === "may" ? (
        shownMachines.length === 0 ? (
          <p className="empty">Chưa có máy nào kích hoạt.</p>
        ) : (
          <div className="acc-list">
            {shownMachines.map(({ a, d }) => (
              <div key={a.email + d.id} className="acc-row">
                <div className="acc-info">
                  <b translate="no">{d.name}</b>
                  <div>
                    {a.name || a.email} <span className="muted">· {a.email}</span>
                  </div>
                  <div className="muted acc-meta">{d.apps}</div>
                  <div className="muted acc-meta">
                    Kích hoạt {deviceDay(d.created)} · mở gần nhất {dayTime(d.seen)}
                  </div>
                </div>
                <div className="acc-actions">
                  <button type="button" className="btn btn-ghost btn-sm" disabled={busy === a.email} onClick={() => void removeDevice(a, d)}>
                    Gỡ máy
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      ) : filter === "nhat-ky" ? (
        shownLog.length === 0 ? (
          <p className="empty">Chưa có việc nào được ghi.</p>
        ) : (
          <ul className="acc-log">
            {shownLog.map((r, i) => (
              <li key={r.at + r.email + i}>
                <time className="muted">{dayTime(r.at)}</time>
                <b>{r.what}</b>
                <span>
                  {nameOf(r.email) || r.email}
                  {r.detail && <span className="muted"> · {r.detail}</span>}
                </span>
              </li>
            ))}
          </ul>
        )
      ) : shown.length === 0 ? (
        <p className="empty">Không có tài khoản nào.</p>
      ) : (
        <div className="acc-list">
          {shown.map((a) => (
            <div key={a.email} className="acc-row">
              <div className="acc-info">
                <b>{a.name || "(chưa có tên)"}</b>
                <span className={`acc-st acc-st-${a.status === OK ? "ok" : a.status === PENDING ? "wait" : "no"}`}>
                  {a.owner ? "Quản trị" : a.status}
                </span>
                <div className="muted">
                  {a.email}
                  {a.phone && ` · ${a.phone}`}
                </div>
                <div>
                  {[a.role, a.unit].filter(Boolean).join(" · ") || <span className="muted">Chưa ghi đơn vị</span>}
                </div>
                <div className="muted acc-meta">
                  Đăng ký {day(a.created)} qua {a.via || "?"}
                  {a.approved && ` · duyệt ${day(a.approved)}`}
                </div>
                {a.status === OK && (
                  <div className="acc-meta">
                    {a.devices?.length ? `Máy đã kích hoạt: ${a.devices.length}${a.owner ? "" : `/${max}`}` : "Chưa kích hoạt máy nào"}
                  </div>
                )}
                {!!a.devices?.length && (
                  <ul className="dev-list">
                    {a.devices.map((d) => (
                      <li key={d.id}>
                        <b translate="no">{d.name}</b>
                        <span className="muted">
                          {d.apps} · mở gần nhất {deviceDay(d.seen)}
                        </span>
                        <button type="button" className="link-btn" disabled={busy === a.email} onClick={() => void removeDevice(a, d)}>
                          Gỡ máy
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {!a.owner && (
                <div className="acc-actions">
                  {a.status !== OK && (
                    <button type="button" className="btn btn-primary btn-sm" disabled={busy === a.email} onClick={() => void set(a, OK)}>
                      {a.status === LOCK ? "Mở khóa" : "Duyệt"}
                    </button>
                  )}
                  {a.status === PENDING && (
                    <button type="button" className="btn btn-outline btn-sm" disabled={busy === a.email} onClick={() => void set(a, NO)}>
                      Từ chối
                    </button>
                  )}
                  {a.status === OK && (
                    <button type="button" className="btn btn-ghost btn-sm" disabled={busy === a.email} onClick={() => void set(a, LOCK)}>
                      Khóa
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
