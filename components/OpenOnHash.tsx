"use client";

import { useEffect } from "react";

/** Liên kết tới một mục thu gọn (ví dụ /gioi-thieu#ung-ho): tự mở mục đó và các mục chứa nó, rồi cuộn tới. */
export function OpenOnHash() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      for (let n: HTMLElement | null = el; n; n = n.parentElement) {
        if (n instanceof HTMLDetailsElement) n.open = true;
      }
      el.scrollIntoView({ block: "start" });
    };
    // Chờ trang gắn xong (giống phần dịch tiếng Anh trong Prefs).
    const t = setTimeout(open, 150);
    window.addEventListener("hashchange", open);
    return () => {
      clearTimeout(t);
      window.removeEventListener("hashchange", open);
    };
  }, []);
  return null;
}
