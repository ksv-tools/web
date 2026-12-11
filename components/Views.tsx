"use client";

import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { TOOLS } from "@/lib/tools";
import { api } from "./Auth";
import { Icon } from "./Icon";

/**
 * Lượt truy cập web và lượt xem từng công cụ (action "luot-xem" trong google/ghi-luot-tai.gs).
 * Mỗi phiên trình duyệt (tab) tính 1 lượt truy cập và 1 lượt xem mỗi công cụ; số đọc được nhớ 5 phút để đỡ gọi máy chủ.
 */
type Counts = { site: number; tools: Record<string, number> };

const CACHE = "ksv_views";
let counts: Counts | null = null;
const listeners = new Set<() => void>();

function set(c: Counts) {
  counts = c;
  try {
    sessionStorage.setItem(CACHE, JSON.stringify({ t: Date.now(), c }));
  } catch {}
  listeners.forEach((l) => l());
}

function useCounts(): Counts | null {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => counts,
    () => null,
  );
}

function once(key: string): boolean {
  try {
    if (sessionStorage.getItem(key)) return false;
    sessionStorage.setItem(key, "1");
    return true;
  } catch {
    return false;
  }
}

async function track(path: string) {
  const slug = /^\/cong-cu\/([^/]+)/.exec(path)?.[1] ?? "";
  const tool = TOOLS.some((t) => t.slug === slug) && once("ksv_view:" + slug) ? slug : "";
  const visit = once("ksv_visit");
  if (!tool && !visit) {
    if (counts) return;
    try {
      const c = JSON.parse(sessionStorage.getItem(CACHE) ?? "null");
      if (c && Date.now() - c.t < 5 * 60e3) return set(c.c);
    } catch {}
  }
  const r = await api("luot-xem", { visit, tool });
  if (r.ok && typeof r.site === "number") set({ site: r.site, tools: (r.tools as Record<string, number>) ?? {} });
}

const fmt = (n: number) => n.toLocaleString("vi-VN");

/** Đặt ở chân trang: ghi lượt khi đổi trang và hiện tổng lượt truy cập. */
export function SiteViews() {
  const path = usePathname();
  const c = useCounts();
  useEffect(() => {
    void track(path);
  }, [path]);
  if (!c) return null;
  return (
    <span className="site-views">
      <Icon name="eye" size={15} />
      <span>Lượt truy cập:</span> <b>{fmt(c.site)}</b>
    </span>
  );
}

/** Số lượt xem trên thẻ công cụ. */
export function ToolViews({ slug }: { slug: string }) {
  const c = useCounts();
  if (!c) return null;
  return (
    <span className="tool-views" title="Lượt xem">
      <Icon name="eye" size={15} />
      <span>{fmt(c.tools[slug] ?? 0)}</span> <span>lượt xem</span>
    </span>
  );
}
