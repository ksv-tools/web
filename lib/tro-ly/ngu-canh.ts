/**
 * Tài liệu nền cho Trợ lý KSV giai đoạn 2 (AI): mỗi mục hướng dẫn trong kho câu hỏi và mỗi văn bản trên trang là một "mảnh".
 * Dựng lúc build thành /tro-ly-ngu-canh.json (app/tro-ly-ngu-canh.json/route.ts). Khi hỏi AI, trình duyệt tải file này
 * (một lần), lọc lấy vài mảnh liên quan nhất (lib/tro-ly/loc.ts) rồi mới gửi đi — tiết kiệm token.
 */
import { DOCUMENTS, EFFECT_LABEL, fieldName, groupName } from "@/lib/documents";
import { ENTRIES } from "./kien-thuc";

/** k: "hd" = hướng dẫn dùng trang, "vb" = văn bản; t: tiêu đề; b: nội dung gửi cho AI; s: chữ thêm để tìm (không gửi). */
export type Piece = { k: "hd" | "vb"; t: string; b: string; s?: string };

export function buildPieces(): Piece[] {
  const out: Piece[] = [];
  for (const e of ENTRIES) {
    if (e.id === "chao" || e.id === "cam-on") continue;
    const links = e.links?.length ? "\nLiên kết: " + e.links.map((l) => `[${l.label}](${l.href})`).join(", ") : "";
    out.push({ k: "hd", t: e.q, b: e.a + links, s: e.keys.join(" ") });
  }
  for (const d of DOCUMENTS) {
    const pts = (d.points ?? []).join("; ");
    const meta = [
      d.number,
      d.date,
      `${fieldName(d.field)} / ${groupName(d.group)}`,
      d.effect ? EFFECT_LABEL[d.effect].text : "",
      d.internal ? "văn bản nội bộ (cần tài khoản đã duyệt)" : "",
    ].filter(Boolean);
    out.push({
      k: "vb",
      t: d.name,
      b: `${meta.join(" | ")}\nLiên kết: [${d.name}](/van-ban/xem?id=${d.id})` + (pts ? `\nNội dung chính: ${pts}` : ""),
      s: [d.title, d.note].filter(Boolean).join(" "),
    });
  }
  return out;
}
