import type { Metadata } from "next";
import { Fold } from "@/components/Fold";
import Link from "next/link";
import { DownloadPanel } from "@/components/DownloadPanel";
import { PageHead } from "@/components/PageHead";
import { latestRelease } from "@/lib/release";

export const metadata: Metadata = {
  title: "Tách hồ sơ scan",
  description: "Chia file PDF scan nhiều tài liệu thành từng văn bản, đặt tên theo tiêu đề, xếp theo ngày, lập mục lục.",
};

export default async function TachHoSoPage() {
  const release = await latestRelease("tach-ho-so");

  return (
    <>
      <PageHead
        title="Tách hồ sơ scan"
        image="/anh/cong-cu.jpg"
        lead="Thả file PDF scan, nhấn Tách — app chia thành từng văn bản, đặt tên và lập mục lục."
        crumbs={[
          { href: "/cong-cu", label: "Bộ công cụ" },
          { href: "/cong-cu/tach-ho-so", label: "Tách hồ sơ scan" },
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
                <b>Tự chia tài liệu</b>
                <span>Nhận trang đầu của từng văn bản trong tập scan và cắt thành file riêng, giữ nguyên trang gốc.</span>
              </li>
              <li>
                <b>Đặt tên theo tiêu đề</b>
                <span>Tên file theo tiêu đề và ngày trên văn bản; lời khai có họ tên người khai, quyết định, lệnh tố tụng có họ tên bị can.</span>
              </li>
              <li>
                <b>Xếp theo thời gian</b>
                <span>Tên file bắt đầu bằng chữ để dễ tìm; thứ tự theo ngày ghi ở mục lục. Trùng tên trong cùng ngày thì thêm (1), (2), (3).</span>
              </li>
              <li>
                <b>Lập mục lục</b>
                <span>Xuất kèm file mục lục Excel và file nén toàn bộ kết quả.</span>
              </li>
              <li>
                <b>Xử lý bản scan khó</b>
                <span>Bỏ trang trắng, xoay trang ngược, chia bản scan A3 hai mặt thành trang A4.</span>
              </li>
              <li>
                <b>Tách nhiều file một lúc</b>
                <span>Kéo thả nhiều file PDF, app tách lần lượt, mỗi file một thư mục kết quả.</span>
              </li>
            </ul>

            <Fold title="Cách dùng">
              <ol>
                <li>Tải app ở khung bên cạnh, bấm đúp file <strong>TachHoSo.exe</strong>. Không cần cài đặt.</li>
                <li>Kéo file PDF scan vào cửa sổ app, nhấn <strong>Tách</strong>. Mỗi trang mất khoảng 3 giây.</li>
                <li>Có ảnh chụp tài liệu (JPG, PNG) thì chọn ngay ở trang đầu: app chuyển sang phần Cắt nền ảnh để nắn và lưu thành PDF.</li>
                <li>
                  Xem bảng kết quả: <strong>ô vàng</strong> là chỗ app chưa chắc chắn, gõ để sửa hoặc nhấn <em>Đúng rồi</em>.
                </li>
                <li>
                  Chia sai trang thì mở <strong>Chia trang</strong>, bấm cây kéo giữa hai trang để cắt hoặc gộp, rồi tách lại.
                </li>
              </ol>
              <p>
                App tự kiểm tra bản mới trong <strong>Cài đặt → Cập nhật app</strong>; cài đặt và kết quả cũ được giữ nguyên.
              </p>
            </Fold>

            <Fold title="Lưu ý khi sử dụng">
              <p>
                App xử lý hồ sơ <strong>ngay trên máy tính của bạn</strong>; trang web này không nhận hay lưu file hồ sơ.
                Một số chức năng nâng cao là tùy chọn, mặc định tắt và chỉ hoạt động khi bạn tự cài đặt. Khi dùng với hồ sơ
                thật, hãy tuân thủ quy định về bảo mật của đơn vị.
              </p>
            </Fold>
          </article>

          <aside className="aside">
            <DownloadPanel slug="tach-ho-so" initial={release} />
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
