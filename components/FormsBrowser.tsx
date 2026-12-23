"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { FORM_GROUPS, FORM_SOURCES, FORM_STAGES, FORMS, type FormField, type FormRow, type FormSource } from "@/lib/bieu-mau";
import { withBase } from "@/lib/config";
import { Icon } from "./Icon";

/** Bỏ dấu, chữ thường (đ → d) để tìm không dấu. */
const fold = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase();

type Scope = { src?: FormSource; group?: string };

/** Lĩnh vực của trang Biểu mẫu. Mẫu thuộc lĩnh vực nào là theo nguồn (FORM_SOURCES[].field). */
const FORM_FIELDS: { id: FormField | string; name: string; ready: boolean }[] = [
  { id: "hinh-su", name: "Hình sự", ready: true },
  { id: "dan-su", name: "Dân sự", ready: false },
  { id: "hanh-chinh", name: "Hành chính", ready: false },
  { id: "tha-hinh-su", name: "Thi hành án hình sự", ready: true },
  { id: "tha-dan-su", name: "Thi hành án dân sự", ready: false },
  { id: "khieu-nai", name: "Khiếu nại, tố cáo", ready: false },
];

const KINDS = ["Quyết định", "Yêu cầu", "Thông báo", "Báo cáo", "Biên bản", "Lệnh", "Kiến nghị", "Kháng nghị", "Đề nghị", "Kế hoạch", "Kết luận", "Đề cương, bài phát biểu"];
const kindOf = (k: string) => (KINDS.includes(k) ? k : "Khác");
const SEARCH = new Map(FORMS.map((f) => [f.id, fold(`${f.code} ${f.name} ${f.kind} ${f.stage}`)]));

export function FormsBrowser() {
  const sp = useSearchParams();
  const field = FORM_FIELDS.find((f) => f.id === sp.get("linh-vuc")) ?? FORM_FIELDS[0]!;
  const [q, setQ] = useState("");
  const [scope, setScope] = useState<Scope>({});
  const [stage, setStage] = useState("");
  const [kind, setKind] = useState("");
  const sources = FORM_SOURCES.filter((s) => s.field === field.id);
  const inField = useMemo(() => {
    const ids = new Set(FORM_SOURCES.filter((s) => s.field === field.id).map((s) => s.id));
    return FORMS.filter((f) => ids.has(f.src));
  }, [field.id]);
  const stages = FORM_STAGES.filter((s) => inField.some((f) => f.stage === s)).concat(
    [...new Set(inField.map((f) => f.stage))].filter((s) => !FORM_STAGES.includes(s)),
  );
  const kinds = KINDS.filter((k) => inField.some((f) => f.kind === k));
  const hasOther = inField.some((f) => kindOf(f.kind) === "Khác");
  // Đổi lĩnh vực thì bỏ bộ lọc cũ (nguồn, chặng, loại của lĩnh vực trước).
  const [lastField, setLastField] = useState(field.id);
  if (lastField !== field.id) {
    setLastField(field.id);
    setScope({});
    setStage("");
    setKind("");
  }

  const words = fold(q).split(/\s+/).filter(Boolean);
  const matchQ = (f: FormRow) => words.every((w) => SEARCH.get(f.id)!.includes(w));
  const base = inField.filter(
    (f) => matchQ(f) && (!stage || f.stage === stage) && (!kind || kindOf(f.kind) === kind),
  );
  const list = base.filter((f) => (!scope.src || f.src === scope.src) && (!scope.group || f.group === scope.group));
  const count = (pred: (f: FormRow) => boolean) => base.filter(pred).length;

  const title = scope.group
    ? FORM_GROUPS.find((g) => g.id === scope.group)!.label
    : scope.src
      ? FORM_SOURCES.find((s) => s.id === scope.src)!.label
      : "Tất cả biểu mẫu";

  const fieldNav = (
    <nav className="vb-fields" aria-label="Lĩnh vực">
      <div className="wrap vb-fields-in">
        {FORM_FIELDS.map((f) => (
          <Link
            key={f.id}
            href={`/bieu-mau?linh-vuc=${f.id}`}
            aria-current={f.id === field.id ? "page" : undefined}
            className={f.ready ? "" : "is-soon"}
            scroll={false}
          >
            {f.name}
          </Link>
        ))}
      </div>
    </nav>
  );

  if (!field.ready)
    return (
      <div className="vb">
        {fieldNav}
        <div className="wrap vb-layout">
          <div className="vb-main">
            <div className="field-soon">
              <Icon name="file" size={34} />
              <h2>{`Biểu mẫu ${field.name.toLowerCase()}`}</h2>
              <p>Mục này đang được tổng hợp, sẽ cập nhật trong thời gian tới.</p>
            </div>
          </div>
        </div>
      </div>
    );

  return (
    <div className="vb">
      {fieldNav}
      <div className="vb-searchbar">
        <form className="wrap vb-search" role="search" onSubmit={(e) => e.preventDefault()}>
          <Icon name="search" size={22} />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={
              field.id === "tha-hinh-su"
                ? "Tìm theo tên hoặc số mẫu, ví dụ: giảm án, đặc xá, trại giam, 23/TH (gõ không dấu cũng được)…"
                : "Tìm theo tên hoặc mã mẫu, ví dụ: cáo trạng, tạm giam, TT03-097 (gõ không dấu cũng được)…"
            }
            aria-label="Tìm biểu mẫu"
          />
        </form>
      </div>

      <div className="wrap vb-layout">
        <aside className="vb-side">
          <section className="vb-card">
            <h3 className="vb-card-head">Nguồn biểu mẫu</h3>
            <ul className="vb-groups">
              <li>
                <button type="button" aria-pressed={!scope.src} onClick={() => setScope({})}>
                  <span>Tất cả</span>
                  <b>{base.length}</b>
                </button>
              </li>
              {sources.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    aria-pressed={scope.src === s.id && !scope.group}
                    onClick={() => setScope({ src: s.id })}
                  >
                    <span>{s.label}</span>
                    <b>{count((f) => f.src === s.id)}</b>
                  </button>
                  {scope.src === s.id && (
                    <ul className="vb-subgroups">
                      {FORM_GROUPS.filter((g) => g.src === s.id).map((g) => (
                        <li key={g.id}>
                          <button
                            type="button"
                            aria-pressed={scope.group === g.id}
                            onClick={() => setScope({ src: s.id, group: g.id })}
                          >
                            <span>{g.label}</span>
                            <b>{count((f) => f.group === g.id)}</b>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </aside>

        <section className="vb-main vb-card">
          <header className="vb-main-head">
            <h2>{title}</h2>
            <span>{list.length} mẫu</span>
          </header>
          <div className="bm-filters">
            <div className="bm-chips" role="group" aria-label="Chặng công việc">
              {["", ...stages].map((s) => (
                <button key={s || "all"} type="button" aria-pressed={stage === s} onClick={() => setStage(s)}>
                  {s || "Mọi chặng"}
                </button>
              ))}
            </div>
            <div className="bm-chips" role="group" aria-label="Loại văn bản">
              {["", ...kinds, ...(hasOther ? ["Khác"] : [])].map((k) => (
                <button key={k || "all"} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
                  {k || "Mọi loại"}
                </button>
              ))}
            </div>
          </div>
          {list.length ? (
            <ol className="vb-list">
              {list.map((f) => (
                <li className="vb-item bm-item" key={f.id}>
                  <span className="bm-code">{f.code}</span>
                  <div className="vb-item-main">
                    <Link className="vb-title" href={`/bieu-mau/${f.id}`}>
                      {f.name}
                    </Link>
                    <p className="vb-meta">
                      <span className="vb-type">{f.kind}</span>
                      <span>{FORM_SOURCES.find((s) => s.id === f.src)!.label}</span>
                      <span>{f.stage}</span>
                    </p>
                    <div className="vb-actions">
                      <Link href={`/bieu-mau/${f.id}`}>Xem hướng dẫn</Link>
                      <a href={withBase(`/bieu-mau/${f.id}.docx`)} download>
                        <Icon name="download" size={15} /> Tải .docx
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p className="empty">Không có mẫu nào khớp. Thử bỏ bớt từ khóa hoặc bộ lọc.</p>
          )}
        </section>

        <aside className="vb-aside">
          <section className="vb-card">
            <h3 className="vb-card-head">Kho biểu mẫu</h3>
            <div className="vb-stats">
              {sources.map((s) => (
                <div key={s.id}>
                  <b>{FORMS.filter((f) => f.src === s.id).length}</b>
                  <span>{s.short}</span>
                </div>
              ))}
            </div>
          </section>
          <section className="vb-card">
            <h3 className="vb-card-head">Văn bản ban hành</h3>
            <ul className="bm-sources">
              {sources.map((s) => (
                <li key={s.id}>
                  {s.docId ? (
                    <Link href={`/van-ban/xem?id=${s.docId}`}>{s.full}</Link>
                  ) : (
                    <span>{s.full}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
          <Link href="/casewriter" className="vb-card vb-suggest">
            <b>Soạn văn bản bằng CaseWriter</b>
            <span>App cài trên máy, mang sẵn kho mẫu này; hồ sơ vụ án không rời máy của bạn.</span>
          </Link>
        </aside>
      </div>
    </div>
  );
}
