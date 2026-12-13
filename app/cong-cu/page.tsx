import type { Metadata } from "next";
import { ToolsView } from "@/components/ToolsBrowser";
import { latestRelease } from "@/lib/release";

export const metadata: Metadata = { title: "Bộ công cụ" };

export default async function ToolsPage() {
  return <ToolsView bundle={await latestRelease("bo-cong-cu")} />;
}
