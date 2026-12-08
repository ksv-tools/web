"use client";

import { useCallback, useEffect, useState } from "react";
import { api, useAuth } from "./Auth";

type Item = {
  id: string;
  at: string;
  tool: string;
  message: string;
  name: string;
  contact: string;
  verified: boolean;
  done: boolean;
};

function dayTime(v: string) {
  const d = v ? new Date(v) : null;
  return d && !isNaN(d.getTime()) ? d.toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" }) : "";
}

/** Trang Quản trị: đọc góp ý người dùng gửi từ phần Công cụ, đánh dấu đã xử lý. */
export function AdminFeedback() {
  const { user } = useAuth();
  const [list, setList] = useState<Item[] | null>(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState("");
  const [showDone, setShowDone] = useState(false);

  const load = useCallback(async () => {
    if (!user?.admin) return;
    const r = await api("gop-y-list", { token: user.token });
    if (!r.ok) return setErr(r.error ?? "Không tải được góp ý.");
    setErr("");
    setList((r.items as Item[]) ?? []);
  }, [user]);

  useEffect(() => {
    void load();
  }, [load]);

  if (!user?.admin) return null;

  const set = async (x: Item) => {
    setBusy(x.id);
    const r = await api("gop-y-set", { token: user.token, id: x.id, done: !x.done });
    setBusy("");
    if (!r.ok) return setErr(r.error ?? "Không cập nhật được.");
    setList((l) => l?.map((y) => (y.id === x.id ? { ...y, done: !x.done } : y)) ?? l);
  };

  const open = list?.filter((x) => !x.done) ?? [];
  const done = list?.filter((x) => x.done) ?? [];
  const shown = showDone ? done : open;

  return (
    <div className="panel" id="gop-y">
      <div className="acc-head">
        <h2>
          Góp ý {open.length > 0 && <span className="acc-badge">{open.length} chưa xử lý</span>}
        </h2>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => void load()}>
          Tải lại
        </button>
      </div>
      {err && <p className="alert alert-err">{err}</p>}
      {!list ? (
        !err && <p className="muted">Đang tải…</p>
      ) : shown.length === 0 ? (
        <p className="empty">{showDone ? "Chưa có góp ý nào được xử lý." : "Không có góp ý mới."}</p>
      ) : (
        <div className="acc-list">
          {shown.map((x) => (
            <div key={x.id} className="acc-row">
              <div className="acc-info">
                <b>{x.tool || "Chung"}</b>
                <div className="fb-text" translate="no">
                  {x.message}
                </div>
                <div className="muted acc-meta">
                  {[dayTime(x.at), x.name, x.contact, x.verified ? "" : "chưa đăng nhập"].filter(Boolean).join(" · ")}
                </div>
              </div>
              <div className="acc-actions">
                <button type="button" className="btn btn-outline btn-sm" disabled={busy === x.id} onClick={() => void set(x)}>
                  {x.done ? "Chưa xử lý" : "Đã xử lý"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {done.length > 0 && (
        <button type="button" className="link-btn" style={{ marginTop: 12 }} onClick={() => setShowDone(!showDone)}>
          {showDone ? "Xem góp ý chưa xử lý" : `Xem góp ý đã xử lý (${done.length})`}
        </button>
      )}
    </div>
  );
}
