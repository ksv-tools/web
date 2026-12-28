"use client";

import { useEffect, useState } from "react";
import { LOCAL_RELEASES, type Release, downloadUrl, formatSize, latestRelease } from "@/lib/release";
import Link from "next/link";
import { logDownload, useAuth } from "./Auth";
import { Icon } from "./Icon";

/**
 * Khung tải app: ai cũng tải được; khóa nằm trong app (mở lần đầu phải kích hoạt bằng tài khoản đã được duyệt).
 * Người đang đăng nhập tải thì ghi thêm một lượt tải.
 * `initial` là thông tin bản cài lúc dựng web; trình duyệt lấy lại bản mới nhất khi mở trang.
 */
export function DownloadPanel({ slug, initial }: { slug: string; initial: Release | null }) {
  const { user, approved } = useAuth();
  const [release, setRelease] = useState(initial);
  const url = downloadUrl(slug);
  const kichHoat = LOCAL_RELEASES[slug]?.kichHoat ?? true;

  useEffect(() => {
    latestRelease(slug).then((r) => r && setRelease(r));
  }, [slug]);

  const date = release ? new Date(release.publishedAt).toLocaleDateString("vi-VN") : "";

  const action = !url ? (
    <p className="panel-msg">Chưa có bản cài.</p>
  ) : (
    <>
      <a href={url} className="btn btn-primary" onClick={() => user && logDownload(user, slug, release?.version ?? "")}>
        <Icon name="download" size={18} /> Tải về{release ? ` (${formatSize(release.size)})` : ""}
      </a>
      {!kichHoat ? (
        <p className="panel-msg">Giải nén cả thư mục rồi mở app, không cần kích hoạt.</p>
      ) : (
        <>
      <p className="panel-msg">Mở app lần đầu cần kích hoạt bằng tài khoản đã được duyệt, tối đa 2 máy mỗi tài khoản.</p>
      <p className="panel-msg">
        {!user ? (
          <>
            <Link href="/dang-nhap?tab=dang-ky&next=/tai-khoan" className="link">
              Tạo tài khoản
            </Link>
            {" · "}
            <Link href="/dang-nhap?next=/tai-khoan" className="link">
              Đăng nhập
            </Link>
          </>
        ) : approved ? (
          <Link href="/tai-khoan" className="link">
            Lấy mã kích hoạt
          </Link>
        ) : (
          <>
            Tài khoản <b>{user.email}</b> đang chờ duyệt. Được duyệt xong sẽ kích hoạt được app.
          </>
        )}
      </p>
        </>
      )}
    </>
  );

  return (
    <div className="panel panel-brand" id="tai-app">
      <h2>Tải app</h2>
      {release && (
        <dl className="kv" style={{ marginBottom: 20 }}>
          <dt>Phiên bản</dt>
          <dd>{release.version}</dd>
          <dt>Ngày phát hành</dt>
          <dd>{date}</dd>
          <dt>Dung lượng</dt>
          <dd>{formatSize(release.size)}</dd>
          <dt>Hệ điều hành</dt>
          <dd>Windows 10, 11</dd>
        </dl>
      )}
      {action}
    </div>
  );
}
