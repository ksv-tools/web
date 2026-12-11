import Link from "next/link";
import { SITE_NAME, withBase } from "@/lib/config";

/** Logo: huy hiệu ngành Kiểm sát (giữ nguyên, không vẽ lại) + gạch vàng + tên trang hai dòng. */
export function Logo() {
  return (
    <Link href="/" className="logo" aria-label={`${SITE_NAME}, về trang chủ`}>
      <img className="logo-mark" src={withBase("/anh/huy-hieu-kiem-sat-nho.webp")} alt="" width={44} height={45} />
      <span className="logo-bar" aria-hidden="true" />
      <span className="logo-words">
        <span className="logo-text">{SITE_NAME}</span>
        <span className="logo-sub">Tiện ích số cho Kiểm sát viên</span>
      </span>
    </Link>
  );
}
