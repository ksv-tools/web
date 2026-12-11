/**
 * Tính án phí, lệ phí Tòa án theo Nghị quyết 326/2016/UBTVQH14 (Danh mục ban hành kèm theo).
 * Số tiền tính bằng đồng, làm tròn đến đồng. Tỷ lệ ghi theo phần vạn (bp) để tránh sai số số thực: 5% = 500, 0,1% = 10.
 */

export type Linh = "ds" | "kdtm" | "ld";

export const LINH_TEN: Record<Linh, string> = {
  ds: "Dân sự, hôn nhân và gia đình",
  kdtm: "Kinh doanh, thương mại",
  ld: "Lao động",
};

/** Mức cố định trong Danh mục. */
export const MUC = {
  hsST: 200_000,
  hsPT: 200_000,
  dsKhongGiaNgach: 300_000, // ds, hngđ, lao động không có giá ngạch
  kdtmKhongGiaNgach: 3_000_000,
  dsPT: 300_000, // ds, hngđ, lao động phúc thẩm
  kdtmPT: 2_000_000,
  hcST: 300_000,
  hcPT: 300_000,
} as const;

type Bac = {
  /** Điểm trong Danh mục: a, b, c… */
  diem: string;
  /** Cận trên (đồng), null = không giới hạn. */
  den: number | null;
  /** Số tiền cố định cộng thêm. */
  co: number;
  /** Tỷ lệ phần vạn trên phần vượt `vuot`. 0 = mức cố định. */
  bp: number;
  vuot: number;
  /** Không thấp hơn (lao động, điểm b). */
  toiThieu?: number;
  moTa: string;
};

const TR = 1_000_000;
const TY = 1_000_000_000;

const BAC_TREN_400: Bac[] = [
  { diem: "c", den: 800 * TR, co: 20 * TR, bp: 400, vuot: 400 * TR, moTa: "Từ trên 400.000.000 đồng đến 800.000.000 đồng" },
  { diem: "d", den: 2 * TY, co: 36 * TR, bp: 300, vuot: 800 * TR, moTa: "Từ trên 800.000.000 đồng đến 2.000.000.000 đồng" },
  { diem: "đ", den: 4 * TY, co: 72 * TR, bp: 200, vuot: 2 * TY, moTa: "Từ trên 2.000.000.000 đồng đến 4.000.000.000 đồng" },
  { diem: "e", den: null, co: 112 * TR, bp: 10, vuot: 4 * TY, moTa: "Từ trên 4.000.000.000 đồng" },
];

/** Biểu án phí dân sự sơ thẩm có giá ngạch: mục 1.3, 1.4, 1.5 phần II Danh mục án phí. */
export const BIEU: Record<Linh, { muc: string; bac: Bac[] }> = {
  ds: {
    muc: "1.3",
    bac: [
      { diem: "a", den: 6 * TR, co: 300_000, bp: 0, vuot: 0, moTa: "Từ 6.000.000 đồng trở xuống" },
      { diem: "b", den: 400 * TR, co: 0, bp: 500, vuot: 0, moTa: "Từ trên 6.000.000 đồng đến 400.000.000 đồng" },
      ...BAC_TREN_400,
    ],
  },
  kdtm: {
    muc: "1.4",
    bac: [
      { diem: "a", den: 60 * TR, co: 3 * TR, bp: 0, vuot: 0, moTa: "Từ 60.000.000 đồng trở xuống" },
      { diem: "b", den: 400 * TR, co: 0, bp: 500, vuot: 0, moTa: "Từ trên 60.000.000 đồng đến 400.000.000 đồng" },
      ...BAC_TREN_400,
    ],
  },
  ld: {
    muc: "1.5",
    bac: [
      { diem: "a", den: 6 * TR, co: 300_000, bp: 0, vuot: 0, moTa: "Từ 6.000.000 đồng trở xuống" },
      { diem: "b", den: 400 * TR, co: 0, bp: 300, vuot: 0, toiThieu: 300_000, moTa: "Từ trên 6.000.000 đồng đến 400.000.000 đồng" },
      { diem: "c", den: 2 * TY, co: 12 * TR, bp: 200, vuot: 400 * TR, moTa: "Từ trên 400.000.000 đồng đến 2.000.000.000 đồng" },
      { diem: "d", den: null, co: 44 * TR, bp: 10, vuot: 2 * TY, moTa: "Từ trên 2.000.000.000 đồng" },
    ],
  },
};

export type KetQua = {
  tien: number;
  /** Ví dụ "điểm b mục 1.3" */
  diem: string;
  /** Diễn giải: "5% × 100.000.000 = 5.000.000 đồng" */
  congThuc: string;
};

const pct = (bp: number) => (bp % 100 === 0 ? `${bp / 100}%` : `${String(bp / 100).replace(".", ",")}%`);

/** Án phí dân sự sơ thẩm có giá ngạch theo giá trị `v` (đồng). */
export function coGiaNgach(linh: Linh, v: number): KetQua {
  const { muc, bac } = BIEU[linh];
  const b = bac.find((x) => x.den === null || v <= x.den)!;
  const diem = `điểm ${b.diem} mục ${muc}`;
  if (b.bp === 0) return { tien: b.co, diem, congThuc: `mức cố định ${fmtTien(b.co)} đồng` };
  const phan = v - b.vuot;
  let tien = b.co + Math.round((phan * b.bp) / 10_000);
  let congThuc = b.co
    ? `${fmtTien(b.co)} + ${pct(b.bp)} × (${fmtTien(v)} − ${fmtTien(b.vuot)}) = ${fmtTien(tien)} đồng`
    : `${pct(b.bp)} × ${fmtTien(v)} = ${fmtTien(tien)} đồng`;
  if (b.toiThieu && tien < b.toiThieu) {
    tien = b.toiThieu;
    congThuc += `, nâng lên mức tối thiểu ${fmtTien(b.toiThieu)} đồng`;
  }
  return { tien, diem, congThuc };
}

/** Án phí dân sự sơ thẩm không có giá ngạch. */
export function khongGiaNgach(linh: Linh): KetQua {
  return linh === "kdtm"
    ? { tien: MUC.kdtmKhongGiaNgach, diem: "mục 1.2", congThuc: "mức cố định 3.000.000 đồng" }
    : { tien: MUC.dsKhongGiaNgach, diem: "mục 1.1", congThuc: "mức cố định 300.000 đồng" };
}

/** Tạm ứng án phí dân sự sơ thẩm (Điều 7 khoản 2, khoản 4). */
export function tamUngST(linh: Linh, giaTri: number | null, rutGon: boolean): { tien: number; giaiThich: string } {
  const kg = khongGiaNgach(linh).tien;
  let tien: number;
  let giaiThich: string;
  if (giaTri === null) {
    tien = kg;
    giaiThich = "bằng mức án phí không có giá ngạch";
  } else {
    const nua = Math.round(coGiaNgach(linh, giaTri).tien / 2);
    tien = Math.max(nua, kg);
    giaiThich =
      nua >= kg
        ? `50% án phí tính trên giá trị yêu cầu (${fmtTien(nua)} đồng)`
        : `50% án phí là ${fmtTien(nua)} đồng, thấp hơn mức không có giá ngạch nên lấy ${fmtTien(kg)} đồng`;
  }
  if (rutGon) {
    tien = Math.round(tien / 2);
    giaiThich += "; thủ tục rút gọn nên bằng 50% (khoản 4 Điều 7)";
  }
  return { tien, giaiThich };
}

/* ---------------- Phúc thẩm ---------------- */

export type LoaiPT = "hs" | "ds" | "kdtm" | "hc";
export const LOAI_PT_TEN: Record<LoaiPT, string> = {
  hs: "Hình sự (kháng cáo phần hình sự)",
  ds: "Dân sự, hôn nhân và gia đình, lao động (kể cả phần dân sự trong vụ án hình sự, hành chính)",
  kdtm: "Kinh doanh, thương mại",
  hc: "Hành chính",
};

export type KetQuaPT = "giu" | "sua" | "huy" | "rutTruoc" | "rutTai" | "thoaThuan" | "rutDon" | "chapNhan";
export const KQ_PT_TEN: Record<KetQuaPT, string> = {
  giu: "Giữ nguyên bản án, quyết định sơ thẩm",
  sua: "Sửa bản án, quyết định sơ thẩm",
  huy: "Hủy bản án, quyết định sơ thẩm",
  chapNhan: "Yêu cầu kháng cáo được chấp nhận",
  rutTruoc: "Rút kháng cáo trước khi mở phiên tòa phúc thẩm",
  rutTai: "Rút kháng cáo tại phiên tòa phúc thẩm",
  thoaThuan: "Các đương sự thỏa thuận được tại phiên tòa phúc thẩm",
  rutDon: "Người khởi kiện rút đơn khởi kiện, được đương sự khác đồng ý",
};

/** Kết quả phúc thẩm áp dụng được cho từng loại. */
export function kqPTHopLe(loai: LoaiPT): KetQuaPT[] {
  if (loai === "hs") return ["giu", "sua", "huy", "chapNhan", "rutTruoc", "rutTai"];
  if (loai === "hc") return ["giu", "sua", "huy", "chapNhan", "rutTruoc", "rutTai", "rutDon"];
  return ["giu", "sua", "huy", "rutTruoc", "rutTai", "thoaThuan", "rutDon"];
}

export function mucPT(loai: LoaiPT): number {
  return loai === "hs" ? MUC.hsPT : loai === "kdtm" ? MUC.kdtmPT : loai === "hc" ? MUC.hcPT : MUC.dsPT;
}

/** Tỷ lệ (0, 50, 100 %) án phí phúc thẩm người kháng cáo phải chịu và căn cứ. */
export function phucTham(loai: LoaiPT, kq: KetQuaPT): { tyLe: 0 | 50 | 100; canCu: string; ghiChu?: string } {
  if (loai === "hs") {
    switch (kq) {
      case "giu":
        return { tyLe: 100, canCu: "điểm a, b khoản 2 Điều 23" };
      case "sua":
        return { tyLe: 0, canCu: "điểm d, h khoản 2 Điều 23", ghiChu: "Sửa theo hướng kháng cáo thì không phải chịu; sửa theo hướng khác (do kháng nghị) cần xem điểm h." };
      case "huy":
        return { tyLe: 0, canCu: "điểm f khoản 2 Điều 23" };
      case "chapNhan":
        return { tyLe: 0, canCu: "điểm h khoản 2 Điều 23" };
      default:
        return { tyLe: 0, canCu: "điểm g khoản 2 Điều 23", ghiChu: "Rút kháng cáo trước hoặc tại phiên tòa phúc thẩm đều không phải chịu án phí hình sự phúc thẩm." };
    }
  }
  const dieu = loai === "hc" ? "Điều 34" : "Điều 29";
  switch (kq) {
    case "giu":
      return { tyLe: 100, canCu: `khoản 1 ${dieu}` };
    case "sua":
      return { tyLe: 0, canCu: `khoản 2 ${dieu}`, ghiChu: "Tòa án cấp phúc thẩm xác định lại án phí sơ thẩm." };
    case "huy":
      return { tyLe: 0, canCu: `khoản 3 ${dieu}`, ghiChu: "Án phí được xác định lại khi xét xử sơ thẩm lại." };
    case "chapNhan":
      return { tyLe: 0, canCu: "khoản 7 Điều 34" };
    case "rutTruoc":
      return { tyLe: 50, canCu: `khoản 4 ${dieu}` };
    case "rutTai":
      return { tyLe: 100, canCu: `khoản 4 ${dieu}` };
    case "thoaThuan":
      return { tyLe: 100, canCu: "khoản 5 Điều 29", ghiChu: "Án phí sơ thẩm do các đương sự thỏa thuận; không thỏa thuận được thì Tòa án xác định lại." };
    case "rutDon":
      return { tyLe: 50, canCu: loai === "hc" ? "khoản 5 Điều 34" : "khoản 6 Điều 29", ghiChu: "Vẫn phải chịu án phí sơ thẩm theo quyết định của Tòa án cấp sơ thẩm." };
  }
}

/* ---------------- Lệ phí Tòa án ---------------- */

export type LePhi = { ma: string; ten: string; tien: number; donVi?: string };

export const LE_PHI: LePhi[] = [
  { ma: "B.I.1", ten: "Lệ phí sơ thẩm giải quyết yêu cầu về dân sự, hôn nhân và gia đình, kinh doanh, thương mại, lao động", tien: 300_000 },
  { ma: "B.I.2", ten: "Lệ phí phúc thẩm giải quyết yêu cầu về dân sự, hôn nhân và gia đình, kinh doanh, thương mại, lao động", tien: 300_000 },
  { ma: "B.II.1a", ten: "Công nhận và cho thi hành tại Việt Nam bản án, quyết định của Tòa án nước ngoài; phán quyết của Trọng tài nước ngoài", tien: 3_000_000 },
  { ma: "B.II.1b", ten: "Kháng cáo quyết định về công nhận và cho thi hành bản án, quyết định của Tòa án nước ngoài; phán quyết của Trọng tài nước ngoài", tien: 300_000 },
  { ma: "B.II.2a", ten: "Yêu cầu Tòa án chỉ định, thay đổi trọng tài viên", tien: 300_000 },
  { ma: "B.II.2b", ten: "Yêu cầu xem xét lại phán quyết của Hội đồng trọng tài về thỏa thuận trọng tài, thẩm quyền; đăng ký phán quyết trọng tài vụ việc", tien: 500_000 },
  { ma: "B.II.2c", ten: "Yêu cầu áp dụng, thay đổi, hủy bỏ biện pháp khẩn cấp tạm thời liên quan đến trọng tài; thu thập chứng cứ, triệu tập người làm chứng", tien: 800_000 },
  { ma: "B.II.2d", ten: "Kháng cáo quyết định của Tòa án liên quan đến trọng tài", tien: 500_000 },
  { ma: "B.II.3", ten: "Nộp đơn yêu cầu mở thủ tục phá sản", tien: 1_500_000 },
  { ma: "B.II.4", ten: "Xét tính hợp pháp của cuộc đình công", tien: 1_500_000 },
  { ma: "B.II.5", ten: "Bắt giữ tàu biển", tien: 8_000_000 },
  { ma: "B.II.6", ten: "Bắt giữ tàu bay", tien: 8_000_000 },
  { ma: "B.II.7", ten: "Thực hiện ủy thác tư pháp của Tòa án nước ngoài tại Việt Nam", tien: 1_000_000 },
  { ma: "B.II.8", ten: "Ủy thác tư pháp ra nước ngoài", tien: 200_000 },
  { ma: "B.II.9", ten: "Cấp bản sao giấy tờ, sao chụp tài liệu tại Tòa án", tien: 1_500, donVi: "trang A4" },
];

/* ---------------- Số tiền ---------------- */

export function fmtTien(n: number): string {
  return Math.round(n).toLocaleString("vi-VN").replace(/,/g, ".");
}

/** Chữ số → số; nhận "1.250.000", "1250000". Trả null nếu trống. */
export function parseTien(s: string): number | null {
  const d = s.replace(/\D/g, "");
  return d ? Number(d) : null;
}

/** Định dạng lại khi gõ: chỉ giữ chữ số, chèn dấu chấm ngăn nghìn. */
export function maskTien(s: string): string {
  const d = s.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 16);
  return d ? d.replace(/\B(?=(\d{3})+(?!\d))/g, ".") : "";
}

const CHU_SO = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];

/** Đọc nhóm 3 chữ số; `full`: phía trước còn chữ số nên đọc cả "không trăm", "linh". Giống app Cảnh sát chính tả. */
function docBa(n: number, full: boolean): string[] {
  const tram = Math.floor(n / 100);
  const chuc = Math.floor(n / 10) % 10;
  const dv = n % 10;
  const w: string[] = [];
  if (full || tram) w.push(CHU_SO[tram], "trăm");
  if (chuc === 0) {
    if (dv && (full || tram)) w.push("linh");
  } else if (chuc === 1) w.push("mười");
  else w.push(CHU_SO[chuc], "mươi");
  if (dv) {
    if (dv === 1 && chuc >= 2) w.push("mốt");
    else if (dv === 5 && chuc >= 1) w.push("lăm");
    else if (dv === 4 && chuc >= 2) w.push("tư");
    else w.push(CHU_SO[dv]);
  }
  return w;
}

function duoiTy(n: number, full: boolean): string[] {
  const w: string[] = [];
  const nhom: [number, string][] = [
    [Math.floor(n / 1e6), "triệu"],
    [Math.floor(n / 1000) % 1000, "nghìn"],
    [n % 1000, ""],
  ];
  for (const [g, unit] of nhom) {
    if (!g) continue;
    w.push(...docBa(g, full));
    if (unit) w.push(unit);
    full = true;
  }
  return w;
}

function doc(n: number, full: boolean): string[] {
  if (n >= 1e9) {
    const hi = Math.floor(n / 1e9);
    const lo = n % 1e9;
    return [...doc(hi, full), "tỷ", ...(lo ? duoiTy(lo, true) : [])];
  }
  return duoiTy(n, full);
}

/** 1250000 → "Một triệu hai trăm năm mươi nghìn đồng". */
export function docTien(n: number): string {
  n = Math.round(n);
  const s = n === 0 ? "không" : doc(n, false).join(" ");
  return s[0].toUpperCase() + s.slice(1) + " đồng";
}

/** "1.250.000 đồng (Một triệu hai trăm năm mươi nghìn đồng)" */
export function tienVaChu(n: number): string {
  return `${fmtTien(n)} đồng (${docTien(n)})`;
}
