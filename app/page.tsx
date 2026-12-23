import Link from "next/link";
import { Icon } from "@/components/Icon";
import { SignedOutOnly } from "@/components/UserMenu";
import { FORM_SOURCES, FORMS } from "@/lib/bieu-mau";
import { withBase } from "@/lib/config";
import { DOCUMENTS, docHref, FIELDS, fieldName, fmtDate } from "@/lib/documents";
import { READY_TOOLS, toolImage } from "@/lib/tools";

/** Ảnh đơn vị chạy luân phiên ở đầu trang chủ. */
/** pos = vị trí cắt ảnh: người đứng ở nửa dưới ảnh nên lấy phần dưới (số % càng lớn càng xuống dưới). */
const SLIDES = [
  { src: "/anh/don-vi-tap-the.webp", pos: "center 88%" },
  { src: "/anh/don-vi-ky-ket.webp", pos: "center 92%" },
  { src: "/anh/don-vi-tuyen-truyen.webp", pos: "center 78%" },
];

const LATEST = [...DOCUMENTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
const FIELDS_READY = FIELDS.filter((f) => f.ready);

/** Các phần của CaseWriter (theo thiết kế app: Tin báo → Điều tra → Truy tố → Xét xử). */
const CW_STAGES = [
  { name: "Tin báo", note: "Phân công, kiểm sát giải quyết nguồn tin về tội phạm" },
  { name: "Điều tra", note: "Phê chuẩn, biện pháp ngăn chặn, văn bản giai đoạn điều tra" },
  { name: "Truy tố", note: "Văn bản giai đoạn truy tố theo Thông tư 03/2026, Quy chế 06" },
  { name: "Xét xử", note: "Văn bản giai đoạn xét xử theo Quy chế 09" },
];

export default function Home() {
  return (
    <>
      {/* 1. Giới thiệu trên ảnh đơn vị */}
      <section className="home-about">
        <div
          className="hero-slides"
          aria-hidden="true"
          style={{ backgroundImage: `url(${withBase(SLIDES[0].src)})`, backgroundPosition: SLIDES[0].pos }}
        >
          {SLIDES.map((s, i) => (
            <div
              key={s.src}
              className="hero-slide"
              style={{
                backgroundImage: `url(${withBase(s.src)})`,
                backgroundPosition: s.pos,
                animationDelay: `${i * 6}s`,
                animationDuration: `${SLIDES.length * 6}s`,
              }}
            />
          ))}
        </div>
        <div className="wrap home-about-in">
          <img className="home-emblem" src={withBase("/anh/huy-hieu-kiem-sat.webp")} alt="" width={96} height={98} />
          <span className="eyebrow-line">Giới thiệu</span>
          <h1>
            Của Kiểm sát viên,
            <br />
            <span>cho Kiểm sát viên</span>
          </h1>
          <p>
            Công tác kiểm sát có rất nhiều việc lặp lại, tốn thời gian: sắp xếp hồ sơ, đối chiếu thời hạn, tra văn bản, soạn
            văn bản theo mẫu. KSV Tools số hóa những việc đó và chia sẻ miễn phí cho đồng nghiệp.
          </p>
          <div className="hero-actions">
            <Link href="/gioi-thieu" className="btn btn-gold btn-lg">
              Đọc giới thiệu <Icon name="arrow" size={18} />
            </Link>
            <SignedOutOnly>
              <Link href="/dang-nhap" className="btn btn-ghost-light btn-lg">
                Đăng nhập
              </Link>
            </SignedOutOnly>
          </div>
          <p className="home-note">
            Trang do cán bộ trong ngành tự xây dựng, không phải cổng thông tin chính thức của Viện kiểm sát nhân dân.
          </p>
        </div>
      </section>

      {/* Lối tắt tới từng khối */}
      <nav className="home-jump" aria-label="Các phần của trang">
        <div className="wrap home-jump-in">
          <a href="#bo-cong-cu">
            <b>Bộ công cụ</b>
            <span>{READY_TOOLS.length} công cụ nghiệp vụ</span>
          </a>
          <a href="#casewriter" className="is-cw">
            <b>CaseWriter</b>
            <span>Trợ lý soạn thảo tố tụng hình sự</span>
          </a>
          <a href="#tra-cuu">
            <b>Tra cứu văn bản</b>
            <span>{DOCUMENTS.length} văn bản</span>
          </a>
          <a href="#bieu-mau">
            <b>Biểu mẫu</b>
            <span>{FORMS.length} mẫu</span>
          </a>
        </div>
      </nav>

      {/* 2. Bộ công cụ */}
      <section className="home-block home-block-tools" id="bo-cong-cu">
        <div className="wrap">
          <div className="home-tools-head">
            <div>
              <span className="eyebrow-line">Bộ công cụ</span>
              <h2>{READY_TOOLS.length} công cụ nghiệp vụ</h2>
              <p>Mỗi công cụ rút ngắn một việc cụ thể. App chạy trên máy của bạn, hồ sơ không gửi đi đâu.</p>
            </div>
            <Link href="/cong-cu" className="btn btn-primary">
              Mở bộ công cụ <Icon name="arrow" size={18} />
            </Link>
          </div>
          <div className="home-tools">
            {READY_TOOLS.map((t) => (
              <div key={t.slug} className="home-tool">
                <Link href={`/cong-cu/${t.slug}`} className="home-tool-thumb" tabIndex={-1} aria-hidden="true">
                  <img src={withBase(toolImage(t))} alt="" loading="lazy" width={800} height={500} />
                </Link>
                <Link href={`/cong-cu/${t.slug}`} className="home-tool-name">
                  <span className="home-ic">
                    <Icon name={t.icon} size={18} />
                  </span>
                  <b>{t.name}</b>
                </Link>
                <span className="home-tool-short">{t.brief ?? t.short}</span>
                <span className="home-tool-btns">
                  {t.kind !== "web" && (
                    <Link href={`/cong-cu/${t.slug}#tai-app`} className="home-tbtn home-tbtn-dl">
                      Tải app
                    </Link>
                  )}
                  {t.kind !== "desktop" && (
                    <Link href={`/cong-cu/${t.slug}`} className="home-tbtn home-tbtn-use">
                      Dùng ngay
                    </Link>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CaseWriter */}
      <section className="home-block home-cw" id="casewriter">
        <div className="wrap">
          <div className="home-cw-top">
            <div>
              <span className="eyebrow-line">Trợ lý soạn thảo tố tụng hình sự · Đủ bốn giai đoạn</span>
              <h2>CaseWriter</h2>
              <p className="home-cw-sub">Soạn văn bản tố tụng hình sự từ hồ sơ vụ án, đúng mẫu chính thức</p>
              <ul className="home-checks">
                <li>Theo đúng mẫu Thông tư 03/2026/TT-VKSTC, Quy chế 06, Quy chế 09</li>
                <li>Nhập theo từng giai đoạn; phân công PVT, KSV, KTV từ danh sách cán bộ đơn vị</li>
                <li>Xuất Word đúng thể thức, báo ngay ô còn thiếu; hồ sơ không rời máy</li>
              </ul>
              <div className="hero-actions">
                <Link href="/casewriter" className="btn btn-gold btn-lg">
                  Tải app CaseWriter <Icon name="arrow" size={18} />
                </Link>
              </div>
            </div>
            <div className="cw-app" aria-hidden="true">
              <div className="cw-app-bar">
                <i />
                <i />
                <i />
                <span>CaseWriter · Vụ án mẫu</span>
              </div>
              <div className="cw-app-body">
                <div className="cw-app-side">
                  {["Tin báo", "Điều tra", "Truy tố", "Xét xử"].map((s, i) => (
                    <div key={s} className={i === 0 ? "is-on" : undefined}>
                      {s}
                    </div>
                  ))}
                </div>
                <div className="cw-doc">
                  <div className="cw-doc-head">
                    <span>
                      VIỆN KIỂM SÁT NHÂN DÂN
                      <br />
                      <em>…………</em>
                    </span>
                    <span>
                      CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
                      <br />
                      Độc lập – Tự do – Hạnh phúc
                    </span>
                  </div>
                  <b className="cw-doc-title">QUYẾT ĐỊNH</b>
                  <i className="cw-doc-sub">Phân công giải quyết nguồn tin về tội phạm</i>
                  <p>
                    Phân công ông <em>Nguyễn Văn A</em> – Phó Viện trưởng; bà <em>Trần Thị B</em> – Kiểm sát viên kiểm sát việc
                    giải quyết tin báo của <em>Cơ quan Cảnh sát điều tra</em> đối với vụ việc <em>…</em>
                  </p>
                  <span className="cw-doc-ok">
                    <Icon name="check" size={14} /> Theo Mẫu số …/HS, Thông tư 03/2026/TT-VKSTC
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="home-stages">
            {CW_STAGES.map((s) => (
              <div key={s.name}>
                <b>{s.name}</b>
                <span>{s.note}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Tra cứu văn bản */}
      <section className="home-block home-docs" id="tra-cuu">
        <div className="wrap home-split home-split-even">
          <div className="home-lead">
            <span className="eyebrow-line">Tra cứu văn bản</span>
            <h2>Văn bản pháp luật và hướng dẫn nghiệp vụ</h2>
            <div className="home-nums">
              <div>
                <b>{DOCUMENTS.length}</b>
                <span>văn bản</span>
              </div>
              <div>
                <b>{FIELDS_READY.length}</b>
                <span>lĩnh vực</span>
              </div>
            </div>
            <form className="home-search" action={withBase("/van-ban/")} method="get" role="search">
              <input type="search" name="q" placeholder="Tìm trong nội dung văn bản…" aria-label="Tìm văn bản" />
              <button type="submit" className="btn btn-primary">
                Tìm
              </button>
            </form>
            <div className="home-fields">
              {FIELDS_READY.map((f) => (
                <Link key={f.id} href={`/van-ban?linh-vuc=${f.id}`}>
                  {f.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="home-latest">
            <span className="home-latest-head">Văn bản mới cập nhật</span>
            {LATEST.map((d) => (
              <Link key={d.id} href={docHref(d)}>
                <span>
                  {fmtDate(d.date)} · {fieldName(d.field)}
                </span>
                <b>{d.name}</b>
              </Link>
            ))}
            <Link href="/van-ban" className="home-latest-all">
              Xem tất cả văn bản <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Biểu mẫu hình sự, thi hành án hình sự */}
      <section className="home-block home-forms" id="bieu-mau">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow-line">Biểu mẫu</span>
              <h2 className="h-section">Biểu mẫu hình sự, thi hành án hình sự</h2>
            </div>
            <Link href="/bieu-mau" className="link">
              Mở kho biểu mẫu <Icon name="arrow" size={18} />
            </Link>
          </div>
          <div className="home-form-grid">
            {FORM_SOURCES.map((s) => (
              <Link key={s.id} href={s.field === "hinh-su" ? "/bieu-mau" : `/bieu-mau?linh-vuc=${s.field}`} className="home-form">
                <b>{FORMS.filter((f) => f.src === s.id).length} mẫu</b>
                <span className="home-form-name">{s.label}</span>
                <span className="home-form-full">{s.full}</span>
                <span className="home-go">
                  Xem mẫu <Icon name="arrow" size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
