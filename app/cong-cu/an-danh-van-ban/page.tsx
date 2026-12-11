import type { Metadata } from "next";
import { Fold } from "@/components/Fold";
import Link from "next/link";
import { DownloadPanel } from "@/components/DownloadPanel";
import { PageHead } from "@/components/PageHead";
import { latestRelease } from "@/lib/release";

export const metadata: Metadata = {
  title: "Ẩn danh văn bản",
  description: "Ẩn tên người, địa danh, số giấy tờ trong bản án, cáo trạng (Word hoặc PDF) theo cách bản án công bố trên Cổng thông tin của Tòa án.",
};

export default async function AnDanhVanBanPage() {
  const release = await latestRelease("an-danh-van-ban");

  return (
    <>
      <PageHead
        title="Ẩn danh văn bản"
        image="/anh/cong-cu.jpg"
        lead="Chọn file Word hoặc PDF, rà chỗ app nhận ra rồi bấm lưu — tên người, địa danh, số giấy tờ được ẩn như bản án công bố."
        crumbs={[
          { href: "/cong-cu", label: "Bộ công cụ" },
          { href: "/cong-cu/an-danh-van-ban", label: "Ẩn danh văn bản" },
        ]}
      >
        <div className="tool-meta" style={{ marginTop: 24 }}>
          <span className="tag tag-ready">Tải về máy</span>
          <span className="tag">Dùng chung</span>
          <span className="tag">Hình sự</span>
          <span className="tag">Dân sự</span>
          <span className="tag">Hành chính</span>
        </div>
      </PageHead>

      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap tool-layout">
          <article className="prose">
            <h2>Tính năng</h2>
            <ul className="feature-list">
              <li>
                <b>Ẩn tên người</b>
                <span>Giữ họ, tên đệm; tên thay bằng chữ cái đầu (Nguyễn Văn Tuấn → Nguyễn Văn T), trùng chữ thì đánh số T, T1, T2. Chỗ gọi tắt thay theo đúng người đó.</span>
              </li>
              <li>
                <b>Giữ người tiến hành tố tụng</b>
                <span>Thẩm phán, Hội thẩm, Thư ký, Kiểm sát viên, Điều tra viên giữ nguyên tên (tắt được); luật sư bị ẩn (tắt được).</span>
              </li>
              <li>
                <b>Ẩn địa danh, che số giấy tờ</b>
                <span>Địa danh dưới cấp tỉnh thay bằng chữ cái đầu, tỉnh và tên cơ quan giữ nguyên. Che số CCCD, điện thoại, tài khoản, email, tên công ty, cửa hàng.</span>
              </li>
              <li>
                <b>Rà trước khi lưu</b>
                <span>Xem danh sách và bản xem trước: bỏ chọn chỗ nhầm, sửa chữ thay, thêm chỗ app chưa nhận ra, đánh dấu tên luôn giữ.</span>
              </li>
              <li>
                <b>Giữ nguyên định dạng</b>
                <span>Lưu thành file mới, giữ phông chữ, định dạng, bảng; xóa tên tác giả trong file. File gốc không bị sửa.</span>
              </li>
              <li>
                <b>Chạy hoàn toàn trên máy</b>
                <span>Nhận diện bằng quy tắc, không dùng AI, không gửi văn bản đi đâu.</span>
              </li>
            </ul>

            <Fold title="Cách dùng">
              <ol>
                <li>Tải app ở khung bên cạnh, giải nén cả thư mục rồi bấm đúp file <strong>Ẩn danh văn bản.exe</strong>.</li>
                <li>Lần đầu mở app, đăng nhập bằng tài khoản đã được duyệt hoặc dán mã kích hoạt.</li>
                <li>Chọn file Word .docx, .doc hoặc PDF (bản án, cáo trạng, kết luận điều tra...), rà danh sách bên trái và phần xem trước bên phải.</li>
                <li>
                  Bấm <strong>Ẩn danh toàn bộ, lưu file mới</strong>. App báo nếu còn sót tên gốc.
                </li>
              </ol>
              <p>
                App tự kiểm tra bản mới; bấm <strong>Cập nhật app</strong> để cài.
              </p>
            </Fold>

            <Fold title="Dịch ngược danh tính (từ bản 1.2.0)">
              <p>
                Ẩn danh hồ sơ, đưa bản đã ẩn lên AI phân tích, rồi đưa báo cáo của AI vào nút <strong>Dịch ngược danh tính</strong> để
                trả tên thật. Khi lưu bản ẩn danh, app ghi bảng tra (chữ ẩn → tên thật) ngay trên máy, không đưa vào file Word. App tự
                chọn bảng khớp nhất, chỗ chắc chắn tự chọn, chỗ nghi ngờ để bạn chọn tay. Chỉ dịch ngược được file ẩn bằng bản 1.2.0 trở
                lên; AI viết sai mã hoặc đổi cách gọi (&quot;bị can thứ nhất&quot;) thì app không nhận ra. File sau dịch ngược có tên thật:
                không đưa lên AI.
              </p>
            </Fold>

            <Fold title="Lưu ý khi sử dụng">
              <p>
                App nhận diện theo quy tắc nên <strong>vẫn có thể sót hoặc nhầm</strong>: luôn đọc lại file kết quả trước khi gửi
                đi. Chữ trong ảnh (ảnh CCCD, chữ ký) không được ẩn. File .doc cần máy có Microsoft Word. PDF chỉ lấy được chữ (không giữ bảng, in đậm) và kết quả lưu thành .docx; PDF scan thì chuyển chữ trước bằng app Chuyển PDF sang Word.
              </p>
            </Fold>
          </article>

          <aside className="aside">
            <DownloadPanel slug="an-danh-van-ban" initial={release} />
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
