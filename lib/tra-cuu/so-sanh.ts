/** Tra cứu, so sánh BLHS, BLTTHS 2015 và 2026. Dữ liệu: public/tra-cuu/blhs-bltths-2026.json. */

export type LawId = "blhs" | "bltths";
export type Ben = "old" | "new";
export type Kind = "sua-doi" | "bo-sung" | "bai-bo";

export type Item = {
  id: string;
  law: LawId;
  no: string;
  arts: string;
  aOld: string;
  aOld2?: string;
  aNew: string;
  name: string;
  ch: number;
  old: string;
  new: string;
  chg: string;
  tr: string;
  kind: Kind;
  flags: string[];
};

export type Law = {
  short: string;
  name: string;
  old: string;
  new: string;
  chapters: string[];
  docs: Record<Ben, string>;
  /** số điều → [tên điều, trang trong file PDF (0: không biết)] */
  dieu: Record<Ben, Record<string, [string, number]>>;
  /** điều mới → điều cũ cùng tên */
  cungTen: Record<string, string>;
  /** điều mới ngoài bảng, so từng chữ giống hệt điều cũ cùng tên (bỏ qua số điều dẫn chiếu) */
  giong: string[];
};

export type Data = { laws: Record<LawId, Law>; items: Item[] };

export const LAW_IDS: LawId[] = ["blhs", "bltths"];
export const KIND: Record<Kind, string> = { "sua-doi": "Sửa đổi", "bo-sung": "Bổ sung, mới", "bai-bo": "Bãi bỏ" };
export const FLAG: Record<string, string> = {
  "ap-dung-ngay": "Áp dụng từ 03/12/2026",
  "dinh-luong": "Thay đổi định lượng",
  "tu-hinh": "Bỏ tử hình",
  "khong-hoi-to": "Không hồi tố",
  "can-doi-chieu": "Cần đối chiếu",
  "moc-2028": "Hiệu lực 01/01/2028",
  "ghep-tu-dong": "Ghép tự động",
};

/** Bỏ dấu, chữ thường, giữ nguyên độ dài chuỗi để tô sáng đúng vị trí. */
export function norm(s: string): string {
  let o = "";
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    const n = c.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    o += n === "đ" ? "d" : n.length === 1 ? n : (c.toLowerCase()[0] ?? c);
  }
  return o;
}

/** `re`: chỉ có khi tìm cụm từ chính xác (đúng dấu, nguyên từ, không phân biệt hoa thường). */
export type Query = { raw: string; art: string; terms: string[]; re?: RegExp };

const thuong = (s: string) => s.normalize("NFC").toLowerCase();

export function parseQuery(q: string, chinhXac = false): Query {
  const raw = norm(q.normalize("NFC").trim()).replace(/\s+/g, " ");
  const m = raw.match(/^(?:dieu\s*)?(\d+[a-z]?)$/);
  const tu = thuong(q).trim().split(/\s+/).filter(Boolean);
  const re =
    chinhXac && !m && tu.length
      ? new RegExp(`(?<![\\p{L}\\p{N}])${tu.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("\\s+")}(?![\\p{L}\\p{N}])`, "gu")
      : undefined;
  return { raw, art: m ? m[1] : "", terms: raw.split(" ").filter(Boolean), re };
}

const cache = new WeakMap<Item, string>();
export function textOf(it: Item): string {
  let t = cache.get(it);
  if (t === undefined) {
    t = norm([it.arts, it.name, it.old, it.new, it.chg, it.tr].join("\n"));
    cache.set(it, t);
  }
  return t;
}

/** Chữ có chứa đúng cụm đang tìm không (chỉ dùng khi có `q.re`). */
const dung = (s: string, re: RegExp) => thuong(s).search(re) >= 0;
const cacChu = (it: Item) => [it.arts, it.name, it.old, it.new, it.chg, it.tr];

export const coDieu = (it: Item, n: string, ben: Ben) => (ben === "new" ? it.aNew === n : it.aOld === n || it.aOld2 === n);

export function matchQuery(it: Item, q: Query): boolean {
  if (!q.raw) return true;
  if (q.art) return coDieu(it, q.art, "new") || coDieu(it, q.art, "old");
  if (q.re) return cacChu(it).some((s) => dung(s, q.re!));
  const t = textOf(it);
  return t.includes(q.raw) || q.terms.every((w) => t.includes(w));
}

/** Xếp: khớp tên điều → khớp nguyên cụm → đủ từ. Tìm theo số điều: luật mới trước, luật cũ sau. */
export function rank(it: Item, q: Query): number {
  if (!q.raw) return 0;
  if (q.art) return coDieu(it, q.art, "new") ? 0 : 1;
  if (q.re) return dung(it.name, q.re) ? 0 : 1;
  return norm(it.name).includes(q.raw) ? 0 : textOf(it).includes(q.raw) ? 1 : 2;
}

// ---------- Điều ngoài bảng so sánh ----------

export type Ngoai = { law: LawId; ben: Ben; so: string; ten: string; giong: boolean; doi?: string; baiBo?: boolean };

/** Chương về người dưới 18 tuổi, đã bãi bỏ theo Luật Tư pháp người chưa thành niên. */
const BAI_BO: Record<LawId, [number, number]> = { blhs: [90, 107], bltths: [413, 430] };

/** Các điều không có mục nào trong bảng (tra theo số điều hoặc theo tên điều). */
export function ngoaiBang(d: Data, q: Query, laws: LawId[]): Ngoai[] {
  if (!q.raw || (!q.art && q.raw.length < 3)) return [];
  const out: Ngoai[] = [];
  for (const l of laws) {
    const L = d.laws[l];
    const items = d.items.filter((i) => i.law === l);
    const moi = new Set(items.map((i) => i.aNew));
    const cu = new Set(items.flatMap((i) => [i.aOld, i.aOld2 ?? ""]));
    const giong = new Set(L.giong);
    const cuSangMoi = new Map(Object.entries(L.cungTen).map(([m, c]) => [c, m]));
    const khop = (so: string, ten: string) => (q.art ? so === q.art : q.re ? dung(ten, q.re) : norm(ten).includes(q.raw));
    for (const [so, [ten]] of Object.entries(L.dieu.new))
      if (!moi.has(so) && khop(so, ten)) out.push({ law: l, ben: "new", so, ten, giong: giong.has(so), doi: L.cungTen[so] });
    for (const [so, [ten]] of Object.entries(L.dieu.old)) {
      if (cu.has(so) || !khop(so, ten)) continue;
      const doi = cuSangMoi.get(so);
      // Tìm theo tên: điều cũ đã hiện kèm điều mới cùng tên thì không lặp lại.
      if (!q.art && doi && !moi.has(doi)) continue;
      out.push({ law: l, ben: "old", so, ten, giong: !!doi && giong.has(doi), doi });
    }
    const n = Number(q.art);
    if (q.art && n >= BAI_BO[l][0] && n <= BAI_BO[l][1] && !cu.has(q.art))
      out.push({ law: l, ben: "old", so: q.art, ten: "", giong: false, baiBo: true });
  }
  return out;
}

// ---------- Tô khác biệt (so theo từ, LCS) ----------

export type Seg = { t: string; c: "" | "ins" | "del" };

const key = (w: string) => norm(w).replace(/[“”"[\]().,;:]/g, "");

export function diff(a: string, b: string): { a: Seg[]; b: Seg[] } | null {
  const A = a.match(/\s+|\S+/g) ?? [];
  const B = b.match(/\s+|\S+/g) ?? [];
  const pick = (T: string[]) => T.flatMap((t, i) => (/\S/.test(t) ? [{ k: key(t), i }] : []));
  const wa = pick(A);
  const wb = pick(B);
  const n = wa.length;
  const m = wb.length;
  if (n * m > 16_000_000) return null;
  const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      dp[i][j] = wa[i].k === wb[j].k ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const ka = new Set<number>();
  const kb = new Set<number>();
  for (let i = 0, j = 0; i < n && j < m; ) {
    if (wa[i].k === wb[j].k) {
      ka.add(wa[i++].i);
      kb.add(wb[j++].i);
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  const build = (T: string[], keep: Set<number>, cls: "ins" | "del") => {
    const out: Seg[] = [];
    T.forEach((t, k) => {
      const last = out[out.length - 1];
      let c: Seg["c"];
      if (/\S/.test(t)) c = keep.has(k) ? "" : cls;
      else c = last?.c && k + 1 < T.length && !keep.has(k + 1) && !t.includes("\n") ? last.c : "";
      if (last && last.c === c) last.t += t;
      else out.push({ t, c });
    });
    return out;
  };
  return { a: build(A, ka, "del"), b: build(B, kb, "ins") };
}

/** Ô chỉ ghi chú "không có đoạn tương ứng", không phải nguyên văn luật. */
export const laGhiChu = (s: string) => /^(\[Chưa ghép|Không có (đoạn|quy định))/.test(s.trim());

/** Vị trí cần tô vàng trong `text`. */
export function hits(text: string, q: Query): [number, number][] {
  if (!q.raw || q.art) return [];
  const r: [number, number][] = [];
  if (q.re) {
    // Dữ liệu đã ở dạng NFC nên vị trí trùng với chữ gốc.
    for (const x of text.toLowerCase().matchAll(q.re)) r.push([x.index, x.index + x[0].length]);
  } else {
    const t = norm(text);
    const words = t.includes(q.raw) ? [q.raw] : q.terms.filter((w) => w.length >= 3);
    for (const w of words) for (let i = t.indexOf(w); i >= 0; i = t.indexOf(w, i + w.length)) r.push([i, i + w.length]);
  }
  r.sort((x, y) => x[0] - y[0]);
  const out: [number, number][] = [];
  for (const x of r) {
    const last = out[out.length - 1];
    if (last && x[0] <= last[1]) last[1] = Math.max(last[1], x[1]);
    else out.push([x[0], x[1]]);
  }
  return out;
}
