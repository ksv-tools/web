import type { Metadata } from "next";
import { ToolsView } from "@/components/ToolsBrowser";

export const metadata: Metadata = { title: "Bộ công cụ" };

export default function ToolsPage() {
  return <ToolsView />;
}
