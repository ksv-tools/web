"use client";

import { useState } from "react";
import { withBase } from "@/lib/config";

/** Ảnh người thực hiện: để mờ, bấm vào mới hiện rõ (bấm lần nữa thì mờ lại). */
export function AuthorPhoto({ alt }: { alt: string }) {
  const [shown, setShown] = useState(false);
  return (
    <button
      type="button"
      className={`author-photo ${shown ? "is-shown" : ""}`}
      onClick={() => setShown((v) => !v)}
      aria-pressed={shown}
      aria-label={shown ? "Làm mờ ảnh" : "Bấm để xem ảnh"}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={withBase("/anh/tac-gia.webp")} alt={alt} width={800} height={1000} loading="lazy" />
      <span className="author-photo-hint">Bấm để xem ảnh</span>
    </button>
  );
}
