"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { TOOLS } from "@/lib/tools";
import { api, useAuth } from "./Auth";

/** Nút "Góp ý": mở hộp để người dùng đề nghị sửa / thêm tính năng. `tool` = slug công cụ chọn sẵn. */
export function FeedbackButton({ tool, className = "btn btn-primary btn-sm" }: { tool?: string; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        Góp ý
      </button>
      {open && <FeedbackDialog tool={tool} onClose={() => setOpen(false)} />}
    </>
  );
}

function FeedbackDialog({ tool, onClose }: { tool?: string; onClose: () => void }) {
  const { user } = useAuth();
  const ref = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    setErr("");
    setState("sending");
    const r = await api("gop-y", {
      token: user?.token,
      tool: get("tool"),
      message: get("message"),
      name: get("name"),
      contact: get("contact"),
    });
    if (r.ok) return setState("done");
    setState("idle");
    setErr(r.error ?? "Chưa gửi được. Vui lòng thử lại sau.");
  }

  return (
    <dialog ref={ref} className="fb-dialog" aria-labelledby="fb-title" onClose={onClose}>
      <div className="fb-head">
        <h2 id="fb-title">Góp ý về công cụ</h2>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => ref.current?.close()}>
          Đóng
        </button>
      </div>
      {state === "done" ? (
        <p className="alert alert-ok">Đã gửi góp ý. Cảm ơn bạn!</p>
      ) : (
        <form className="form" onSubmit={submit}>
          <label>
            <span>Công cụ</span>
            <select name="tool" defaultValue={TOOLS.find((t) => t.slug === tool)?.name ?? "Chung"}>
              <option value="Chung">Chung (đề nghị công cụ mới…)</option>
              {TOOLS.filter((t) => t.status === "ready").map((t) => (
                <option key={t.slug} value={t.name}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>
              Cần sửa hoặc thêm gì <b className="req">*</b>
            </span>
            <textarea name="message" rows={5} required minLength={5} maxLength={2000} placeholder="Mô tả lỗi hoặc tính năng bạn cần…" />
          </label>
          {user ? (
            <p className="muted fb-note">
              Gửi với tên <b>{user.name || user.email}</b>.
            </p>
          ) : (
            <div className="form-row">
              <label>
                <span>Họ tên (không bắt buộc)</span>
                <input name="name" maxLength={100} />
              </label>
              <label>
                <span>Email hoặc điện thoại (không bắt buộc)</span>
                <input name="contact" maxLength={120} />
              </label>
            </div>
          )}
          <p className="muted fb-note">Không nhập thông tin vụ án, tên người, hồ sơ.</p>
          {err && <p className="alert alert-err">{err}</p>}
          <div>
            <button type="submit" className="btn btn-primary" disabled={state === "sending"}>
              {state === "sending" ? "Đang gửi…" : "Gửi góp ý"}
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}

/** Dải cuối trang công cụ con (trang danh sách /cong-cu đã có nút ở đầu trang). */
export function FeedbackBar() {
  const slug = usePathname().split("/")[2];
  if (!slug) return null;
  return (
    <div className="wrap fb-bar">
      <span>Cần sửa hoặc thêm tính năng cho công cụ này?</span>
      <FeedbackButton key={slug} tool={slug} />
    </div>
  );
}
