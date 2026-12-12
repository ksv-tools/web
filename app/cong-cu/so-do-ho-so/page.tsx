import type { Metadata } from "next";
import { Fold } from "@/components/Fold";
import Link from "next/link";
import { DownloadPanel } from "@/components/DownloadPanel";
import { PageHead } from "@/components/PageHead";
import { latestRelease } from "@/lib/release";

export const metadata: Metadata = {
  title: "Sơ đồ tư duy hồ sơ hình sự",
  description:
    "Chuyển Cáo trạng, Kết luận điều tra thành sơ đồ XMind: nội dung, tố tụng, diễn biến hành vi, chứng cứ, nhận xét, đề xuất.",
};

export default async function SoDoHoSoPage() {
  const release = await latestRelease("so-do-ho-so");

  return (
    <>
      <PageHead
        title="Sơ đồ tư duy hồ sơ hình sự"
        image="/anh/cong-cu.jpg"
        lead="Chọn Cáo trạng hoặc Kết luận điều tra, app cấu trúc hóa nội dung để bạn kiểm tra rồi dựng sơ đồ XMind trên máy."
        crumbs={[
          { href: "/cong-cu", label: "Bộ công cụ" },
          { href: "/cong-cu/so-do-ho-so", label: "Sơ đồ tư duy hồ sơ hình sự" },
        ]}
      >
        <div className="tool-meta" style={{ marginTop: 24 }}>
          <span className="tag tag-ready">Tải về máy</span>
          <span className="tag">Hình sự</span>
        </div>
      </PageHead>

      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap tool-layout">
          <article className="prose">
            <h2>Tính năng</h2>
            <ul className="feature-list">
              <li>
                <b>Mẫu chuẩn 3 sheet</b>
                <span>
                  Tổng quát (nội dung, tố tụng, tài liệu chứng cứ, nhận xét đề xuất), Diễn biến hành vi theo thời gian →
                  địa điểm → người → hành vi, Tổng hợp chứng cứ. Các sheet có liên kết qua lại.
                </span>
              </li>
              <li>
                <b>Chọn sơ đồ theo từng vụ án</b>
                <span>
                  Thêm sơ đồ từ thư viện 11 mẫu: hành vi phạm tội, đánh giá chứng cứ, nhóm tội danh, nhóm chủ thể, trích
                  cứu lời khai, mâu thuẫn lời khai, so sánh chỉ ra vi phạm… hoặc dùng file mẫu XMind của bạn.
                </span>
              </li>
              <li>
                <b>Nhận xét, đề xuất đúng nguồn</b>
                <span>
                  Với Cáo trạng lấy quan điểm truy tố trong Cáo trạng; với Kết luận điều tra lấy đề nghị truy tố của cơ
                  quan điều tra. Thiếu căn cứ thì đánh dấu cần kiểm tra, không tự lấp chỗ trống.
                </span>
              </li>
              <li>
                <b>Kiểm tra trước khi xuất</b>
                <span>Xem bản tóm tắt và sửa dữ liệu (CASE JSON) trước khi tạo file. Nhánh không có trong tài liệu để trống.</span>
              </li>
              <li>
                <b>Xuất XMind, Markdown, JSON</b>
                <span>Gộp tất cả sơ đồ vào một file nhiều sheet, hoặc mỗi sơ đồ một file.</span>
              </li>
            </ul>

            <Fold title="Cách dùng">
              <ol>
                <li>
                  Tải app ở khung bên cạnh, bấm đúp file <strong>XMindHoSo.exe</strong>. Không cần cài đặt.
                </li>
                <li>
                  Chọn hoặc kéo tài liệu vào cửa sổ app: DOCX, DOC, PDF có lớp chữ, TXT, MD. PDF scan cần nhận dạng chữ trước.
                </li>
                <li>
                  Chọn Gemini hoặc OpenAI, dán khóa API của bạn, bấm <strong>Test API &amp; tải model</strong> rồi chọn
                  model.
                </li>
                <li>
                  Ở mục <strong>Sơ đồ cần tạo</strong>, giữ mẫu chuẩn và/hoặc bấm <em>Chọn sơ đồ từ thư viện mẫu</em> để
                  tick các sơ đồ cần dùng.
                </li>
                <li>
                  Bấm <strong>Phân tích hồ sơ</strong>, xem kết quả tóm tắt, sửa nếu cần, rồi bấm <strong>Xuất</strong>.
                </li>
              </ol>
              <p>
                App tự kiểm tra bản mới khi mở; bấm <strong>Kiểm tra cập nhật</strong> để cài. Khóa API và thư mục kết
                quả được giữ nguyên.
              </p>
            </Fold>

            <Fold title="Lưu ý khi sử dụng">
              <p>
                Phần chữ của tài liệu được gửi tới nhà cung cấp AI bạn chọn (Google hoặc OpenAI) bằng khóa của bạn; trang
                web này không nhận hay lưu hồ sơ. Hãy <strong>ẩn danh tài liệu</strong> trước khi phân tích và tuân thủ quy
                định bảo mật của đơn vị. Sơ đồ chỉ hỗ trợ hệ thống hóa; Kiểm sát viên cần đối chiếu lại với hồ sơ.
              </p>
            </Fold>
          </article>

          <aside className="aside">
            <DownloadPanel slug="so-do-ho-so" initial={release} />
            <div className="panel">
              <h3>Yêu cầu máy</h3>
              <p className="panel-msg" style={{ marginTop: 0 }}>
                Windows 10 hoặc 11, có Internet khi phân tích. Mở file kết quả cần phần mềm XMind.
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
