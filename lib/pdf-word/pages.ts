/**
 * Mở PDF scan hoặc ảnh ngay trong trình duyệt (pdf.js), chia thành các phần để đọc — giống app (core/pages.py):
 * trang khổ A3 nằm ngang (hai trang A4 cạnh nhau) chia đôi, nửa nào trắng thì bỏ qua. File không rời khỏi máy.
 */

import { withBase } from "@/lib/config";

const A3_RATIO: [number, number] = [1.3, 1.55];
const BLANK_INK = 0.0025; // ít mực hơn tỉ lệ này thì coi là trắng
const DARK = 160;
// Đo mực trên ảnh 1000 điểm ảnh: ở 400 điểm, chữ in nhỏ trên bản scan độ phân giải cao nhòe thành xám, trang đầy chữ bị coi là trắng.
const INK_SIDE = 1000;
const MARGIN = 0.05;

export type Side = "full" | "left" | "right";

export type Part = {
  id: string;
  label: string;
  side: Side;
  blank: boolean;
  /** Vẽ phần này ra canvas với cạnh dài `longSide` điểm ảnh. */
  render: (longSide: number) => Promise<HTMLCanvasElement>;
};

type Source = { width: number; height: number; draw: (canvas: HTMLCanvasElement, scale: number) => Promise<void> };

let pdfjsPromise: Promise<typeof import("pdfjs-dist")> | null = null;
function pdfjs() {
  pdfjsPromise ??= import("pdfjs-dist").then((m) => {
    m.GlobalWorkerOptions.workerSrc = withBase("/pdfjs/pdf.worker.min.mjs");
    return m;
  });
  return pdfjsPromise;
}

async function pdfSources(file: File): Promise<Source[]> {
  const lib = await pdfjs();
  let doc;
  try {
    doc = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  } catch (e) {
    const msg = (e as Error).name === "PasswordException" ? "có mật khẩu, hãy bỏ mật khẩu trước" : "bị hỏng, không mở được";
    throw new Error(`File ${file.name} ${msg}.`);
  }
  const out: Source[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const vp = page.getViewport({ scale: 1 });
    out.push({
      width: vp.width,
      height: vp.height,
      draw: async (canvas, scale) => {
        const v = page.getViewport({ scale });
        canvas.width = Math.ceil(v.width);
        canvas.height = Math.ceil(v.height);
        const ctx = canvas.getContext("2d")!;
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport: v, canvas }).promise;
      },
    });
  }
  return out;
}

async function imageSource(file: File): Promise<Source> {
  let bmp: ImageBitmap;
  try {
    bmp = await createImageBitmap(file);
  } catch {
    throw new Error(`Không mở được ảnh ${file.name}.`);
  }
  return {
    width: bmp.width,
    height: bmp.height,
    draw: async (canvas, scale) => {
      canvas.width = Math.ceil(bmp.width * scale);
      canvas.height = Math.ceil(bmp.height * scale);
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    },
  };
}

/** Vẽ một nửa (hoặc cả) trang ra canvas mới với cạnh dài `longSide`. */
async function renderSide(src: Source, side: Side, longSide: number): Promise<HTMLCanvasElement> {
  const w = side === "full" ? src.width : src.width / 2;
  const scale = longSide / Math.max(w, src.height);
  const full = document.createElement("canvas");
  await src.draw(full, scale);
  if (side === "full") return full;
  const half = document.createElement("canvas");
  half.width = Math.floor(full.width / 2);
  half.height = full.height;
  half.getContext("2d")!.drawImage(full, side === "left" ? 0 : full.width - half.width, 0, half.width, half.height, 0, 0, half.width, half.height);
  return half;
}

function inkRatio(canvas: HTMLCanvasElement): number {
  const { width: w, height: h } = canvas;
  const data = canvas.getContext("2d")!.getImageData(0, 0, w, h).data;
  const mx = Math.floor(w * MARGIN);
  const my = Math.floor(h * MARGIN);
  let ink = 0;
  for (let y = my; y < h - my; y++) {
    for (let x = mx; x < w - mx; x++) {
      const i = (y * w + x) * 4;
      if ((data[i] + data[i + 1] + data[i + 2]) / 3 < DARK) ink++;
    }
  }
  return ink / Math.max(1, (w - 2 * mx) * (h - 2 * my));
}

export function isImage(file: File): boolean {
  return /^image\//.test(file.type) || /\.(jpe?g|png|bmp|webp|gif)$/i.test(file.name);
}

/** Các phần để đọc của danh sách file (theo thứ tự đã chọn). */
export async function openFiles(files: File[], onProgress?: (done: number, total: number) => void): Promise<Part[]> {
  const sources: Source[] = [];
  for (const f of files) {
    if (isImage(f)) sources.push(await imageSource(f));
    else if (/\.pdf$/i.test(f.name) || f.type === "application/pdf") sources.push(...(await pdfSources(f)));
    else throw new Error(`${f.name} không phải file PDF hoặc ảnh.`);
  }
  const parts: Part[] = [];
  for (let i = 0; i < sources.length; i++) {
    const src = sources[i];
    const ratio = src.width / src.height;
    const sides: Side[] = ratio >= A3_RATIO[0] && ratio <= A3_RATIO[1] ? ["left", "right"] : ["full"];
    for (const side of sides) {
      const small = await renderSide(src, side, INK_SIDE);
      const n = i + 1;
      parts.push({
        id: `${n}-${side}`,
        label: side === "left" ? `Trang ${n} - nửa trái` : side === "right" ? `Trang ${n} - nửa phải` : `Trang ${n}`,
        side,
        blank: inkRatio(small) < BLANK_INK,
        render: (longSide) => renderSide(src, side, longSide),
      });
    }
    onProgress?.(i + 1, sources.length);
  }
  return parts;
}

export async function toJpegBase64(canvas: HTMLCanvasElement, quality = 0.85): Promise<string> {
  const url = canvas.toDataURL("image/jpeg", quality);
  return url.slice(url.indexOf(",") + 1);
}
