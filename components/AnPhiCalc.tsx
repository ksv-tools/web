"use client";

import { useState } from "react";
import { CopyButton } from "./CopyButton";
import {
  coGiaNgach,
  khongGiaNgach,
  kqPTHopLe,
  mucPT,
  phucTham,
  tamUngST,
  tienVaChu,
  fmtTien,
  maskTien,
  parseTien,
  KQ_PT_TEN,
  LE_PHI,
  LINH_TEN,
  LOAI_PT_TEN,
  MUC,
  type KetQuaPT,
  type Linh,
  type LoaiPT,
} from "@/lib/an-phi/calc";

/** Người phải chịu thuộc diện được miễn (Điều 12), được giảm 50% (Điều 13) hay không. */
type Dien = "khong" | "giam" | "mien";

type Dong = { k: string; v: React.ReactNode; strong?: boolean };
type Note = { text: React.ReactNode; kind?: "warn" | "err" };
type Shown = { title: string; rows: Dong[]; notes: Note[]; cau: string } | { error: string };

const TEN_AN_PHI: Record<Linh, string> = { ds: "án phí dân sự", kdtm: "án phí kinh doanh, thương mại", ld: "án phí lao động" };

function apDien(tien: number, dien: Dien) {
  return dien === "mien" ? 0 : dien === "giam" ? Math.round(tien / 2) : tien;
}

function dienNote(dien: Dien): Note | null {
  if (dien === "mien")
    return { text: "Người phải chịu thuộc trường hợp được miễn (Điều 12): Tòa án miễn khi có đơn đề nghị và tài liệu chứng minh (Điều 14). Nếu nhận nộp thay người khác thì phần nộp thay không được miễn." };
  if (dien === "giam")
    return { text: "Đã giảm 50% vì người phải chịu gặp sự kiện bất khả kháng, có xác nhận của UBND cấp xã (khoản 1 Điều 13). Vẫn chịu toàn bộ nếu thuộc khoản 2 Điều 13." };
  return null;
}

function MoneyInput({ id, value, onChange, placeholder }: { id: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <input
      id={id}
      className="tg-input ap-money"
      inputMode="numeric"
      autoComplete="off"
      placeholder={placeholder ?? "0"}
      value={value}
      onChange={(e) => onChange(maskTien(e.target.value))}
      onFocus={(e) => e.target.select()}
    />
  );
}

function DienSelect({ id, value, onChange }: { id: string; value: Dien; onChange: (v: Dien) => void }) {
  return (
    <select id={id} className="tg-input ap-select" value={value} onChange={(e) => onChange(e.target.value as Dien)}>
      <option value="khong">Không miễn, không giảm</option>
      <option value="giam">Được giảm 50% (Điều 13)</option>
      <option value="mien">Được miễn (Điều 12)</option>
    </select>
  );
}

export function AnPhiCalc({ children }: { children?: React.ReactNode }) {
  const [shown, setShown] = useState<Shown | null>(null);
  const show = (s: Shown) => {
    setShown(s);
    requestAnimationFrame(() => document.getElementById("ap-ket-qua")?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  };

  return (
    <div className="tg">
      <div className="tg-grid">
        <DanSuBox onShow={show} />
        <HinhSuBox onShow={show} />
        <PhucThamBox onShow={show} />
        <LePhiBox onShow={show} />
      </div>

      <p className="tg-hint">
        Ô số tiền gõ liền các chữ số, ví dụ <b>150000000</b> sẽ thành 150.000.000. Nhấn Enter để tính.
      </p>

      {shown && <ResultPanel shown={shown} />}

      {children}
    </div>
  );
}

function ResultPanel({ shown }: { shown: Shown }) {
  if ("error" in shown) {
    return (
      <div id="ap-ket-qua" className="alert alert-err tg-result" role="alert">
        {shown.error}
      </div>
    );
  }
  return (
    <div id="ap-ket-qua" className="panel panel-brand tg-result" aria-live="polite">
      <h2>Kết quả — {shown.title}</h2>
      <dl className="tg-kv">
        {shown.rows.map((r, i) => (
          <div key={i} style={{ display: "contents" }}>
            <dt>{r.k}</dt>
            <dd className={r.strong ? "tg-strong" : undefined}>{r.v}</dd>
          </div>
        ))}
      </dl>
      {shown.notes.map((n, i) => (
        <p key={i} className={`tg-note${n.kind ? ` is-${n.kind}` : ""}`}>
          {n.text}
        </p>
      ))}
      <div className="tg-sentence">
        <span className="tg-sentence-label">Câu ghi vào bản án, quyết định</span>
        <p data-no-tr>{shown.cau}</p>
        <div className="tg-actions">
          <CopyButton text={shown.cau} />
        </div>
      </div>
    </div>
  );
}

type BoxProps = { onShow: (s: Shown) => void };

/* ---------------- Án phí dân sự sơ thẩm ---------------- */

type TruongHop = "xu" | "hoaGiai" | "thuanTinh" | "rutGonThoaThuan";

function DanSuBox({ onShow }: BoxProps) {
  const [linh, setLinh] = useState<Linh>("ds");
  const [coGia, setCoGia] = useState(true);
  const [giaTri, setGiaTri] = useState("");
  const [chapNhan, setChapNhan] = useState("");
  const [th, setTh] = useState<TruongHop>("xu");
  const [rutGon, setRutGon] = useState(false);
  const [dien, setDien] = useState<Dien>("khong");

  const calc = (e: React.FormEvent) => {
    e.preventDefault();
    const v = parseTien(giaTri);
    const cn = parseTien(chapNhan);
    if (th === "thuanTinh" && linh !== "ds") return onShow({ error: "Thuận tình ly hôn chỉ áp dụng cho vụ án hôn nhân và gia đình." });
    if (coGia && th !== "thuanTinh" && !v) return onShow({ error: "Nhập giá trị tài sản có tranh chấp (số tiền yêu cầu)." });
    if (coGia && th === "xu" && cn !== null && v !== null && cn > v)
      return onShow({ error: "Số tiền Tòa án chấp nhận không thể lớn hơn giá trị yêu cầu." });

    const ten = TEN_AN_PHI[linh];
    const rows: Dong[] = [{ k: "Loại tranh chấp", v: `${LINH_TEN[linh]}, ${coGia ? "có giá ngạch" : "không có giá ngạch"}` }];
    const notes: Note[] = [];
    let cau = "";
    const full = coGia && v ? coGiaNgach(linh, v) : khongGiaNgach(linh);
    if (coGia && v) rows.push({ k: "Giá trị yêu cầu", v: `${fmtTien(v)} đồng` });

    if (th === "xu") {
      if (!coGia) {
        const t = apDien(full.tien, dien);
        rows.push({ k: "Án phí sơ thẩm", v: tienVaChu(t), strong: true });
        rows.push({ k: "Căn cứ", v: `${full.diem} phần II Danh mục án phí: ${full.congThuc}` });
        notes.push({ text: "Đương sự có yêu cầu không được Tòa án chấp nhận phải chịu (khoản 1 Điều 26)." });
        cau = `[Đương sự] phải chịu ${tienVaChu(t)} ${ten} sơ thẩm.`;
      } else {
        const accepted = cn === null ? v! : cn;
        const rejected = v! - accepted;
        const bi = accepted > 0 ? coGiaNgach(linh, accepted) : null;
        const ng = rejected > 0 ? coGiaNgach(linh, rejected) : null;
        const parts: string[] = [];
        if (bi) {
          const t = apDien(bi.tien, dien);
          rows.push({ k: `Bị đơn chịu (phần được chấp nhận ${fmtTien(accepted)} đồng)`, v: tienVaChu(t), strong: true });
          rows.push({ k: "Cách tính", v: `${bi.diem}: ${bi.congThuc}` });
          parts.push(`Bị đơn phải chịu ${tienVaChu(t)} ${ten} sơ thẩm.`);
        }
        if (ng) {
          const t = apDien(ng.tien, dien);
          rows.push({ k: `Nguyên đơn chịu (phần không được chấp nhận ${fmtTien(rejected)} đồng)`, v: tienVaChu(t), strong: true });
          rows.push({ k: "Cách tính", v: `${ng.diem}: ${ng.congThuc}` });
          parts.push(`Nguyên đơn phải chịu ${tienVaChu(t)} ${ten} sơ thẩm.`);
        }
        notes.push({
          text: bi && ng
            ? "Chấp nhận một phần: bị đơn chịu theo phần được chấp nhận, nguyên đơn chịu theo phần không được chấp nhận, mỗi phần tính riêng theo biểu (khoản 4 Điều 26)."
            : bi
              ? "Toàn bộ yêu cầu được chấp nhận: bị đơn chịu toàn bộ án phí (khoản 2 Điều 26)."
              : "Toàn bộ yêu cầu không được chấp nhận: nguyên đơn chịu toàn bộ án phí (khoản 3 Điều 26).",
        });
        cau = parts.join(" ");
      }
    } else if (th === "thuanTinh") {
      const each = apDien(Math.round(MUC.dsKhongGiaNgach / 2), dien);
      rows.push({ k: "Mỗi bên chịu", v: tienVaChu(each), strong: true });
      rows.push({ k: "Căn cứ", v: "50% mức 300.000 đồng (điểm a khoản 5 Điều 27)" });
      if (coGia && v) {
        notes.push({
          text: "Có tranh chấp chia tài sản chung: ngoài án phí ly hôn, mỗi bên còn chịu án phí có giá ngạch theo giá trị phần tài sản được chia (điểm b khoản 5 Điều 27). Nhập giá trị phần của từng người vào ô Giá trị yêu cầu, chọn \"Tòa án xét xử\" để tính.",
          kind: "warn",
        });
      }
      cau = `Mỗi đương sự phải chịu ${tienVaChu(each)} án phí dân sự sơ thẩm.`;
    } else {
      const base = full.tien;
      const half = apDien(Math.round(base / 2), dien);
      rows.push({ k: "Mức án phí đầy đủ", v: `${fmtTien(base)} đồng (${full.diem}: ${full.congThuc})` });
      rows.push({ k: "Các đương sự chịu (50%)", v: tienVaChu(half), strong: true });
      notes.push({
        text:
          th === "hoaGiai"
            ? "Thỏa thuận được khi Tòa án hòa giải trước khi mở phiên tòa: chịu 50% mức án phí, kể cả vụ án không có giá ngạch (khoản 7 Điều 26). Thỏa thuận tại phiên tòa sơ thẩm thì vẫn chịu như xét xử (khoản 8)."
            : "Thỏa thuận được tại phiên tòa xét xử theo thủ tục rút gọn: chịu 50% án phí giải quyết theo thủ tục rút gọn (khoản 8 Điều 26).",
      });
      notes.push({ text: "Ai chịu bao nhiêu trong số này do các đương sự thỏa thuận và Tòa án ghi nhận.", kind: "warn" });
      cau = `Các đương sự phải chịu ${tienVaChu(half)} ${ten} sơ thẩm.`;
    }

    const tu = tamUngST(linh, coGia && v ? v : null, rutGon);
    rows.push({ k: "Tạm ứng án phí sơ thẩm", v: `${fmtTien(apDien(tu.tien, dien))} đồng — ${tu.giaiThich} (khoản 2 Điều 7)` });
    const dn = dienNote(dien);
    if (dn) notes.push(dn);
    onShow({ title: `${ten} sơ thẩm`, rows, notes, cau });
  };

  return (
    <form className="panel tg-box" onSubmit={calc}>
      <h2>Án phí dân sự sơ thẩm</h2>
      <div className="tg-row">
        <label htmlFor="ap-linh">Loại tranh chấp</label>
        <select id="ap-linh" className="tg-input ap-select" value={linh} onChange={(e) => setLinh(e.target.value as Linh)}>
          {(Object.keys(LINH_TEN) as Linh[]).map((k) => (
            <option key={k} value={k}>
              {LINH_TEN[k]}
            </option>
          ))}
        </select>
      </div>
      <div className="tg-row">
        <span className="ap-label">Giá ngạch</span>
        <div className="tg-pair">
          <label className="ap-radio">
            <input type="radio" name="ap-gia" checked={coGia} onChange={() => setCoGia(true)} /> Có giá ngạch
          </label>
          <label className="ap-radio">
            <input type="radio" name="ap-gia" checked={!coGia} onChange={() => setCoGia(false)} /> Không
          </label>
        </div>
      </div>
      {coGia && (
        <>
          <div className="tg-row">
            <label htmlFor="ap-gt">Giá trị yêu cầu</label>
            <div className="tg-pair">
              <MoneyInput id="ap-gt" value={giaTri} onChange={setGiaTri} /> <span>đồng</span>
            </div>
          </div>
          {th === "xu" && (
            <div className="tg-row">
              <label htmlFor="ap-cn">Tòa án chấp nhận</label>
              <div className="tg-pair">
                <MoneyInput id="ap-cn" value={chapNhan} onChange={setChapNhan} placeholder="toàn bộ" /> <span>đồng</span>
              </div>
            </div>
          )}
        </>
      )}
      <div className="tg-row">
        <label htmlFor="ap-th">Trường hợp</label>
        <select id="ap-th" className="tg-input ap-select" value={th} onChange={(e) => setTh(e.target.value as TruongHop)}>
          <option value="xu">Tòa án xét xử</option>
          <option value="hoaGiai">Hòa giải thành trước khi mở phiên tòa (50%)</option>
          <option value="rutGonThoaThuan">Thỏa thuận tại phiên tòa rút gọn (50%)</option>
          <option value="thuanTinh">Thuận tình ly hôn (mỗi bên 50%)</option>
        </select>
      </div>
      <div className="tg-row">
        <label htmlFor="ap-dien">Người phải chịu</label>
        <DienSelect id="ap-dien" value={dien} onChange={setDien} />
      </div>
      <label className="ap-check">
        <input type="checkbox" checked={rutGon} onChange={(e) => setRutGon(e.target.checked)} /> Giải quyết theo thủ tục rút gọn (tạm ứng 50%)
      </label>
      <button type="submit" className="btn btn-primary">
        Tính án phí sơ thẩm
      </button>
    </form>
  );
}

/* ---------------- Vụ án hình sự ---------------- */

function HinhSuBox({ onShow }: BoxProps) {
  const [ketAn, setKetAn] = useState(true);
  const [boiThuong, setBoiThuong] = useState("");
  const [daNop, setDaNop] = useState("");
  const [thoaThuan, setThoaThuan] = useState(false);
  const [dien, setDien] = useState<Dien>("khong");

  const calc = (e: React.FormEvent) => {
    e.preventDefault();
    const bt = parseTien(boiThuong) ?? 0;
    const dn = parseTien(daNop) ?? 0;
    if (dn > bt && bt > 0) return onShow({ error: "Số tiền đã tự nguyện nộp lớn hơn số tiền phải bồi thường." });

    const rows: Dong[] = [];
    const notes: Note[] = [];
    const hs = apDien(ketAn ? MUC.hsST : 0, dien);
    rows.push({ k: "Án phí hình sự sơ thẩm", v: ketAn ? tienVaChu(hs) : "Không (bị cáo không bị kết án)", strong: ketAn });

    let ds = 0;
    if (bt > 0) {
      if (thoaThuan) {
        rows.push({ k: "Án phí dân sự sơ thẩm", v: "Không phải chịu" });
        notes.push({ text: "Thỏa thuận được việc bồi thường trước khi mở phiên tòa và đề nghị Tòa án ghi nhận thì không phải chịu án phí dân sự sơ thẩm; thỏa thuận tại phiên tòa thì vẫn chịu (điểm f khoản 1 Điều 23)." });
      } else {
        const con = bt - dn;
        rows.push({ k: "Số tiền phải bồi thường", v: `${fmtTien(bt)} đồng` });
        if (dn > 0) rows.push({ k: "Trừ số đã tự nguyện nộp", v: `${fmtTien(dn)} đồng → tính án phí trên ${fmtTien(con)} đồng` });
        if (con > 0) {
          const r = coGiaNgach("ds", con);
          ds = apDien(r.tien, dien);
          rows.push({ k: "Án phí dân sự sơ thẩm", v: tienVaChu(ds), strong: true });
          rows.push({ k: "Cách tính", v: `${r.diem}: ${r.congThuc}` });
        } else {
          rows.push({ k: "Án phí dân sự sơ thẩm", v: "Không phải chịu (đã nộp đủ trước khi mở phiên tòa)" });
        }
        if (dn > 0) notes.push({ text: "Bị cáo tự nguyện nộp tiền bồi thường trước khi mở phiên tòa thì không phải chịu án phí dân sự sơ thẩm đối với số tiền đã nộp (điểm g khoản 1 Điều 23)." });
      }
    }
    if (ketAn && ds) rows.push({ k: "Tổng cộng", v: tienVaChu(hs + ds), strong: true });
    notes.push({ text: "Nhiều bị cáo: tính riêng cho từng bị cáo theo phần bồi thường của người đó. Bị cáo không phải nộp tạm ứng án phí (khoản 1 Điều 22)." });
    const d = dienNote(dien);
    if (d) notes.push(d);

    const parts: string[] = [];
    if (ketAn) parts.push(`${tienVaChu(hs)} án phí hình sự sơ thẩm`);
    if (ds) parts.push(`${tienVaChu(ds)} án phí dân sự sơ thẩm`);
    const cau = parts.length ? `Bị cáo [họ tên] phải chịu ${parts.join(" và ")}.` : "Bị cáo [họ tên] không phải chịu án phí.";
    onShow({ title: "Án phí trong vụ án hình sự", rows, notes, cau });
  };

  return (
    <form className="panel tg-box" onSubmit={calc}>
      <h2>Án phí trong vụ án hình sự</h2>
      <label className="ap-check">
        <input type="checkbox" checked={ketAn} onChange={(e) => setKetAn(e.target.checked)} /> Bị cáo bị kết án (chịu 200.000 đồng án phí hình sự sơ thẩm)
      </label>
      <div className="tg-row">
        <label htmlFor="ap-bt">Phải bồi thường</label>
        <div className="tg-pair">
          <MoneyInput id="ap-bt" value={boiThuong} onChange={setBoiThuong} /> <span>đồng</span>
        </div>
      </div>
      <div className="tg-row">
        <label htmlFor="ap-dn">Đã tự nguyện nộp trước phiên tòa</label>
        <div className="tg-pair">
          <MoneyInput id="ap-dn" value={daNop} onChange={setDaNop} /> <span>đồng</span>
        </div>
      </div>
      <label className="ap-check">
        <input type="checkbox" checked={thoaThuan} onChange={(e) => setThoaThuan(e.target.checked)} /> Thỏa thuận được việc bồi thường trước khi mở phiên tòa
      </label>
      <div className="tg-row">
        <label htmlFor="ap-dien-hs">Bị cáo</label>
        <DienSelect id="ap-dien-hs" value={dien} onChange={setDien} />
      </div>
      <button type="submit" className="btn btn-primary">
        Tính án phí hình sự
      </button>
    </form>
  );
}

/* ---------------- Phúc thẩm ---------------- */

function PhucThamBox({ onShow }: BoxProps) {
  const [loai, setLoai] = useState<LoaiPT>("hs");
  const [kq, setKq] = useState<KetQuaPT>("giu");
  const [dien, setDien] = useState<Dien>("khong");
  const hopLe = kqPTHopLe(loai);
  const kqDung = hopLe.includes(kq) ? kq : hopLe[0];

  const calc = (e: React.FormEvent) => {
    e.preventDefault();
    const muc = mucPT(loai);
    const r = phucTham(loai, kqDung);
    const tien = apDien(Math.round((muc * r.tyLe) / 100), dien);
    const ten = loai === "hs" ? "án phí hình sự phúc thẩm" : loai === "hc" ? "án phí hành chính phúc thẩm" : loai === "kdtm" ? "án phí kinh doanh, thương mại phúc thẩm" : "án phí dân sự phúc thẩm";
    const rows: Dong[] = [
      { k: "Loại kháng cáo", v: LOAI_PT_TEN[loai] },
      { k: "Kết quả phúc thẩm", v: KQ_PT_TEN[kqDung] },
      { k: "Mức án phí phúc thẩm", v: `${fmtTien(muc)} đồng` },
      { k: "Người kháng cáo chịu", v: tien ? `${tienVaChu(tien)} (${r.tyLe}%)` : "Không phải chịu", strong: true },
      { k: "Căn cứ", v: r.canCu },
      { k: "Tạm ứng án phí phúc thẩm", v: loai === "hs" ? "Bị cáo không phải nộp (khoản 1 Điều 22)" : `${fmtTien(apDien(muc, dien))} đồng, bằng mức án phí phúc thẩm (Điều 7)` },
    ];
    const notes: Note[] = [];
    if (r.ghiChu) notes.push({ text: r.ghiChu });
    const d = dienNote(dien);
    if (d) notes.push(d);
    const cau = tien ? `[Người kháng cáo] phải chịu ${tienVaChu(tien)} ${ten}.` : `[Người kháng cáo] không phải chịu ${ten}.`;
    onShow({ title: ten, rows, notes, cau });
  };

  return (
    <form className="panel tg-box" onSubmit={calc}>
      <h2>Án phí phúc thẩm</h2>
      <div className="tg-row">
        <label htmlFor="ap-loai">Kháng cáo về</label>
        <select id="ap-loai" className="tg-input ap-select" value={loai} onChange={(e) => setLoai(e.target.value as LoaiPT)}>
          <option value="hs">Phần hình sự</option>
          <option value="ds">Dân sự, HNGĐ, lao động (kể cả phần dân sự trong vụ án hình sự)</option>
          <option value="kdtm">Kinh doanh, thương mại</option>
          <option value="hc">Hành chính</option>
        </select>
      </div>
      <div className="tg-row">
        <label htmlFor="ap-kq">Kết quả</label>
        <select id="ap-kq" className="tg-input ap-select" value={kqDung} onChange={(e) => setKq(e.target.value as KetQuaPT)}>
          {hopLe.map((k) => (
            <option key={k} value={k}>
              {KQ_PT_TEN[k]}
            </option>
          ))}
        </select>
      </div>
      <div className="tg-row">
        <label htmlFor="ap-dien-pt">Người kháng cáo</label>
        <DienSelect id="ap-dien-pt" value={dien} onChange={setDien} />
      </div>
      <button type="submit" className="btn btn-primary">
        Tính án phí phúc thẩm
      </button>
    </form>
  );
}

/* ---------------- Hành chính sơ thẩm, lệ phí ---------------- */

const HC_ST = "hc";
const HC_DT = "hc-dt";

function LePhiBox({ onShow }: BoxProps) {
  const [ma, setMa] = useState(HC_ST);
  const [soTrang, setSoTrang] = useState("1");
  const [dien, setDien] = useState<Dien>("khong");
  const lp = LE_PHI.find((x) => x.ma === ma);

  const calc = (e: React.FormEvent) => {
    e.preventDefault();
    const rows: Dong[] = [];
    const notes: Note[] = [];
    let tien: number;
    let ten: string;
    let cau: string;
    if (ma === HC_ST || ma === HC_DT) {
      ten = "án phí hành chính sơ thẩm";
      tien = apDien(ma === HC_DT ? MUC.hcST / 2 : MUC.hcST, dien);
      rows.push({ k: "Mức án phí", v: "300.000 đồng (mục III.1 Danh mục án phí)" });
      rows.push({ k: "Phải chịu", v: tienVaChu(tien), strong: true });
      rows.push({ k: "Tạm ứng án phí", v: `${fmtTien(apDien(MUC.hcST, dien))} đồng, bằng mức án phí (khoản 3 Điều 7)` });
      notes.push({
        text:
          ma === HC_DT
            ? "Đối thoại thành trước khi mở phiên tòa: chỉ chịu 50% mức án phí hành chính sơ thẩm (khoản 4 Điều 32)."
            : "Đương sự có yêu cầu không được chấp nhận phải chịu; người bị kiện chịu khi Tòa án chấp nhận một phần hoặc toàn bộ yêu cầu khởi kiện (khoản 1, 2 Điều 32).",
      });
      cau = `[Đương sự] phải chịu ${tienVaChu(tien)} án phí hành chính sơ thẩm.`;
    } else {
      const item = lp!;
      const n = item.donVi ? Math.max(1, parseInt(soTrang, 10) || 0) : 1;
      ten = "lệ phí Tòa án";
      tien = apDien(item.tien * n, dien);
      rows.push({ k: "Loại lệ phí", v: item.ten });
      rows.push({ k: "Mức thu", v: `${fmtTien(item.tien)} đồng${item.donVi ? `/${item.donVi}` : ""} (mục ${item.ma.replace(/^B\./, "")} Danh mục lệ phí)` });
      if (item.donVi) rows.push({ k: "Số lượng", v: `${n} ${item.donVi}` });
      rows.push({ k: "Phải nộp", v: tienVaChu(tien), strong: true });
      if (dien === "mien" && ma !== "B.I.1" && ma !== "B.I.2")
        notes.push({ text: "Chỉ lệ phí giải quyết việc dân sự (khoản 1 Điều 4) được miễn theo khoản 2 Điều 12; lệ phí này không thuộc diện miễn.", kind: "warn" });
      cau = `[Người yêu cầu] phải chịu ${tienVaChu(tien)} lệ phí ${item.ten.charAt(0).toLowerCase()}${item.ten.slice(1)}.`;
    }
    const d = dienNote(dien);
    if (d) notes.push(d);
    onShow({ title: ten, rows, notes, cau });
  };

  return (
    <form className="panel tg-box" onSubmit={calc}>
      <h2>Án phí hành chính, lệ phí Tòa án</h2>
      <div className="tg-row">
        <label htmlFor="ap-lp">Loại</label>
        <select id="ap-lp" className="tg-input ap-select" value={ma} onChange={(e) => setMa(e.target.value)}>
          <optgroup label="Án phí hành chính sơ thẩm">
            <option value={HC_ST}>Án phí hành chính sơ thẩm</option>
            <option value={HC_DT}>Đối thoại thành trước khi mở phiên tòa (50%)</option>
          </optgroup>
          <optgroup label="Lệ phí Tòa án">
            {LE_PHI.map((x) => (
              <option key={x.ma} value={x.ma}>
                {x.ten}
              </option>
            ))}
          </optgroup>
        </select>
      </div>
      {lp?.donVi && (
        <div className="tg-row">
          <label htmlFor="ap-trang">Số trang</label>
          <div className="tg-pair">
            <input
              id="ap-trang"
              className="tg-input tg-num"
              inputMode="numeric"
              value={soTrang}
              onChange={(e) => setSoTrang(e.target.value.replace(/\D/g, ""))}
              onFocus={(e) => e.target.select()}
            />{" "}
            <span>trang A4</span>
          </div>
        </div>
      )}
      <div className="tg-row">
        <label htmlFor="ap-dien-lp">Người phải nộp</label>
        <DienSelect id="ap-dien-lp" value={dien} onChange={setDien} />
      </div>
      <button type="submit" className="btn btn-primary">
        Tính
      </button>
    </form>
  );
}
