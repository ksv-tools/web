"use client";

import { useEffect, useRef } from "react";
import { useAuth } from "./Auth";

/**
 * Nút kéo vào thanh dấu trang của trình duyệt: mở trang văn bản mới ở nvks rồi bấm dấu trang để tải về
 * các văn bản web chưa có. Dấu trang chỉ nạp /nvks-dau-trang.js từ web này, nên sau này sửa mã không cần kéo lại.
 * (React chặn href dạng javascript: nên gán trực tiếp vào thẻ a.)
 */
export function AdminNvks() {
  const { user } = useAuth();
  const link = useRef<HTMLAnchorElement>(null);
  const shown = !!user?.admin;

  useEffect(() => {
    if (!shown || !link.current) return;
    const src = `${location.origin}/nvks-dau-trang.js?v=`;
    link.current.setAttribute(
      "href",
      `javascript:(function(){var s=document.createElement('script');s.src='${src}'+Date.now();document.body.appendChild(s);})();`,
    );
  }, [shown]);

  if (!shown) return null;
  return (
    <div className="panel" style={{ marginBottom: 20 }}>
      <h2>Tải văn bản mới từ nvks</h2>
      <p className="muted" style={{ marginBottom: 12 }}>
        <b>Một lần:</b> kéo nút bên dưới lên thanh dấu trang của trình duyệt (Ctrl+Shift+B để hiện thanh).
      </p>
      <p style={{ marginBottom: 12 }}>
        <a
          ref={link}
          href="#"
          onClick={(e) => {
            e.preventDefault();
            alert("Đừng bấm ở đây: hãy kéo nút này lên thanh dấu trang, rồi bấm nó khi đang mở trang nvks.");
          }}
          draggable
          className="btn"
          style={{ cursor: "grab" }}
        >
          ⬇ KSV – Tải văn bản mới
        </a>
      </p>
      <ol className="muted" style={{ paddingLeft: 20, lineHeight: 1.7 }}>
        <li>Mở trang Văn bản mới của nvks (có thể chọn lọc “7 ngày”), bấm dấu trang vừa tạo.</li>
        <li>Bảng hiện các văn bản web chưa có (mục đã có tự ẩn). Bỏ tick mục không cần, bấm “Tải các mục đã chọn”.</li>
        <li>
          Khi muốn đăng lên web: bấm đúp <code>scripts\Dang-van-ban.bat</code> trên máy chính. Thông báo rút kinh nghiệm,
          liên ngành sẽ vào vùng nội bộ; việc khác tự phân loại, mục chưa chắc ghi “Chưa phân loại” để bạn duyệt sau.
        </li>
      </ol>
    </div>
  );
}
