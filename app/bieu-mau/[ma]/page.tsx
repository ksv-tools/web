import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { Icon } from "@/components/Icon";
import { PageHead } from "@/components/PageHead";
import { FORM_GROUPS, FORM_SOURCES, FORMS } from "@/lib/bieu-mau";
import { FORM_DETAILS } from "@/lib/bieu-mau-chi-tiet";
import { withBase } from "@/lib/config";

type Props = { params: Promise<{ ma: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return FORMS.map((f) => ({ ma: f.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ma } = await params;
  const f = FORMS.find((x) => x.id === ma);
  return f ? { title: `${f.code} ${f.name}`, description: `Biểu mẫu ${f.code}: ${f.name}. Tải .docx, căn cứ, hướng dẫn điền.` } : {};
}

/** Biến các mã mẫu trong câu (TT03-158, QC09-01, QC06-18/HS) thành liên kết. */
function Linked({ text }: { text: string }) {
  const parts = text.split(/(TT03-\d{3}|QC06-\d{2}\/HS|QC09-\d{2})/);
  return (
    <>
      {parts.map((p, i) => {
        const id = p.replace("/HS", "").toLowerCase();
        return FORMS.some((f) => f.id === id) ? (
          <Link key={i} href={`/bieu-mau/${id}`} className="link">
            {p}
          </Link>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        );
      })}
    </>
  );
}

export default async function FormPage({ params }: Props) {
  const { ma } = await params;
  const f = FORMS.find((x) => x.id === ma);
  if (!f) notFound();
  const d = FORM_DETAILS[f.id];
  const src = FORM_SOURCES.find((s) => s.id === f.src)!;
  const group = FORM_GROUPS.find((g) => g.id === f.group)!;
  const same = FORMS.filter((x) => x.group === f.group);
  const i = same.findIndex((x) => x.id === f.id);
  const prev = same[i - 1];
  const next = same[i + 1];

  return (
    <>
      <PageHead
        title={f.name}
        crumbs={[
          { href: "/bieu-mau", label: "Biểu mẫu" },
          { href: `/bieu-mau/${f.id}`, label: f.code },
        ]}
        compact
      />
      <section className="section bm-page">
        <div className="wrap bm-grid">
          <div className="bm-body">
            <div className="bm-actions">
              <a className="btn btn-primary" href={withBase(`/bieu-mau/${f.id}.docx`)} download>
                <Icon name="download" size={17} /> Tải mẫu .docx
              </a>
              {f.src !== "QD14" && (
                <Link className="btn" href="/casewriter">
                  Soạn bằng app CaseWriter
                </Link>
              )}
            </div>

            {d.canCu.length > 0 && (
              <section>
                <h2>Căn cứ ghi trong mẫu</h2>
                <ul className="bm-cancu">
                  {d.canCu.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </section>
            )}

            {d.fields.length > 0 && (
              <section>
                <h2>Thông tin cần chuẩn bị</h2>
                <div className="bm-fields">
                  {d.fields.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </section>
            )}

            {d.notes.length > 0 && (
              <section>
                <h2>Hướng dẫn điền (chú thích trong mẫu)</h2>
                <ol className="bm-notes">
                  {d.notes.map((n, k) => (
                    <li key={k}>{n}</li>
                  ))}
                </ol>
              </section>
            )}

            <nav className="bm-pager" aria-label="Mẫu cùng nhóm">
              {prev ? (
                <Link href={`/bieu-mau/${prev.id}`}>
                  ← {prev.code} {prev.name}
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link href={`/bieu-mau/${next.id}`}>
                  {next.code} {next.name} →
                </Link>
              )}
            </nav>
          </div>

          <aside className="vb-card bm-info">
            <h3 className="vb-card-head">Thông tin mẫu</h3>
            <dl>
              <dt>Mã</dt>
              <dd>{f.code}</dd>
              <dt>Nguồn</dt>
              <dd>
                {src.docId ? (
                  <Link href={`/van-ban/xem?id=${src.docId}`} className="link">
                    {src.full}
                  </Link>
                ) : (
                  src.full
                )}
              </dd>
              <dt>Nhóm</dt>
              <dd>{group.label}</dd>
              <dt>Loại</dt>
              <dd>{f.kind}</dd>
              <dt>Chặng</dt>
              <dd>{f.stage}</dd>
              {d.art && d.art !== "—" && (
                <>
                  <dt>Điều quy chế (tham khảo)</dt>
                  <dd>{d.art}</dd>
                </>
              )}
              {d.bl && (
                <>
                  <dt>Điều BLTTHS</dt>
                  <dd>{d.bl}</dd>
                </>
              )}
              {d.rel && (
                <>
                  <dt>Liên quan</dt>
                  <dd>
                    <Linked text={d.rel} />
                  </dd>
                </>
              )}
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
}
