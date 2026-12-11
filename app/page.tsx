import Link from "next/link";
import { Icon } from "@/components/Icon";
import { SignedOutOnly } from "@/components/UserMenu";
import { withBase } from "@/lib/config";
import { DOCUMENTS, docHref, fieldName, fmtDate } from "@/lib/documents";
import { READY_TOOLS } from "@/lib/tools";

/** Ảnh đơn vị chạy luân phiên ở đầu trang chủ. */
const SLIDES = [
  "/anh/don-vi-tap-the.webp",
  "/anh/don-vi-ky-ket.webp",
  "/anh/don-vi-tuyen-truyen.webp",
];

/** Các ô lớn của trang chủ, theo thứ tự hiện (ô đầu là Bộ công cụ, rộng gấp đôi). */
const HUBS = [
  { href: "/casewriter", title: "CaseWriter", note: "Trợ lý soạn văn bản nghiệp vụ", image: "/anh/cong-cu/mau-van-ban.jpg", soon: true },
  { href: "/van-ban", title: "Tra cứu văn bản", note: "Luật, thông tư, hướng dẫn, giải đáp", image: "/anh/chinh-sach.jpg" },
  { href: "/bieu-mau", title: "Biểu mẫu tố tụng hình sự", note: "Thông tư 03/2026, Quy chế 06, 09", image: "/anh/linh-vuc/khieu-nai.jpg" },
];

const LATEST = [...DOCUMENTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);

export default function Home() {
  return (
    <>
      <section className="hero hero-center">
        <div className="hero-slides" aria-hidden="true" style={{ backgroundImage: `url(${withBase(SLIDES[0])})` }}>
          {SLIDES.map((src, i) => (
            <div
              key={src}
              className="hero-slide"
              style={{ backgroundImage: `url(${withBase(src)})`, animationDelay: `${i * 6}s`, animationDuration: `${SLIDES.length * 6}s` }}
            />
          ))}
        </div>
        <div className="wrap hero-in">
          <img className="hero-emblem" src={withBase("/anh/huy-hieu-kiem-sat.webp")} alt="" width={132} height={134} />
          <h1>KSV Tools</h1>
          <p className="hero-sub">Tiện ích số cho Kiểm sát viên</p>
          <p className="hero-motto">Đơn giản · Thuận tiện · Hiệu quả</p>
          <p className="hero-note">Trang do cán bộ trong ngành tự xây dựng, không phải cổng thông tin chính thức của Viện kiểm sát nhân dân.</p>
          <SignedOutOnly>
            <div className="hero-actions">
              <Link href="/dang-nhap" className="btn btn-ghost-light">
                Đăng nhập
              </Link>
            </div>
          </SignedOutOnly>
        </div>
      </section>

      <section className="section hub-section">
        <div className="wrap">
          <div className="hub-grid">
            <Link href="/cong-cu" className="hub-card hub-main">
              <img src={withBase("/anh/cong-cu.jpg")} alt="" loading="lazy" width={1200} height={750} />
              <span className="hub-text">
                <b>Bộ công cụ</b>
                <span>{READY_TOOLS.length} công cụ hỗ trợ nghiệp vụ</span>
                <span className="hub-chips">
                  {READY_TOOLS.map((t) => (
                    <span key={t.slug}>{t.name}</span>
                  ))}
                </span>
                <span className="hub-go">
                  Mở bộ công cụ <Icon name="arrow" size={16} />
                </span>
              </span>
            </Link>
            {HUBS.map((h) => (
              <Link key={h.href} href={h.href} className="hub-card">
                <img src={withBase(h.image)} alt="" loading="lazy" width={800} height={500} />
                <span className="hub-text">
                  {h.soon && <span className="hub-soon">Sắp ra mắt</span>}
                  <b>{h.title}</b>
                  <span>{h.note}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h-section">Văn bản mới cập nhật</h2>
            <Link href="/van-ban" className="link">
              Tra cứu văn bản <Icon name="arrow" size={18} />
            </Link>
          </div>
          <ol className="home-latest">
            {LATEST.map((d) => (
              <li key={d.id}>
                <Link href={docHref(d)}>{d.name}</Link>
                <span>
                  {fmtDate(d.date)} · {fieldName(d.field)}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="trust" aria-label="Nguyên tắc">
        <div className="wrap trust-in">
          <span>
            <Icon name="monitor" size={22} /> Xử lý ngay trên máy của bạn
          </span>
          <span>
            <Icon name="lock" size={22} /> Kích hoạt app bằng tài khoản đã duyệt
          </span>
          <span>
            <Icon name="shield" size={22} /> Không chứa tài liệu mật
          </span>
        </div>
      </section>
    </>
  );
}
