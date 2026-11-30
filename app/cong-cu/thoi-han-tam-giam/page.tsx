import type { Metadata } from "next";
import { DetentionCalc } from "@/components/DetentionCalc";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = {
  title: "Tính thời hạn tạm giam",
  description:
    "Tính ngày kết thúc và số ngày tạm giam, trừ ngày tạm giữ, ra câu ghi vào lệnh tạm giam. Chạy ngay trên trình duyệt.",
};

export default function ThoiHanTamGiamPage() {
  return (
    <>
      <PageHead
        title="Tính thời hạn tạm giam"
        image="/anh/cong-cu/thoi-han-tam-giam.jpg"
        imagePos="center 45%"
        lead="Tính ngày kết thúc hoặc số ngày tạm giam, trừ ngày tạm giữ, ra sẵn câu ghi vào lệnh. Tính ngay trên trình duyệt, không gửi dữ liệu đi đâu."
        crumbs={[
          { href: "/cong-cu", label: "Công cụ" },
          { href: "/cong-cu/thoi-han-tam-giam", label: "Tính thời hạn tạm giam" },
        ]}
      />
      <section className="section" style={{ paddingTop: 32 }}>
        <div className="wrap">
          <DetentionCalc />

          <div className="prose tg-law">
            <h2>Cách tính</h2>
            <ul>
              <li>
                Thời hạn tạm giam tính theo tháng thì <strong>01 tháng = 30 ngày</strong>; thời hạn hết vào ngày ghi
                trong lệnh và <strong>không lùi</strong> sang ngày làm việc khi rơi vào ngày nghỉ (Điều 134 Bộ luật Tố
                tụng hình sự).
              </li>
              <li>
                Ngày bắt đầu được tính là ngày thứ nhất: ngày kết thúc = ngày bắt đầu + số ngày − 1.
              </li>
              <li>Thời gian tạm giữ được trừ vào thời hạn tạm giam, 01 ngày tạm giữ trừ 01 ngày tạm giam.</li>
              <li>
                Cơ quan điều tra đề nghị gia hạn tạm giam chậm nhất <strong>10 ngày</strong> trước khi hết hạn (Điều 173
                Bộ luật Tố tụng hình sự).
              </li>
            </ul>
            <h2>Mục theo dõi bị can</h2>
            <p>
              Giống thẻ &quot;Theo dõi bị can&quot; của app tải về: danh sách lưu ngay trong trình duyệt của máy đang dùng,{" "}
              <strong>không gửi lên máy chủ</strong>. Danh sách <strong>riêng tư cho từng tài khoản</strong>: phải đăng nhập
              mới thấy, tài khoản khác trên cùng máy không xem được, đăng xuất là ẩn. Sang máy khác thì
              dùng <strong>Xuất file sao lưu</strong> và <strong>Nhập file</strong>. Nên ghi họ tên viết tắt hoặc mã hồ sơ.
            </p>
            <p>
              Ví dụ: lệnh tạm giam từ 03/07/2026, tội rất nghiêm trọng (04 tháng), đã tạm giữ 09 ngày → tạm giam 03
              tháng 21 ngày, đến hết ngày 21/10/2026.
            </p>
            <p>
              Căn cứ: Bộ luật Tố tụng hình sự, văn bản hợp nhất số 104/VBHN-VPQH. Kết quả để tham khảo; đối chiếu hồ
              sơ vụ án trước khi ký, phê chuẩn.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
