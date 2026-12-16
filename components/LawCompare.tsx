"use client";

import Link from "next/link";
import { memo, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { withBase } from "@/lib/config";
import {
  FLAG,
  KIND,
  LAW_IDS,
  diff,
  hits,
  laGhiChu,
  matchQuery,
  ngoaiBang,
  parseQuery,
  rank,
  type Ben,
  type Data,
  type Item,
  type Kind,
  type Law,
  type LawId,
  type Ngoai,
  type Query,
  type Seg,
} from "@/lib/tra-cuu/so-sanh";

const PAGE = 20;
const LOC_NHAN = ["ap-dung-ngay", "dinh-luong", "tu-hinh", "khong-hoi-to"];
const THI_HANH: Record<LawId, { id: string; label: string }[]> = {
  blhs: [
    { id: "nq-54-2026-qh16", label: "Nghị quyết 54" },
    { id: "cv-732-2026-tandtc", label: "Công văn 732" },
  ],
  bltths: [{ id: "nq-60-2026-qh16", label: "Nghị quyết 60" }],
};

/** Liên kết toàn văn: mở PDF đúng trang có điều đó; không biết trang thì mở trang xem văn bản. */
function toanVan(L: Law, ben: Ben, so: string): string {
  const trang = L.dieu[ben][so]?.[1];
  return trang ? withBase(`/van-ban-goc/${L.docs[ben]}.pdf#page=${trang}`) : withBase(`/van-ban/xem?id=${L.docs[ben]}`);
}

function ToanVan({ L, ben, so }: { L: Law; ben: Ben; so: string }) {
  if (!so || !L.dieu[ben][so]) return null;
  return (
    <a href={toanVan(L, ben, so)} target="_blank" rel="noopener">
      Toàn văn Điều {so}
    </a>
  );
}

/** Chữ có tô khác biệt (del/ins) và tô vàng từ đang tìm. */
function Chu({ segs, q }: { segs: Seg[]; q: Query }) {
  const full = segs.map((s) => s.t).join("");
  const h = hits(full, q);
  const out: React.ReactNode[] = [];
  let pos = 0;
  segs.forEach((s, k) => {
    const end = pos + s.t.length;
    const inner: React.ReactNode[] = [];
    let p = pos;
    for (const [a, b] of h) {
      if (b <= p || a >= end) continue;
      const x = Math.max(a, p);
      const y = Math.min(b, end);
      if (x > p) inner.push(full.slice(p, x));
      inner.push(<mark key={x}>{full.slice(x, y)}</mark>);
      p = y;
    }
    if (p < end) inner.push(full.slice(p, end));
    out.push(s.c === "ins" ? <ins key={k}>{inner}</ins> : s.c === "del" ? <del key={k}>{inner}</del> : <span key={k}>{inner}</span>);
    pos = end;
  });
  return <>{out}</>;
}

async function chep(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const t = document.createElement("textarea");
    t.value = text;
    document.body.appendChild(t);
    t.select();
    document.execCommand("copy");
    t.remove();
  }
}

function NutChep({ nhan, lay }: { nhan: string; lay: () => string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="sl-link"
      onClick={async () => {
        await chep(lay());
        setDone(true);
        setTimeout(() => setDone(false), 1600);
      }}
    >
      {done ? "Đã chép" : nhan}
    </button>
  );
}

const The = memo(function The({ it, L, q, to }: { it: Item; L: Law; q: Query; to: boolean }) {
  const [a, b] = useMemo<[Seg[], Seg[]]>(() => {
    const tron: [Seg[], Seg[]] = [[{ t: it.old, c: "" }], [{ t: it.new, c: "" }]];
    if (!to || laGhiChu(it.old) || laGhiChu(it.new)) return tron;
    const d = diff(it.old, it.new);
    return d ? [d.a, d.b] : tron;
  }, [it, to]);
  const tron = (t: string) => <Chu segs={[{ t, c: "" }]} q={q} />;

  return (
    <article className="sl-card" id={it.id}>
      <header className="sl-head">
        <p className="sl-meta">
          <span>{L.name}</span>
          <span>{L.chapters[it.ch]}</span>
        </p>
        <h3>
          <span className="sl-arts">{tron(it.arts)}</span> {tron(it.name)}
        </h3>
        <div className="sl-tags">
          <span className={`sl-tag k-${it.kind}`}>{KIND[it.kind]}</span>
          {it.flags.map((f) => (
            <span key={f} className={`sl-tag f-${f}`}>
              {FLAG[f]}
            </span>
          ))}
        </div>
      </header>
      <div className="sl-cols">
        <div className="sl-col">
          <p className="sl-lab">
            <span>{L.old}</span>
            <ToanVan L={L} ben="old" so={it.aOld} />
          </p>
          <div className={laGhiChu(it.old) ? "sl-law is-empty" : "sl-law"}>
            <Chu segs={a} q={q} />
          </div>
        </div>
        <div className="sl-col">
          <p className="sl-lab">
            <span>{L.new}</span>
            <ToanVan L={L} ben="new" so={it.aNew} />
          </p>
          <div className={laGhiChu(it.new) ? "sl-law is-empty" : "sl-law"}>
            <Chu segs={b} q={q} />
          </div>
        </div>
      </div>
      <div className="sl-foot">
        {it.chg && (
          <div>
            <b>Nội dung sửa đổi, bổ sung</b>
            <p>{tron(it.chg)}</p>
          </div>
        )}
        <div>
          <b>Thi hành và chuyển tiếp</b>
          <p>{tron(it.tr)}</p>
          <p className="sl-src">
            {THI_HANH[it.law].map((d) => (
              <Link key={d.id} href={`/van-ban/xem?id=${d.id}`} target="_blank">
                {d.label}
              </Link>
            ))}
          </p>
        </div>
      </div>
      <footer className="sl-actions">
        <NutChep
          nhan="Chép nội dung"
          lay={() =>
            [
              `${it.arts}. ${it.name}`,
              `${L.old}:\n${it.old}`,
              `${L.new}:\n${it.new}`,
              it.chg && `Nội dung sửa đổi, bổ sung: ${it.chg}`,
              `Thi hành và chuyển tiếp: ${it.tr}`,
            ]
              .filter(Boolean)
              .join("\n\n")
          }
        />
        <NutChep nhan="Chép liên kết" lay={() => `${location.origin}${location.pathname}?muc=${it.id}`} />
      </footer>
    </article>
  );
});

function TheNgoai({ x, L }: { x: Ngoai; L: Law }) {
  const kia: Ben = x.ben === "new" ? "old" : "new";
  return (
    <li className={x.giong ? "sl-out is-same" : "sl-out"}>
      <p className="sl-out-title">
        <b>
          Điều {x.so} {x.ben === "new" ? L.new : L.old}
        </b>{" "}
        {x.ten}
      </p>
      <p>
        {x.baiBo
          ? "Thuộc chương về người dưới 18 tuổi, đã bãi bỏ theo Luật Tư pháp người chưa thành niên."
          : x.giong
            ? `Giữ nguyên lời văn so với Điều ${x.doi} ${L[kia]} (so tự động từng chữ, không tính số điều dẫn chiếu).`
            : x.doi
              ? `Chưa có trong bảng so sánh theo số điều này. Điều cùng tên: Điều ${x.doi} ${L[kia]}. Cần đọc toàn văn để đối chiếu.`
              : "Chưa có trong bảng so sánh. Cần đọc toàn văn để đối chiếu."}
      </p>
      <p className="sl-src">
        <ToanVan L={L} ben={x.ben} so={x.so} />
        {x.doi && <ToanVan L={L} ben={kia} so={x.doi} />}
      </p>
    </li>
  );
}

export function LawCompare() {
  const [data, setData] = useState<Data | null>(null);
  const [loi, setLoi] = useState(false);
  const [text, setText] = useState("");
  const [chinhXac, setChinhXac] = useState(false);
  const [law, setLaw] = useState<LawId | "">("");
  const [chuong, setChuong] = useState("");
  const [kind, setKind] = useState<Kind | "">("");
  const [flags, setFlags] = useState<string[]>([]);
  const [to, setTo] = useState(true);
  const [muc, setMuc] = useState("");
  const [hien, setHien] = useState(PAGE);
  const [moNgoai, setMoNgoai] = useState(false);
  const [moLoc, setMoLoc] = useState(false);
  const cuoi = useRef<HTMLDivElement>(null);
  const dau = useRef<HTMLDivElement>(null);
  const oTim = useRef<HTMLInputElement>(null);

  const tai = useCallback(() => {
    setLoi(false);
    fetch(withBase("/tra-cuu/blhs-bltths-2026.json"))
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setData)
      .catch(() => setLoi(true));
  }, []);

  useEffect(() => {
    tai();
    const sp = new URLSearchParams(location.search);
    setText(sp.get("q") ?? "");
    setMuc(sp.get("muc") ?? "");
    const l = sp.get("luat");
    if (l === "blhs" || l === "bltths") setLaw(l);
  }, [tai]);

  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key === "/" && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName ?? "")) {
        e.preventDefault();
        oTim.current?.focus();
      }
    };
    document.addEventListener("keydown", f);
    return () => document.removeEventListener("keydown", f);
  }, []);

  const tim = useDeferredValue(text);
  const q = useMemo(() => parseQuery(tim, chinhXac), [tim, chinhXac]);
  const laws = useMemo<LawId[]>(() => (law ? [law] : LAW_IDS), [law]);

  /** Kết quả trước khi lọc theo chương, để đếm số mục từng chương. */
  const truocChuong = useMemo(() => {
    if (!data) return [];
    return data.items.filter(
      (i) => (!law || i.law === law) && (!kind || i.kind === kind) && flags.every((f) => i.flags.includes(f)) && matchQuery(i, q),
    );
  }, [data, law, kind, flags, q]);

  const dem = useMemo(() => {
    const m: Record<string, number> = {};
    for (const i of truocChuong) m[`${i.law}:${i.ch}`] = (m[`${i.law}:${i.ch}`] ?? 0) + 1;
    return m;
  }, [truocChuong]);

  const kq = useMemo(() => {
    if (muc && data) return data.items.filter((i) => i.id === muc);
    const r = chuong ? truocChuong.filter((i) => `${i.law}:${i.ch}` === chuong) : truocChuong;
    if (!q.raw) return r;
    return r
      .map((i, k) => ({ i, k, s: rank(i, q) }))
      .sort((x, y) => x.s - y.s || x.k - y.k)
      .map((x) => x.i);
  }, [data, muc, truocChuong, chuong, q]);

  const ngoai = useMemo(
    () => (data && !muc && !chuong && !kind && !flags.length ? ngoaiBang(data, q, laws) : []),
    [data, muc, chuong, kind, flags, q, laws],
  );

  useEffect(() => {
    setHien(PAGE);
    setMoNgoai(false);
  }, [q, law, chuong, kind, flags, muc]);

  // Cuộn tới đâu tải thêm tới đó.
  useEffect(() => {
    const el = cuoi.current;
    if (!el || hien >= kq.length) return;
    const o = new IntersectionObserver((e) => e[0].isIntersecting && setHien((h) => h + PAGE), { rootMargin: "1000px" });
    o.observe(el);
    return () => o.disconnect();
  }, [hien, kq]);

  /** Đổi bộ lọc khi đang xem giữa danh sách thì đưa về đầu kết quả. */
  function lenDau() {
    const y = dau.current?.getBoundingClientRect().top ?? 0;
    if (y < 0) dau.current?.scrollIntoView();
  }
  function boMuc() {
    if (!muc) return;
    setMuc("");
    history.replaceState(null, "", location.pathname);
  }
  function xoaLoc() {
    boMuc();
    setText("");
    setChuong("");
    setKind("");
    setFlags([]);
    lenDau();
  }
  const dangLoc = !!(text || chuong || kind || flags.length);
  const ngoaiHien = moNgoai || q.art ? ngoai : ngoai.slice(0, 4);

  return (
    <div className="sl">
      <div className="sl-bar">
        <label className="doc-search">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          <input
            ref={oTim}
            type="search"
            aria-label="Tìm điều luật"
            autoComplete="off"
            value={text}
            onChange={(e) => {
              boMuc();
              setText(e.target.value);
            }}
            placeholder="Số điều (174, Điều 237), tên tội hoặc từ khóa; gõ không dấu cũng được"
          />
        </label>
        <label className="sl-exact">
          <input
            type="checkbox"
            checked={chinhXac}
            onChange={(e) => {
              boMuc();
              setChinhXac(e.target.checked);
            }}
          />{" "}
          <span>Tìm cụm từ chính xác (đúng nguyên cụm, đúng dấu)</span>
        </label>
        <div className="sl-row">
          <div className="sl-seg" role="group" aria-label="Chọn bộ luật">
            {(["", ...LAW_IDS] as const).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={law === l}
                onClick={() => {
                  boMuc();
                  setLaw(l);
                  setChuong("");
                  lenDau();
                }}
              >
                {l === "" ? "Cả hai" : l === "blhs" ? "Hình sự" : "Tố tụng hình sự"}
              </button>
            ))}
          </div>
          <button type="button" className="sl-chip sl-more" aria-expanded={moLoc} onClick={() => setMoLoc(!moLoc)}>
            Bộ lọc
          </button>
          <div className={moLoc ? "sl-filters is-open" : "sl-filters"}>
            <select
              aria-label="Loại thay đổi"
              value={kind}
              onChange={(e) => {
                boMuc();
                setKind(e.target.value as Kind | "");
              }}
            >
              <option value="">Mọi loại thay đổi</option>
              {Object.entries(KIND).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
            {LOC_NHAN.map((f) => (
              <button
                key={f}
                type="button"
                className="sl-chip"
                aria-pressed={flags.includes(f)}
                onClick={() => {
                  boMuc();
                  setFlags(flags.includes(f) ? flags.filter((x) => x !== f) : [...flags, f]);
                }}
              >
                {FLAG[f]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {!data && !loi && <p className="sl-empty">Đang tải dữ liệu…</p>}
      {loi && (
        <div className="sl-empty">
          <p>Không tải được dữ liệu. Kiểm tra mạng rồi thử lại.</p>
          <button type="button" className="btn btn-outline btn-sm" onClick={tai}>
            Tải lại
          </button>
        </div>
      )}

      {data && (
        <div className="sl-layout" ref={dau}>
          <nav className="sl-toc" aria-label="Mục lục">
            {laws.map((l) => (
              <div key={l} className="facet">
                <h3>{data.laws[l].name}</h3>
                <ul>
                  {data.laws[l].chapters.map((c, k) => {
                    const id = `${l}:${k}`;
                    return (
                      <li key={id}>
                        <button
                          type="button"
                          className="facet-item"
                          aria-pressed={chuong === id}
                          disabled={!dem[id]}
                          onClick={() => {
                            boMuc();
                            setChuong(chuong === id ? "" : id);
                            lenDau();
                          }}
                        >
                          <span>{c}</span>
                          <b>{dem[id] ?? 0}</b>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          <div className="sl-main">
            <select
              className="sl-chsel"
              aria-label="Chương"
              value={chuong}
              onChange={(e) => {
                boMuc();
                setChuong(e.target.value);
              }}
            >
              <option value="">Mọi chương</option>
              {laws.map((l) => (
                <optgroup key={l} label={data.laws[l].name}>
                  {data.laws[l].chapters.map((c, k) => (
                    <option key={k} value={`${l}:${k}`}>
                      {`${c} (${dem[`${l}:${k}`] ?? 0})`}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <div className="sl-status">
              <span aria-live="polite" data-no-tr>
                {muc
                  ? "Đang xem 1 mục"
                  : `${kq.length.toLocaleString("vi-VN")} mục so sánh${q.art && kq.length ? " (điều theo luật mới xếp trước)" : ""}`}
              </span>
              <label>
                <input type="checkbox" checked={to} onChange={(e) => setTo(e.target.checked)} /> <span>Tô khác biệt</span>
              </label>
              {(dangLoc || muc) && (
                <button type="button" className="sl-link" onClick={xoaLoc}>
                  {muc ? "Xem tất cả" : "Xóa bộ lọc"}
                </button>
              )}
            </div>

            <div data-no-tr>
              {law === "bltths" && !muc && (
                <p className="sl-warn">
                  Mục gắn nhãn “Ghép tự động” do máy đặt cả điều cũ và điều mới cạnh nhau, chưa biên tập; chữ luật 2026 lấy từ bản
                  quét nên có thể sai. Đối chiếu toàn văn trước khi viện dẫn. Điều giữ nguyên lời văn: gõ số điều để xem.
                </p>
              )}
              {ngoai.length > 0 && (
                <section className="sl-outs">
                  <h2>Điều ngoài bảng so sánh</h2>
                  <ul>
                    {ngoaiHien.map((x) => (
                      <TheNgoai key={`${x.law}${x.ben}${x.so}`} x={x} L={data.laws[x.law]} />
                    ))}
                  </ul>
                  {ngoai.length > ngoaiHien.length && (
                    <button type="button" className="sl-link" onClick={() => setMoNgoai(true)}>
                      Xem thêm {ngoai.length - ngoaiHien.length} điều
                    </button>
                  )}
                </section>
              )}
              {kq.slice(0, hien).map((it) => (
                <The key={it.id} it={it} L={data.laws[it.law]} q={q} to={to} />
              ))}
            </div>
            {!kq.length && !ngoai.length && (
              <p className="sl-empty">
                {q.re ? "Không có chỗ nào đúng nguyên cụm này. Kiểm tra dấu, hoặc bỏ tích “Tìm cụm từ chính xác”." : "Không tìm thấy mục nào phù hợp. Thử bỏ bớt bộ lọc, gõ ít từ hơn hoặc tìm theo số điều."}
              </p>
            )}
            <div ref={cuoi} />
          </div>
        </div>
      )}
    </div>
  );
}
