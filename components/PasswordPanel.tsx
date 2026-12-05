"use client";

import { useState } from "react";
import { useAuth } from "./Auth";

/**
 * Trang Tài khoản: đặt mật khẩu (tài khoản đăng ký bằng Google chưa có mật khẩu) hoặc đổi mật khẩu.
 * Có mật khẩu thì đăng nhập được bằng email ở máy khác và kích hoạt app trực tiếp.
 */
export function PasswordPanel() {
  const { user, setPassword } = useAuth();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState("");
  if (!user) return null;
  const has = Boolean(user.hasPassword);

  return (
    <div className="panel">
      <div className="acc-head">
        <h3>Mật khẩu</h3>
        {!open && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setOpen(true);
              setDone("");
              setErr("");
            }}
          >
            {has ? "Đổi mật khẩu" : "Đặt mật khẩu"}
          </button>
        )}
      </div>
      <p className="muted" style={{ margin: "4px 0 12px" }}>
        {has
          ? "Tài khoản đã có mật khẩu: đăng nhập bằng email ở máy khác và kích hoạt app trực tiếp."
          : "Tài khoản đang đăng nhập bằng Google, chưa có mật khẩu. Đặt mật khẩu để đăng nhập bằng email và kích hoạt app không cần lấy mã."}
      </p>
      {done && <p className="alert alert-ok">{done}</p>}
      {open && (
        <form
          className="form auth-form"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const f = new FormData(form);
            if (f.get("password") !== f.get("password2")) return setErr("Hai lần nhập mật khẩu không khớp.");
            setBusy(true);
            setErr("");
            const r = await setPassword(String(f.get("current") ?? ""), String(f.get("password")));
            setBusy(false);
            if (r) return setErr(r);
            form.reset();
            setOpen(false);
            setDone(has ? "Đã đổi mật khẩu." : "Đã đặt mật khẩu. Từ nay đăng nhập được bằng email và mật khẩu này.");
          }}
        >
          {/* Giúp trình quản lý mật khẩu của trình duyệt lưu đúng tài khoản. */}
          <input type="email" name="username" value={user.email} autoComplete="username" readOnly hidden />
          {has && (
            <label>
              Mật khẩu hiện tại
              <input name="current" type="password" autoComplete="current-password" required />
            </label>
          )}
          <div className="form-row">
            <label>
              Mật khẩu mới
              <input name="password" type="password" autoComplete="new-password" minLength={8} required />
            </label>
            <label>
              Nhập lại
              <input name="password2" type="password" autoComplete="new-password" minLength={8} required />
            </label>
          </div>
          {err && <p className="alert alert-err">{err}</p>}
          <div className="row-actions">
            <button type="submit" className="btn btn-primary btn-sm" disabled={busy}>
              {busy ? "Đang lưu…" : "Lưu mật khẩu"}
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen(false)} disabled={busy}>
              Hủy
            </button>
          </div>
          {has && <p className="auth-note">Quên mật khẩu hiện tại? Đăng xuất rồi bấm “Quên mật khẩu?” ở trang Đăng nhập.</p>}
        </form>
      )}
    </div>
  );
}

/**
 * Trang Tài khoản: tên đăng nhập, dùng thay email ở ô đăng nhập và khi kích hoạt app (vẫn cần mật khẩu).
 * Tên "admin" và vài tên tương tự chỉ người quản trị đặt được.
 */
export function UsernamePanel() {
  const { user, setUsername } = useAuth();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState("");
  if (!user) return null;
  const cur = user.username ?? "";

  const save = async (name: string) => {
    setBusy(true);
    setErr("");
    const r = await setUsername(name);
    setBusy(false);
    if (r) return setErr(r);
    setOpen(false);
    setDone(name ? `Đã lưu. Từ nay đăng nhập được bằng tên “${name.toLowerCase()}”.` : "Đã bỏ tên đăng nhập.");
  };

  return (
    <div className="panel">
      <div className="acc-head">
        <h3>Tên đăng nhập</h3>
        {!open && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setOpen(true);
              setDone("");
              setErr("");
            }}
          >
            {cur ? "Đổi tên đăng nhập" : "Đặt tên đăng nhập"}
          </button>
        )}
      </div>
      <p className="muted" style={{ margin: "4px 0 12px" }}>
        {cur ? (
          <>
            Đang dùng: <b>{cur}</b>. Ở ô đăng nhập gõ tên này hoặc email, cùng mật khẩu.
          </>
        ) : (
          "Chưa đặt. Đặt tên ngắn (ví dụ nguyenvana) để đăng nhập thay cho email; vẫn cần mật khẩu."
        )}
      </p>
      {cur && !user.hasPassword && (
        <p className="auth-note">Tài khoản chưa có mật khẩu: đặt mật khẩu ở mục Mật khẩu thì mới đăng nhập bằng tên này được.</p>
      )}
      {done && <p className="alert alert-ok">{done}</p>}
      {open && (
        <form
          className="form auth-form"
          onSubmit={(e) => {
            e.preventDefault();
            void save(String(new FormData(e.currentTarget).get("username") ?? "").trim());
          }}
        >
          <label>
            Tên đăng nhập
            <input
              name="username"
              defaultValue={cur}
              autoCapitalize="none"
              spellCheck={false}
              pattern="[A-Za-z0-9][A-Za-z0-9._\-]{2,29}"
              title="3–30 ký tự: chữ không dấu, số, dấu chấm, gạch ngang, gạch dưới"
              required
            />
          </label>
          <p className="auth-note">3–30 ký tự: chữ không dấu, số, dấu chấm, gạch ngang, gạch dưới; không phân biệt hoa thường.</p>
          {err && <p className="alert alert-err">{err}</p>}
          <div className="row-actions">
            <button type="submit" className="btn btn-primary btn-sm" disabled={busy}>
              {busy ? "Đang lưu…" : "Lưu tên đăng nhập"}
            </button>
            {cur && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => void save("")} disabled={busy}>
                Bỏ tên đăng nhập
              </button>
            )}
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen(false)} disabled={busy}>
              Hủy
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
