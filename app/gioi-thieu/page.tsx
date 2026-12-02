import type { Metadata } from "next";
import Link from "next/link";
import { AuthorPhoto } from "@/components/AuthorPhoto";
import { DonateBox } from "@/components/DonateBox";
import { Fold } from "@/components/Fold";
import { PageHead } from "@/components/PageHead";
import { AUTHOR, AUTHOR_UNIT } from "@/lib/config";

export const metadata: Metadata = { title: "Giới thiệu" };

export default function AboutPage() {
  return (
    <>
      <PageHead
        title="Giới thiệu"
        image="/anh/don-vi-ky-ket.webp"
        imagePos="center 72%"
        lead="Không gian tiện ích số dành cho Kiểm sát viên: công cụ nghiệp vụ, kho văn bản hướng dẫn, tất cả ở một nơi."
        crumbs={[{ href: "/gioi-thieu", label: "Giới thiệu" }]}
      />
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <article className="prose" style={{ maxWidth: 860 }}>
            <h2>Vì sao có trang này</h2>
            <p>
              Công tác kiểm sát có rất nhiều việc lặp lại, tốn thời gian: sắp xếp hồ sơ, đối chiếu thời hạn, tra văn bản,
              soát lỗi thể thức… KSV Tools ra đời để <strong>số hóa những việc đó</strong>, giúp Kiểm sát viên dành thời gian
              cho phần việc cần chuyên môn: nghiên cứu hồ sơ, đánh giá chứng cứ, bảo vệ quan điểm truy tố.
            </p>
            <p>
              Trang sẽ <strong>liên tục bổ sung công cụ</strong> cho mọi khâu nghiệp vụ: hình sự, dân sự, hành chính, thi
              hành án. Mỗi công cụ đều được dùng thử trong công việc thực tế trước khi chia sẻ.
            </p>

            <ul className="about-features">
              <li>
                <b>Xử lý hồ sơ</b>
                <span>Tách hồ sơ scan thành từng văn bản, đặt tên, lập mục lục; chuyển PDF scan sang Word.</span>
              </li>
              <li>
                <b>Tính thời hạn, tính tuổi</b>
                <span>Thời hạn tạm giam, trừ ngày tạm giữ, tuổi bị can; theo dõi hạn của từng bị can.</span>
              </li>
              <li>
                <b>Soạn và soát văn bản</b>
                <span>Bắt lỗi chính tả, sửa thể thức văn bản theo Nghị định 30/2020; sơ đồ tư duy hồ sơ.</span>
              </li>
              <li>
                <b>Kho văn bản</b>
                <span>Luật, thông tư, hướng dẫn, giải đáp, án lệ theo từng lĩnh vực; tìm trong toàn văn.</span>
              </li>
              <li>
                <b>Bảo mật hồ sơ</b>
                <span>App chạy ngay trên máy tính; trang không nhận, không lưu hồ sơ vụ án.</span>
              </li>
              <li>
                <b>Miễn phí</b>
                <span>Đăng ký tài khoản, chờ duyệt là dùng; app tự cập nhật bản mới.</span>
              </li>
            </ul>
            <p>
              <Link href="/cong-cu" className="link">
                Xem tất cả công cụ
              </Link>{" "}
              ·{" "}
              <Link href="/van-ban" className="link">
                Tra cứu văn bản
              </Link>
            </p>

            <Fold title="Người thực hiện">
              <div className="author">
                <AuthorPhoto alt={AUTHOR} />
                <p>
                  <strong>{AUTHOR}</strong>
                  <span>{AUTHOR_UNIT}</span>
                </p>
              </div>
            </Fold>

            <Fold title="Lưu ý">
              <p>
                Đây là trang cá nhân chia sẻ công cụ giữa các đồng nghiệp,{" "}
                <strong>không phải trang thông tin chính thức của Viện kiểm sát nhân dân</strong>. Kết quả do công cụ tạo
                ra chỉ để hỗ trợ; người dùng tự kiểm tra và chịu trách nhiệm với văn bản, số liệu của mình.
              </p>
              <p>
                Xem thêm{" "}
                <Link href="/chinh-sach" className="link">
                  chính sách bảo vệ dữ liệu
                </Link>
                .
              </p>
              <p className="muted" style={{ fontSize: 13.5 }}>
                Ảnh ở trang chủ, trang Giới thiệu, Văn bản và Đăng nhập do {AUTHOR_UNIT} và người thực hiện cung cấp. Các
                ảnh minh họa khác lấy từ{" "}
                <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer">
                  Unsplash
                </a>{" "}
                (miễn phí bản quyền).
              </p>
            </Fold>

            <Fold title="Ủng hộ tác giả" id="ung-ho">
              <p>Mọi công cụ trên trang đều miễn phí. Nếu anh chị muốn ủng hộ để tác giả có thêm động lực làm tiếp:</p>
              <details className="donate-fold">
                <summary className="btn btn-primary">Bấm vào đây để ủng hộ</summary>
                <DonateBox />
              </details>
            </Fold>
          </article>
        </div>
      </section>
    </>
  );
}
