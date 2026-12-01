/**
 * Tính thời hạn tạm giam — chạy hoàn toàn trên trình duyệt.
 * Căn cứ Điều 134 BLTTHS (văn bản hợp nhất 104/VBHN-VPQH): thời hạn tạm giữ, tạm giam hết vào ngày ghi trong lệnh,
 * tính theo tháng thì 01 tháng = 30 ngày; ngày bắt đầu tính là ngày thứ nhất; không lùi sang ngày làm việc.
 * Ngày được giữ dạng số mili-giây UTC lúc 0 giờ để tránh lệch múi giờ.
 */

export const DAY = 86_400_000;
export const WEEKDAYS = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];

/** Nhận 03/07/2026, 3/7/2026, 03-07-2026, 03.07.2026, 03072026, 030726. Ngày không có thật → null. */
export function parseDate(input: string): number | null {
  const s = input.trim();
  if (!s) return null;
  let d: number, m: number, y: number;
  const parts = s.split(/[/\-.\s]+/);
  if (parts.length === 3) [d, m, y] = parts.map(Number);
  else if (/^\d{8}$/.test(s) || /^\d{6}$/.test(s)) [d, m, y] = [+s.slice(0, 2), +s.slice(2, 4), +s.slice(4)];
  else return null;
  if (![d, m, y].every(Number.isInteger)) return null;
  if (y < 100) y += 2000;
  const t = Date.UTC(y, m - 1, d);
  const c = new Date(t);
  return c.getUTCFullYear() === y && c.getUTCMonth() === m - 1 && c.getUTCDate() === d ? t : null;
}

/** Tự thêm dấu "/" khi gõ liền chữ số: 0307 → 03/07, 03072026 → 03/07/2026. */
export function maskDate(value: string): string {
  if (/[^\d/]/.test(value)) return value;
  const g = value.replace(/\D/g, "").slice(0, 8);
  if (g.length > 4) return `${g.slice(0, 2)}/${g.slice(2, 4)}/${g.slice(4)}`;
  if (g.length > 2) return `${g.slice(0, 2)}/${g.slice(2)}`;
  return g;
}

const p2 = (n: number) => String(n).padStart(2, "0");

export const addDays = (t: number, n: number) => t + n * DAY;
/** Số ngày tính cả ngày đầu và ngày cuối. */
export const spanDays = (a: number, b: number) => Math.round((b - a) / DAY) + 1;
export const weekday = (t: number) => WEEKDAYS[new Date(t).getUTCDay()];
export const isWeekend = (t: number) => [0, 6].includes(new Date(t).getUTCDay());

export function fmt(t: number): string {
  const d = new Date(t);
  return `${p2(d.getUTCDate())}/${p2(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`;
}

/** 111 → "03 tháng 21 ngày"; 120 → "04 tháng"; 9 → "09 ngày". */
export function thoiHan(n: number): string {
  const m = Math.floor(n / 30);
  const d = n % 30;
  return [m ? `${p2(m)} tháng` : "", d ? `${p2(d)} ngày` : ""].filter(Boolean).join(" ") || "00 ngày";
}

function ngayChu(t: number): string {
  const d = new Date(t);
  return `ngày ${p2(d.getUTCDate())} tháng ${p2(d.getUTCMonth() + 1)} năm ${d.getUTCFullYear()}`;
}

/** Câu ghi vào lệnh tạm giam, đúng dạng mẫu lệnh. */
export function cauLenh(start: number, end: number, days: number): string {
  return `Tạm giam trong thời hạn ${thoiHan(days)}, kể từ ${ngayChu(start)} đến ${ngayChu(end)}`;
}

export function todayUTC(): number {
  const n = new Date();
  return Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
}

export type Result =
  | { ok: false; error: string }
  | {
      ok: true;
      start: number;
      end: number;
      /** Số ngày tạm giam của lệnh (đã trừ tạm giữ nếu có). */
      days: number;
      /** Thời hạn ban đầu trước khi trừ tạm giữ (chỉ cách tính ngày kết thúc). */
      total?: number;
      custody: number;
    };

/** Cách 1: biết ngày bắt đầu + thời hạn (tháng, ngày) − ngày tạm giữ → ngày kết thúc. */
export function tinhNgayKetThuc(startText: string, months: number, days: number, custody: number): Result {
  const start = parseDate(startText);
  if (start === null) return { ok: false, error: "Ngày bắt đầu không hợp lệ (gõ ngày/tháng/năm, ví dụ 03072026)." };
  const total = months * 30 + days;
  if (total <= 0) return { ok: false, error: "Nhập thời hạn tạm giam (số tháng và/hoặc số ngày)." };
  const n = total - custody;
  if (n <= 0) return { ok: false, error: `Số ngày tạm giữ (${custody}) bằng hoặc lớn hơn thời hạn tạm giam (${total} ngày).` };
  return { ok: true, start, end: addDays(start, n - 1), days: n, total, custody };
}

/** Cách 2: biết ngày bắt đầu và ngày kết thúc → số ngày tạm giam. */
export function tinhSoNgay(startText: string, endText: string, custody: number): Result {
  const start = parseDate(startText);
  if (start === null) return { ok: false, error: "Ngày bắt đầu không hợp lệ (gõ ngày/tháng/năm, ví dụ 03072026)." };
  const end = parseDate(endText);
  if (end === null) return { ok: false, error: "Ngày kết thúc không hợp lệ (gõ ngày/tháng/năm, ví dụ 21102026)." };
  if (end < start) return { ok: false, error: "Ngày kết thúc phải sau ngày bắt đầu." };
  return { ok: true, start, end, days: spanDays(start, end), custody };
}

/* ======================= Tuổi bị can ======================= */

export type Age = { years: number; months: number; days: number };

/** Ngày sinh nhật thứ n (0 giờ ngày đó là lúc "đủ n tuổi"). Sinh 29/02 mà năm đó không nhuận thì tính 01/03. */
export function birthdayOf(birth: number, n: number): number {
  const b = new Date(birth);
  const y = b.getUTCFullYear() + n;
  const m = b.getUTCMonth();
  const d = b.getUTCDate();
  const t = Date.UTC(y, m, d);
  return new Date(t).getUTCMonth() === m ? t : Date.UTC(y, m + 1, 1);
}

/** Cộng k tháng vào ngày t; ngày không có thì lấy ngày cuối tháng (chỉ để hiển thị "x tháng y ngày"). */
function addMonths(t: number, k: number): number {
  const d = new Date(t);
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth() + k;
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return Date.UTC(y, m, Math.min(d.getUTCDate(), last));
}

/** Tuổi tại ngày `on` (null nếu `on` trước ngày sinh). */
export function ageOn(birth: number, on: number): Age | null {
  if (on < birth) return null;
  let years = new Date(on).getUTCFullYear() - new Date(birth).getUTCFullYear();
  while (years > 0 && birthdayOf(birth, years) > on) years--;
  const base = birthdayOf(birth, years);
  let months = 0;
  while (addMonths(base, months + 1) <= on) months++;
  const days = Math.round((on - addMonths(base, months)) / DAY);
  return { years, months, days };
}

export const fmtAge = (a: Age) =>
  `${a.years} tuổi${a.months ? ` ${a.months} tháng` : ""}${a.days ? ` ${a.days} ngày` : ""}`;

/** Nhóm tuổi theo Điều 12 BLHS và Luật Tư pháp người chưa thành niên: <14, 14–<16, 16–<18, ≥18. */
export type AgeGroup = "under14" | "14to16" | "16to18" | "adult";
export const ageGroup = (years: number): AgeGroup => (years < 14 ? "under14" : years < 16 ? "14to16" : years < 18 ? "16to18" : "adult");
