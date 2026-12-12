import type { Metadata } from "next";
import { Fold } from "@/components/Fold";
import Link from "next/link";
import { DownloadPanel } from "@/components/DownloadPanel";
import { PageHead } from "@/components/PageHead";
import { latestRelease } from "@/lib/release";

export const metadata: Metadata = {
  title: "Cảnh sát chính tả",
  description: "Soát chính tả, chuẩn hóa và kiểm tra thể thức văn bản Word theo Nghị định 30/2020/NĐ-CP.",
};

export default async function CanhSatChinhTaPage() {
  const release = await latestRelease("canh-sat-chinh-ta");

  return (
    <>
      <PageHead
        title="Cảnh sát chính tả"
        image="/anh/cong-cu.jpg"
        lead="Thả file Word, xem trước rồi bấm chuẩn hóa — app soát chính tả và chỉnh thể thức theo Nghị định 30."
        crumbs={[
          { href: "/cong-cu", label: "Bộ công cụ" },
          { href: "/cong-cu/canh-sat-chinh-ta", label: "Cảnh sát chính tả" },
        ]}
      >
        <div className="tool-meta" style={{ marginTop: 24 }}>
          <span className="tag tag-ready">Tải về máy</span>
          <span className="tag">Dùng chung</span>
          <span className="tag">Hình sự</span>
          <span className="tag">Dân sự</span>
          <span className="tag">Hành chính</span>
          <span className="tag">Thi hành án</span>
        </div>
      </PageHead>

      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap tool-layout">
          <article className="prose">
            <h2>Tính năng</h2>
            <ul className="feature-list">
              <li>
                <b>Soát chính tả trên máy</b>
                <span>Bắt cụm từ hay viết sai, lỗi dấu câu; chọn chỗ cần sửa rồi mới sửa. Thêm từ đúng vào từ điển riêng.</span>
              </li>
              <li>
                <b>Chuẩn hóa văn bản</b>
                <span>Khổ giấy A4, lề, phông Times New Roman, đoạn văn, khoảng cách; đổi phông cũ TCVN3, VNI sang Unicode.</span>
              </li>
              <li>
                <b>Tự sửa thể thức</b>
                <span>Sửa cỡ chữ, đường kẻ ngang của quốc hiệu, tên cơ quan, số ký hiệu, trích yếu, nơi nhận; đậm, nghiêng chỉ đổi khi bạn bật.</span>
              </li>
              <li>
                <b>Kiểm tra theo Nghị định 30</b>
                <span>Liệt kê chỗ còn phải sửa tay: số trang, căn cứ, tiêu đề điều khoản, phụ lục, dấu khẩn, phạm vi lưu hành.</span>
              </li>
              <li>
                <b>Giữ nguyên file gốc</b>
                <span>Kết quả lưu thành file mới trong thư mục output cạnh app.</span>
              </li>
              <li>
                <b>Soát thêm bằng AI (tùy chọn)</b>
                <span>Dùng khóa Google Gemini của bạn, app hỏi xác nhận trước khi gửi văn bản.</span>
              </li>
            </ul>

            <Fold title="Cách dùng">
              <ol>
                <li>Tải app ở khung bên cạnh, giải nén cả thư mục rồi bấm đúp file <strong>Cảnh sát chính tả.exe</strong>.</li>
                <li>Lần đầu mở app, đăng nhập bằng tài khoản đã được duyệt hoặc dán mã kích hoạt.</li>
                <li>Chọn file Word .docx hoặc .doc (.doc cần máy có Microsoft Word), chọn các mục cần chuẩn hóa và xem trước thay đổi.</li>
                <li>
                  Bấm <strong>Chuẩn hóa toàn bộ, lưu file mới</strong>, rồi mở <strong>Kiểm tra thể thức</strong> để xem chỗ còn
                  phải sửa tay.
                </li>
              </ol>
              <p>
                App tự kiểm tra bản mới; bấm <strong>Cập nhật app</strong> để cài.
              </p>
            </Fold>

            <Fold title="Lưu ý khi sử dụng">
              <p>
                App xử lý văn bản <strong>ngay trên máy tính của bạn</strong>; chỉ khi bạn chọn soát bằng AI thì nội dung mới
                được gửi lên Google, <strong>không dùng với tài liệu mật</strong>. Phần app không nhận ra thì chưa được kiểm:
                luôn mở file kết quả bằng Word xem lại.
              </p>
            </Fold>
          </article>

          <aside className="aside">
            <DownloadPanel slug="canh-sat-chinh-ta" initial={release} />
            <div className="panel">
              <h3>Yêu cầu máy</h3>
              <p className="panel-msg" style={{ marginTop: 0 }}>
                Windows 10 hoặc 11, có trình duyệt Edge hoặc Chrome (Windows có sẵn Edge). Không cần quyền quản trị máy.
              </p>
            </div>
            <div className="panel">
              <h3>Cần hỗ trợ?</h3>
              <p className="panel-msg" style={{ marginTop: 0 }}>
                Xem <Link href="/huong-dan" className="link">hướng dẫn chung</Link> hoặc liên hệ người quản trị trang.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
