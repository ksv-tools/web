import { CopyButton } from "./CopyButton";
import { AUTHOR, DONATE, withBase } from "@/lib/config";

/** Thông tin chuyển khoản ủng hộ (mã QR + số tài khoản). Ẩn sau nút bấm ở trang Giới thiệu. */
export function DonateBox() {
  if (!DONATE.account) return <p className="muted">Thông tin ủng hộ đang được cập nhật.</p>;
  return (
    <div className="donate">
      <div className="donate-qr">
        <span className="donate-tag">Quét mã VietQR · Napas 247</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={withBase(DONATE.qr)} alt="Mã QR chuyển khoản ủng hộ" width={600} height={600} loading="lazy" />
        <p className="muted">Dùng được với mọi app ngân hàng và ví điện tử.</p>
      </div>

      <div className="donate-info">
        <h3>Thông tin chuyển khoản</h3>
        <dl>
          <div>
            <dt>Ngân hàng</dt>
            <dd>
              {DONATE.bankName}
              {DONATE.bankShort && <span className="donate-badge">{DONATE.bankShort}</span>}
            </dd>
          </div>
          <div className="is-main">
            <dt>Số tài khoản</dt>
            <dd>
              <span className="donate-acc">{DONATE.account}</span>
              <CopyButton text={DONATE.account} />
            </dd>
          </div>
          <div>
            <dt>Chủ tài khoản</dt>
            <dd className="donate-holder">{DONATE.holder}</dd>
          </div>
          <div>
            <dt>Nội dung chuyển khoản (gợi ý)</dt>
            <dd>
              <code>{DONATE.note}</code>
              <CopyButton text={DONATE.note} />
            </dd>
          </div>
        </dl>
        <p className="donate-thanks">
          Cảm ơn anh chị đã đồng hành. Mọi sự ủng hộ giúp {AUTHOR} duy trì trang và làm thêm công cụ mới cho đồng nghiệp.
        </p>
      </div>
    </div>
  );
}
