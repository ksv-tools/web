/**
 * Bộ tìm câu trả lời của Trợ lý KSV: bỏ dấu, so khớp cụm từ khóa và từ đơn, chấm điểm.
 * Không dùng AI, chạy ngay trên trình duyệt.
 */
import { ENTRIES, type Entry } from "./kien-thuc";

/** Chữ thường, bỏ dấu tiếng Việt, đ → d, chỉ giữ chữ số và khoảng trắng. */
export function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Từ quá chung, không giúp phân biệt câu hỏi. */
const STOP = new Set(
  (
    "toi minh em anh chi ban la gi the nao sao lam co khong duoc o dau nao nhu cua cho voi va hay thi ma de " +
    "vay a a nhe nha oi u kieu bang trong tren duoi nay do nhung cac mot hai can muon xin hoi giup biet " +
    "khi bao lau gio roi chua da dang se phai bi cach dung"
  ).split(" "),
);

/** Viết tắt hay gặp → đầy đủ (đã bỏ dấu). */
const SHORT: Record<string, string> = {
  mk: "mat khau",
  pass: "mat khau",
  password: "mat khau",
  tk: "tai khoan",
  acc: "tai khoan",
  vb: "van ban",
  dk: "dang ky",
  dn: "dang nhap",
  ud: "ung dung",
  win: "windows",
};
export const expand = (s: string) =>
  norm(s)
    .split(" ")
    .map((w) => SHORT[w] ?? w)
    .join(" ");

export const words = (s: string) => norm(s).split(" ").filter((w) => w.length > 1 && !STOP.has(w));

type Prepared = { e: Entry; phrases: string[]; tokens: Set<string> };

let PREP: Prepared[] | null = null;
function prepared(): Prepared[] {
  if (!PREP) {
    PREP = ENTRIES.map((e) => {
      const phrases = [...e.keys, e.q].map(norm).filter(Boolean);
      const tokens = new Set<string>();
      for (const p of phrases) for (const w of words(p)) tokens.add(w);
      return { e, phrases, tokens };
    });
  }
  return PREP;
}

export type Hit = { e: Entry; score: number };

/** Chấm điểm mọi mục cho câu hỏi; `path` = trang đang mở (mục thuộc trang đó được cộng điểm nhẹ). */
export function search(question: string, path = ""): Hit[] {
  const q = ` ${expand(question)} `;
  const qw = words(expand(question));
  if (!q.trim()) return [];
  const hits: Hit[] = [];
  for (const { e, phrases, tokens } of prepared()) {
    let score = 0;
    // Cụm từ khóa nằm trọn trong câu hỏi: cụm càng dài càng chắc.
    let best = 0;
    for (const p of phrases) {
      if (q.includes(` ${p} `)) best = Math.max(best, p.split(" ").length);
    }
    score += best * 3;
    // Từ đơn trùng nhau.
    let same = 0;
    for (const w of qw) if (tokens.has(w)) same++;
    score += same;
    if (qw.length && same === qw.length && same >= 2) score += 1; // mọi từ của câu hỏi đều khớp
    if (score > 0 && e.pages?.some((p) => path.startsWith(p))) score += 0.5;
    if (score > 0) hits.push({ e, score });
  }
  return hits.sort((a, b) => b.score - a.score);
}

/** Điểm tối thiểu để trả lời thẳng; thấp hơn thì đưa vài câu gần đúng cho người dùng chọn. */
export const SURE = 3;
/** Điểm tối thiểu để đưa vào danh sách "Có phải anh/chị muốn hỏi". */
export const MAYBE = 2;

export function byId(id: string): Entry | undefined {
  return ENTRIES.find((e) => e.id === id);
}
