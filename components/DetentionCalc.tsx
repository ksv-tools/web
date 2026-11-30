"use client";

import { useState } from "react";
import { CopyButton } from "./CopyButton";
import { TrackPanel, type TrackPrefill } from "./TrackPanel";
import {
  addDays,
  cauLenh,
  fmt,
  isWeekend,
  maskDate,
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

export function DetentionCalc() {
  // Cách 1
  const [a1, setA1] = useState("");
  const [aM, setAM] = useState("");
  const [aD, setAD] = useState("");
  const [aTg, setATg] = useState("0");
  // Cách 2
  const [b1, setB1] = useState("");
  const [b2, setB2] = useState("");
  const [bTg, setBTg] = useState("0");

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
      </div>

      <p className="tg-hint">
        Ô ngày gõ liền 8 chữ số, ví dụ <b>03072026</b> sẽ thành 03/07/2026. Nhấn Enter để tính.
      </p>

      {shown && <ResultPanel shown={shown} onTrack={toTrack} />}

      <TrackPanel prefill={prefill} />
    </div>
  );
}

function ResultPanel({ shown, onTrack }: { shown: Shown; onTrack: (p: Omit<TrackPrefill, "nonce">) => void }) {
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
