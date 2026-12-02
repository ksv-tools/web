"use client";

import { Fragment, useState } from "react";
import { CopyButton } from "./CopyButton";
import { TrackPanel, type TrackPrefill } from "./TrackPanel";
import {
  addDays,
  ageGroup,
  ageOn,
  birthdayOf,
  cauLenh,
  fmt,
  fmtAge,
  isWeekend,
  maskDate,
  parseDate,
  thoiHan,
  tinhNgayKetThuc,
  tinhSoNgay,
  todayUTC,
  weekday,
  DAY,
  type Result,
} from "@/lib/thoi-han-tam-giam/calc";

const digits = (v: string) => v.replace(/\D/g, "");
const num = (v: string) => parseInt(v, 10) || 0;

function DateInput({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  return (
    <input
      id={id}
      className="tg-input"
      inputMode="numeric"
      autoComplete="off"
      maxLength={10}
      placeholder="dd/mm/yyyy"
      value={value}
      onChange={(e) => onChange(maskDate(e.target.value))}
      onFocus={(e) => e.target.select()}
    />
  );
}

function NumInput({ id, value, onChange, placeholder }: { id: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <input
      id={id}
      className="tg-input tg-num"
      inputMode="numeric"
      autoComplete="off"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(digits(e.target.value))}
      onFocus={(e) => e.target.select()}
    />
  );
}

type Shown = { mode: "end" | "days"; r: Result };

/** `children`: phần giải thích, đặt giữa khu tính và mục Theo dõi bị can (mục này luôn ở cuối trang). */
export function DetentionCalc({ children }: { children?: React.ReactNode }) {
  // Cách 1
  const [a1, setA1] = useState("");
  const [aM, setAM] = useState("");
  const [aD, setAD] = useState("");
  const [aTg, setATg] = useState("0");
  // Cách 2
  const [b1, setB1] = useState("");
  const [b2, setB2] = useState("");
  const [bTg, setBTg] = useState("0");

  // Tuổi bị can
  const [birth, setBirth] = useState("");
  const [offence, setOffence] = useState("");
  const [asOf, setAsOf] = useState("");

  const [shown, setShown] = useState<Shown | null>(null);
  const [prefill, setPrefill] = useState<TrackPrefill | null>(null);

  const toTrack = (p: Omit<TrackPrefill, "nonce">) => {
    setPrefill({ ...p, nonce: Date.now() });
    document.getElementById("theo-doi")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const calcEnd = (e?: React.FormEvent) => {
    e?.preventDefault();
    setShown({ mode: "end", r: tinhNgayKetThuc(a1, num(aM), num(aD), num(aTg)) });
  };
  const calcDays = (e?: React.FormEvent) => {
    e?.preventDefault();
    setShown({ mode: "days", r: tinhSoNgay(b1, b2, num(bTg)) });
  };

  /** Lưu ý khi bị can dưới 18 tuổi, hiện trong phần Kết quả. `start` = ngày bắt đầu tạm giam. */
  const minorNote = (start: number): string | null => {
    const b = parseDate(birth);
    if (b === null) return null;
    const o = parseDate(offence);
    const atOff = o !== null ? ageOn(b, o) : null;
    const atStart = ageOn(b, start);
    if (atOff && atOff.years < 14) {
      return `Bị can chưa đủ 14 tuổi lúc phạm tội (${fmtAge(atOff)}): chưa đủ tuổi chịu trách nhiệm hình sự (Điều 12 Bộ luật Hình sự).`;
    }
    if (atStart && atStart.years < 14 && !atOff) {
      return `Bị can chưa đủ 14 tuổi tại ngày bắt đầu tạm giam (${fmtAge(atStart)}): chưa đủ tuổi chịu trách nhiệm hình sự (Điều 12 Bộ luật Hình sự).`;
    }
    if (atStart && atStart.years < 18) {
      return `Bị can dưới 18 tuổi tại ngày bắt đầu tạm giam (${fmtAge(atStart)}): thời hạn tạm giam không quá một phần hai thời hạn tương ứng trong Bộ luật Tố tụng hình sự (khoản 5 Điều 138 Luật Tư pháp người chưa thành niên). Kiểm tra lại thời hạn ghi trong lệnh.`;
    }
    if (atOff && atOff.years < 18) {
      return `Bị can phạm tội khi chưa đủ 18 tuổi (${fmtAge(atOff)}) và đã đủ 18 tuổi tại ngày bắt đầu tạm giam: đối chiếu Luật Tư pháp người chưa thành niên khi xác định thời hạn tạm giam.`;
    }
    return null;
  };

  return (
    <div className="tg">
      <div className="tg-grid">
        <form className="panel tg-box" onSubmit={calcEnd}>
          <h2>Tính ngày kết thúc tạm giam</h2>
          <div className="tg-row">
            <label htmlFor="tg-a1">Ngày bắt đầu</label>
            <DateInput id="tg-a1" value={a1} onChange={setA1} />
          </div>
          <div className="tg-row">
            <label htmlFor="tg-am">Thời hạn tạm giam</label>
            <div className="tg-pair">
              <NumInput id="tg-am" value={aM} onChange={setAM} placeholder="0" /> <span>tháng</span>
              <NumInput id="tg-ad" value={aD} onChange={setAD} placeholder="0" /> <span>ngày</span>
            </div>
          </div>
          <div className="tg-row">
            <label htmlFor="tg-atg">Trừ ngày tạm giữ</label>
            <div className="tg-pair">
              <NumInput id="tg-atg" value={aTg} onChange={setATg} /> <span>ngày</span>
            </div>
          </div>
          <button type="submit" className="btn btn-primary">
            Tính ngày kết thúc
          </button>
        </form>

        <form className="panel tg-box" onSubmit={calcDays}>
          <h2>Tính số ngày tạm giam</h2>
          <div className="tg-row">
            <label htmlFor="tg-b1">Ngày bắt đầu</label>
            <DateInput id="tg-b1" value={b1} onChange={setB1} />
          </div>
          <div className="tg-row">
            <label htmlFor="tg-b2">Ngày kết thúc</label>
            <DateInput id="tg-b2" value={b2} onChange={setB2} />
          </div>
          <div className="tg-row">
            <label htmlFor="tg-btg">Trừ ngày tạm giữ</label>
            <div className="tg-pair">
              <NumInput id="tg-btg" value={bTg} onChange={setBTg} /> <span>ngày</span>
            </div>
          </div>
          <button type="submit" className="btn btn-primary">
            Tính số ngày
          </button>
        </form>

        <AgeBox birth={birth} setBirth={setBirth} offence={offence} setOffence={setOffence} asOf={asOf} setAsOf={setAsOf} />
      </div>

      <p className="tg-hint">
        Ô ngày gõ liền 8 chữ số, ví dụ <b>03072026</b> sẽ thành 03/07/2026. Nhấn Enter để tính.
      </p>

      {shown && <ResultPanel shown={shown} onTrack={toTrack} minorNote={minorNote} />}

      {children}

      <TrackPanel prefill={prefill} />
    </div>
  );
}

function ResultPanel({
  shown,
  onTrack,
  minorNote,
}: {
  shown: Shown;
  onTrack: (p: Omit<TrackPrefill, "nonce">) => void;
  minorNote: (start: number) => string | null;
}) {
  const { r, mode } = shown;
  if (!r.ok) {
    return (
      <div className="alert alert-err tg-result" role="alert">
        {r.error}
      </div>
    );
  }
  const { start, end, days, total, custody } = r;
  const today = todayUTC();
  const left = Math.round((end - today) / DAY);
  const request = addDays(end, -10);
  const sentence = cauLenh(start, end, days);
  const minor = minorNote(start);

  return (
    <div className="panel panel-brand tg-result" aria-live="polite">
      <h2>Kết quả</h2>
      <dl className="tg-kv">
        <dt>Ngày bắt đầu</dt>
        <dd>
          {fmt(start)} ({weekday(start)})
        </dd>
        {mode === "end" && total !== undefined && (
          <>
            <dt>Thời hạn</dt>
            <dd>
              {custody > 0 ? (
                <>
                  {thoiHan(total)} ({total} ngày) − {custody} ngày tạm giữ = <b>{thoiHan(days)} ({days} ngày)</b>
                </>
              ) : (
                <b>
                  {thoiHan(days)} ({days} ngày)
                </b>
              )}
            </dd>
          </>
        )}
        <dt>Ngày kết thúc</dt>
        <dd className={mode === "end" ? "tg-strong" : undefined}>
          {fmt(end)} ({weekday(end)})
        </dd>
        {mode === "days" && (
          <>
            <dt>Số ngày tạm giam</dt>
            <dd className="tg-strong">
              {thoiHan(days)} ({days} ngày)
            </dd>
            {custody > 0 && (
              <>
                <dt>Cộng {custody} ngày tạm giữ</dt>
                <dd>
                  {thoiHan(days + custody)} ({days + custody} ngày)
                </dd>
              </>
            )}
          </>
        )}
        <dt>Hạn chót đề nghị gia hạn</dt>
        <dd>
          {fmt(request)} ({weekday(request)}) — trước 10 ngày
        </dd>
      </dl>

      {today < start ? (
        <p className="tg-note">Chưa bắt đầu tạm giam (còn {Math.round((start - today) / DAY)} ngày).</p>
      ) : left < 0 ? (
        <p className="tg-note is-err">Đã hết hạn tạm giam {-left} ngày.</p>
      ) : left <= 10 ? (
        <p className="tg-note is-warn">Còn {left} ngày là hết hạn tạm giam.</p>
      ) : (
        <p className="tg-note">
          Hôm nay {fmt(today)}: còn {left} ngày đến khi hết hạn.
        </p>
      )}
      {minor && (
        <p className="tg-note is-err" role="alert">
          {minor}
        </p>
      )}
      {isWeekend(end) && (
        <p className="tg-note is-warn">
          Ngày hết hạn rơi vào {weekday(end)}: thời hạn tạm giam không lùi sang ngày làm việc tiếp theo.
        </p>
      )}

      <div className="tg-sentence">
        <span className="tg-sentence-label">Câu ghi vào lệnh</span>
        <p>{sentence}</p>
        <div className="tg-actions">
          <CopyButton text={sentence} />
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => onTrack({ from: start, to: end, note: custody > 0 ? `Đã trừ ${custody} ngày tạm giữ` : "" })}
          >
            Thêm vào theo dõi
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Tuổi bị can ---------------- */

function AgeBox({
  birth,
  setBirth,
  offence,
  setOffence,
  asOf,
  setAsOf,
}: {
  birth: string;
  setBirth: (v: string) => void;
  offence: string;
  setOffence: (v: string) => void;
  asOf: string;
  setAsOf: (v: string) => void;
}) {
  const b = parseDate(birth);
  const o = parseDate(offence);
  const n = parseDate(asOf);
  const ref = n ?? todayUTC();

  const nowAge = b !== null ? ageOn(b, ref) : null;
  const offAge = b !== null && o !== null ? ageOn(b, o) : null;
  // Nhóm tuổi xét theo lúc phạm tội nếu có nhập; không thì theo ngày tính tuổi.
  const basis = offAge ?? nowAge;
  const group = basis ? ageGroup(basis.years) : null;
  const minorNow = !!nowAge && nowAge.years < 18; // còn là người chưa thành niên tại ngày tính tuổi

  let err = "";
  if (birth && b === null) err = "Ngày sinh chưa hợp lệ (gõ ngày/tháng/năm, ví dụ 04091976).";
  else if (b !== null && offence && o === null) err = "Ngày phạm tội chưa hợp lệ.";
  else if (b !== null && asOf && n === null) err = "Ngày tính tuổi chưa hợp lệ.";
  else if (b !== null && o !== null && o < b) err = "Ngày phạm tội không thể trước ngày sinh.";
  else if (b !== null && n !== null && n < b) err = "Ngày tính tuổi không thể trước ngày sinh.";

  const stone = (years: number) => {
    if (b === null) return null;
    const d = birthdayOf(b, years);
    const left = Math.round((d - ref) / DAY);
    return { d, left };
  };

  return (
    <section className="panel tg-box tg-age" aria-labelledby="tg-age-h">
      <h2 id="tg-age-h">Tuổi bị can</h2>
      <div className="tg-age-fields">
        <div className="tg-field">
          <label htmlFor="tg-birth">Ngày sinh</label>
          <DateInput id="tg-birth" value={birth} onChange={setBirth} />
        </div>
        <div className="tg-field">
          <label htmlFor="tg-off">Ngày phạm tội (nếu biết)</label>
          <DateInput id="tg-off" value={offence} onChange={setOffence} />
        </div>
        <div className="tg-field">
          <label htmlFor="tg-asof">Tính tuổi đến ngày (để trống = hôm nay)</label>
          <DateInput id="tg-asof" value={asOf} onChange={setAsOf} />
        </div>
      </div>

      {err && (
        <p className="alert alert-err" role="alert">
          {err}
        </p>
      )}

      {!err && b !== null && nowAge && group && (
        <div className="tg-age-out" aria-live="polite">
          <dl className="tg-kv">
            <dt>Tuổi đến ngày {fmt(ref)}</dt>
            <dd>
              <b>{fmtAge(nowAge)}</b>
            </dd>
            {offAge && (
              <>
                <dt>Tuổi lúc phạm tội ({fmt(o!)})</dt>
                <dd>
                  <b>{fmtAge(offAge)}</b>
                </dd>
              </>
            )}
            {[14, 16, 18].map((y) => {
              const s = stone(y)!;
              return (
                <Fragment key={y}>
                  <dt>Đủ {y} tuổi vào ngày</dt>
                  <dd>
                    {fmt(s.d)} ({weekday(s.d)}){" "}
                    <span className="tg-sub">{s.left > 0 ? `· còn ${s.left} ngày` : s.left === 0 ? "· đúng hôm tính" : `· đã qua ${-s.left} ngày`}</span>
                  </dd>
                </Fragment>
              );
            })}
          </dl>

          {group === "under14" && (
            <div className="alert alert-err" role="alert">
              <b>Chưa đủ 14 tuổi{offAge ? " lúc phạm tội" : ""}.</b> Chưa đủ tuổi chịu trách nhiệm hình sự (Điều 12 Bộ luật Hình sự).
            </div>
          )}

          {(group === "14to16" || group === "16to18") && minorNow && (
            <div className="alert alert-warn" role="alert">
              <b>
                BỊ CAN DƯỚI 18 TUỔI{offAge ? " LÚC PHẠM TỘI" : ""}: người chưa thành niên, từ đủ {group === "14to16" ? "14 đến dưới 16" : "16 đến dưới 18"} tuổi.
              </b>
              <ul>
                {group === "14to16" ? (
                  <>
                    <li>
                      Chỉ chịu trách nhiệm hình sự về tội rất nghiêm trọng, đặc biệt nghiêm trọng thuộc các điều liệt kê ở khoản 2 Điều 12
                      Bộ luật Hình sự.
                    </li>
                    <li>
                      Tạm giam chỉ khi tội <b>đặc biệt nghiêm trọng</b> (khoản 1) hoặc <b>rất nghiêm trọng</b> (khoản 2 Điều 138) và có một
                      trong các căn cứ nêu ở khoản đó.
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      Tạm giam khi tội <b>nghiêm trọng do cố ý, rất nghiêm trọng, đặc biệt nghiêm trọng</b> và có một trong các căn cứ ở
                      khoản 3 Điều 138; tội nghiêm trọng do vô ý, ít nghiêm trọng chỉ khi tiếp tục phạm tội hoặc bỏ trốn và bị bắt theo
                      quyết định truy nã (khoản 4).
                    </li>
                  </>
                )}
                <li>
                  <b>Thời hạn tạm giam không quá một phần hai</b> thời hạn tạm giam tương ứng trong Bộ luật Tố tụng hình sự (khoản 5 Điều
                  138; sau khi tuyên án xem khoản 8 Điều 151).
                </li>
                <li>Chỉ tạm giữ, tạm giam khi biện pháp ngăn chặn khác không hiệu quả; thường xuyên rà soát để hủy bỏ, thay thế (Điều 15).</li>
                <li>Áp dụng Luật Tư pháp người chưa thành niên số 59/2024/QH15 (hiệu lực từ 01/01/2026).</li>
              </ul>
            </div>
          )}

          {group === "adult" && (
            <div className="alert alert-ok">
              <b>Đã đủ 18 tuổi{offAge ? " lúc phạm tội" : ""}.</b> Áp dụng quy định chung như người thành niên.
            </div>
          )}

          {offAge && !minorNow && offAge.years >= 14 && offAge.years < 18 && (
            <div className="alert alert-warn" role="alert">
              <b>Phạm tội khi chưa đủ 18 tuổi ({fmtAge(offAge)}), đến ngày {fmt(ref)} đã đủ 18 tuổi.</b>
              <ul>
                <li>
                  Vẫn là người chưa thành niên phạm tội (khoản 1 Điều 3 Luật Tư pháp người chưa thành niên); tại thời điểm xem xét đã đủ 18
                  tuổi thì không áp dụng biện pháp xử lý chuyển hướng (khoản 5 Điều 35).
                </li>
                <li>
                  Các quy định tạm giam ở Điều 138 (kể cả thời hạn không quá một phần hai) viết cho bị can, bị cáo là người chưa thành niên:
                  cần đối chiếu Luật khi bị can đã đủ 18 tuổi.
                </li>
              </ul>
            </div>
          )}
        </div>
      )}

      <p className="tg-hint">
        Tuổi tính theo ngày, tháng, năm sinh dương lịch: đủ tuổi vào đúng ngày sinh nhật (sinh 29/02 thì tính 01/03 ở năm không nhuận). Căn cứ giấy
        tờ, dữ liệu dân cư (khoản 1 Điều 25 Luật Tư pháp người chưa thành niên). Không rõ ngày, tháng sinh: lấy ngày cuối của tháng, quý, nửa năm
        hoặc năm xác định được (khoản 2 Điều 25); không rõ năm sinh thì giám định.
      </p>
    </section>
  );
}
