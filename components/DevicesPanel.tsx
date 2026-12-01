"use client";

import { useCallback, useEffect, useState } from "react";
import { api, useAuth } from "./Auth";
import { CopyButton } from "./CopyButton";

/** Một máy tính đã kích hoạt app (trang "Thiết bị" trên máy chủ). */
export type Device = { id: string; name: string; apps: string; created: string; seen: string };

export function deviceDay(v: string) {
  const d = v ? new Date(v) : null;
  return d && !isNaN(d.getTime()) ? d.toLocaleDateString("vi-VN") : "";
}

/** Trang Tài khoản: lấy mã kích hoạt app và xem các máy đã dùng. */
export function DevicesPanel() {
  const { user, approved } = useAuth();
  const [devices, setDevices] = useState<Device[] | null>(null);
  const [max, setMax] = useState(2);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const token = user?.token;

  const load = useCallback(async () => {
    if (!token) return;
    const r = await api("dev-mine", { token });
    if (!r.ok) return;
    setDevices((r.devices as Device[]) ?? []);
    setMax(Number(r.max ?? 2));
  }, [token]);

  useEffect(() => {
    void load();
  }, [load]);

  if (!approved) return null;

  const getCode = async () => {
    setBusy(true);
    setErr("");
    const r = await api("app-code", { token });
    setBusy(false);
    if (!r.ok || typeof r.code !== "string") return setErr(r.error ?? "Không lấy được mã. Thử lại sau.");
    setCode(r.code);
  };

  return (
    <div className="panel">
      <h3>Kích hoạt app trên máy tính</h3>
      <p className="muted" style={{ marginBottom: 12 }}>
        Mở app lần đầu thì đăng nhập bằng email, mật khẩu của tài khoản này. Bạn đăng nhập web bằng Google thì lấy mã kích
        hoạt dưới đây rồi dán vào app. Mỗi tài khoản dùng tối đa 2 máy.
      </p>
      {code ? (
        <div className="act-code">
          <code translate="no">{code}</code>
          <CopyButton text={code} />
          <span className="muted">Mã dùng một lần, hết hạn sau 10 phút.</span>
        </div>
      ) : (
        <button type="button" className="btn btn-primary btn-sm act-btn" disabled={busy} onClick={() => void getCode()}>
          {busy ? "Đang lấy mã…" : "Lấy mã kích hoạt"}
        </button>
      )}
      {err && <p className="alert alert-err">{err}</p>}
      {devices && (
        <>
          <p className="act-count">
            <b>Máy đã kích hoạt:</b> {max ? `${devices.length}/${max}` : devices.length}{" "}
            <button type="button" className="link-btn" onClick={() => void load()}>
              Tải lại
            </button>
          </p>
          {devices.length > 0 && (
            <ul className="dev-list">
              {devices.map((d) => (
                <li key={d.id}>
                  <b translate="no">{d.name}</b>
                  <span className="muted">
                    {d.apps} · mở gần nhất {deviceDay(d.seen)}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <p className="muted">Đổi máy hoặc cài lại Windows mà hết lượt: liên hệ người quản trị để gỡ máy cũ.</p>
        </>
      )}
    </div>
  );
}
