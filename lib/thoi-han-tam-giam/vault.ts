/**
 * Danh sách theo dõi bị can, mã hóa ngay trên trình duyệt bằng "mật khẩu theo dõi" của người dùng.
 * - Khóa: PBKDF2-SHA-256 (600.000 vòng) từ mật khẩu + muối ngẫu nhiên → AES-GCM 256 bit.
 * - Chỉ chuỗi đã mã hóa được gửi lên máy chủ (cột "Theo dõi tạm giam (mã hóa)" của tài khoản); mật khẩu không rời trình duyệt.
 * - Quên mật khẩu theo dõi thì không ai mở được danh sách cũ (kể cả người quản trị).
 */

export type TrackItem = {
  id: string;
  /** Họ tên hoặc mã hồ sơ. */
  name: string;
  /** yyyy-mm-dd */
  from: string;
  /** yyyy-mm-dd, ngày hết hạn tạm giam. */
  to: string;
  note: string;
};

type Blob1 = { v: 1; s: string; i: string; c: string };

const ITER = 600_000;
const enc = new TextEncoder();
const dec = new TextDecoder();

const toB64 = (b: ArrayBuffer | Uint8Array) => {
  const u = b instanceof Uint8Array ? b : new Uint8Array(b);
  let s = "";
  for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]!);
  return btoa(s);
};
const fromB64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

export type Vault = { key: CryptoKey; salt: Uint8Array };

async function derive(password: string, salt: Uint8Array): Promise<CryptoKey> {
  const base = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: salt as BufferSource, iterations: ITER, hash: "SHA-256" },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

/** Tạo kho mới (lần đầu đặt mật khẩu theo dõi). */
export async function createVault(password: string): Promise<Vault> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return { key: await derive(password, salt), salt };
}

/** Mở kho đã có. Sai mật khẩu → ném lỗi. */
export async function openVault(data: string, password: string): Promise<{ vault: Vault; items: TrackItem[] }> {
  const o = JSON.parse(data) as Blob1;
  if (o.v !== 1) throw new Error("Phiên bản dữ liệu không hỗ trợ.");
  const salt = fromB64(o.s);
  const key = await derive(password, salt);
  const vault = { key, salt };
  return { vault, items: await decryptWith(vault, o) };
}

async function decryptWith(vault: Vault, o: Blob1): Promise<TrackItem[]> {
  let plain: ArrayBuffer;
  try {
    plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: fromB64(o.i) as BufferSource }, vault.key, fromB64(o.c) as BufferSource);
  } catch {
    throw new Error("WRONG_PASSWORD");
  }
  const list = JSON.parse(dec.decode(plain));
  return Array.isArray(list) ? list.filter(isItem) : [];
}

/** Giải mã bản mới trên máy chủ bằng khóa đang mở (khi máy khác vừa sửa). */
export async function decryptData(vault: Vault, data: string): Promise<TrackItem[]> {
  return decryptWith(vault, JSON.parse(data) as Blob1);
}

export async function sealVault(vault: Vault, items: TrackItem[]): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv as BufferSource }, vault.key, enc.encode(JSON.stringify(items)));
  const o: Blob1 = { v: 1, s: toB64(vault.salt), i: toB64(iv), c: toB64(ct) };
  return JSON.stringify(o);
}

function isItem(x: unknown): x is TrackItem {
  const o = x as TrackItem;
  return !!o && typeof o.id === "string" && typeof o.name === "string" && typeof o.from === "string" && typeof o.to === "string";
}

export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
