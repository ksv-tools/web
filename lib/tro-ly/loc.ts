/**
 * Lọc tài liệu trước khi hỏi AI: tải /tro-ly-ngu-canh.json một lần, chấm điểm từng mảnh theo từ trong câu hỏi,
 * chỉ gửi vài mảnh liên quan nhất (thay vì cả ~88 KB) để tiết kiệm token. Chạy trên trình duyệt, không tốn tiền.
 */
import { withBase } from "@/lib/config";
import type { Piece } from "./ngu-canh";
import { expand, norm, words } from "./tim";

type Prepared = { p: Piece; title: Set<string>; extra: Set<string>; body: Set<string>; text: string };

let loading: Promise<Prepared[]> | null = null;

function load(): Promise<Prepared[]> {
  loading ??= fetch(withBase("/tro-ly-ngu-canh.json"))
    .then((r) => (r.ok ? (r.json() as Promise<Piece[]>) : []))
    .then((list) =>
      list.map((p) => ({
        p,
        title: new Set(words(p.t)),
        extra: new Set(words(p.s ?? "")),
        body: new Set(words(p.b)),
        text: ` ${norm(`${p.t} ${p.s ?? ""} ${p.b}`)} `,
      })),
    )
    .catch(() => {
      loading = null;
      return [];
    });
  return loading;
}

function score(x: Prepared, qw: string[], pairs: string[]): number {
  let s = 0;
  for (const w of qw) s += x.title.has(w) ? 3 : x.extra.has(w) ? 2 : x.body.has(w) ? 1 : 0;
  for (const p of pairs) if (x.text.includes(` ${p} `)) s += 2; // hai từ liền nhau khớp: chắc hơn từ đơn
  return s;
}

/**
 * Trả về đoạn chữ gửi kèm câu hỏi. `before` = câu hỏi ngay trước (để hiểu câu hỏi nối tiếp kiểu "còn ... thì sao?").
 */
export async function relatedContext(question: string, before = ""): Promise<string> {
  const all = await load();
  if (!all.length) return "";
  const qw = [...new Set([...words(expand(question)), ...words(expand(before)).slice(0, 6)])];
  const seq = words(expand(question));
  const pairs = seq.slice(1).map((w, i) => `${seq[i]} ${w}`);
  const ranked = all
    .map((x) => ({ x, s: score(x, qw, pairs) }))
    .filter((r) => r.s >= 2)
    .sort((a, b) => b.s - a.s);
  // Mục hướng dẫn ngắn, dễ trùng từ chung: chỉ lấy khi khớp rõ (≥ 4 điểm và ≥ nửa điểm mục hướng dẫn cao nhất).
  const hd = ranked.filter((r) => r.x.p.k === "hd");
  const pick = [
    ...hd.filter((r) => r.s >= 4 && r.s * 2 >= hd[0].s).slice(0, 4),
    ...ranked.filter((r) => r.x.p.k === "vb").slice(0, 8),
  ];
  let out = "";
  for (const { x } of pick) {
    const part = `## ${x.p.k === "hd" ? "Hướng dẫn" : "Văn bản"}: ${x.p.t}\n${x.p.b.slice(0, 1500)}\n\n`;
    if (out.length + part.length > 12000) break;
    out += part;
  }
  return out.trim();
}
