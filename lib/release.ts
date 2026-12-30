/** Bản cài của các app chạy trên máy, lấy từ GitHub Releases của kho bản cài. */

export type Release = {
  version: string;
  publishedAt: string;
  size: number;
};

/** Kho chứa bản cài của từng công cụ chạy trên máy. */
export const RELEASE_REPOS: Record<string, { repo: string; asset: string }> = {
  "tach-ho-so": { repo: "ksv-tools/tach-ho-so-ban-cai", asset: "TachHoSo.exe" },
  "so-do-ho-so": { repo: "ksv-tools/so-do-ho-so-ban-cai", asset: "XMindHoSo.exe" },
  "canh-sat-chinh-ta": { repo: "ksv-tools/canh-sat-chinh-ta-ban-cai", asset: "CanhSatChinhTa.zip" },
  "an-danh-van-ban": { repo: "ksv-tools/an-danh-van-ban-ban-cai", asset: "AnDanhVanBan.zip" },
  "chuyen-pdf-sang-word": { repo: "ksv-tools/chuyen-pdf-sang-word-ban-cai", asset: "ChuyenPDFSangWord.zip" },
  "thoi-han-tam-giam": { repo: "ksv-tools/tinh-thoi-han-ban-cai", asset: "TinhThoiHan.zip" },
  casewriter: { repo: "ksv-tools/casewriter-ban-cai", asset: "CaseWriter.zip" },
  "video-bao-cao": { repo: "ksv-tools/video-bao-cao-ban-cai", asset: "VideoBaoCao.zip" },
  "bo-cong-cu": { repo: "ksv-tools/ksvtools-ban-cai", asset: "KSVTools.zip" },
};

/**
 * App có bản cài để thẳng trên web (thư mục public/tai/<slug>/), không qua GitHub Releases.
 * File phải dưới 100 MB (giới hạn của GitHub). Phát hành bản mới: chép file đè lên, sửa version/ngày/dung lượng ở đây.
 */
export const LOCAL_RELEASES: Record<string, Release & { file: string; kichHoat: boolean }> = {
  "ks-thahs": {
    file: "/tai/ks-thahs/KS-THAHS.zip",
    version: "1.0",
    publishedAt: "2026-12-28T00:00:00Z",
    size: 65540895,
    kichHoat: false,
  },
};

/** Đường tải luôn trỏ tới bản mới nhất, không cần dựng lại web khi phát hành bản mới. */
export function downloadUrl(slug: string): string | null {
  const local = LOCAL_RELEASES[slug];
  if (local) return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${local.file}`;
  const src = RELEASE_REPOS[slug];
  return src ? `https://github.com/${src.repo}/releases/latest/download/${src.asset}` : null;
}

/** Thông tin bản mới nhất (phiên bản, ngày, dung lượng). Chạy được cả lúc dựng web lẫn trong trình duyệt. */
export async function latestRelease(slug: string): Promise<Release | null> {
  const local = LOCAL_RELEASES[slug];
  if (local) return { version: local.version, publishedAt: local.publishedAt, size: local.size };
  const src = RELEASE_REPOS[slug];
  if (!src) return null;
  try {
    const res = await fetch(`https://api.github.com/repos/${src.repo}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      tag_name: string;
      published_at: string;
      assets: { name: string; size: number }[];
    };
    const asset = data.assets.find((a) => a.name === src.asset);
    if (!asset) return null;
    return { version: data.tag_name.replace(/^v/, ""), publishedAt: data.published_at, size: asset.size };
  } catch {
    return null;
  }
}

export function formatSize(bytes: number): string {
  return `${(bytes / 1024 / 1024).toFixed(0)} MB`;
}
