"use client";

import { useState } from "react";

/** Nút sao chép một đoạn chữ (số tài khoản, nội dung chuyển khoản). */
export function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = document.createElement("textarea");
      t.value = text;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setDone(true);
    setTimeout(() => setDone(false), 1800);
  }
  return (
    <button type="button" className="btn btn-outline btn-sm" onClick={copy}>
      {done ? "Đã chép" : "Sao chép"}
    </button>
  );
}
