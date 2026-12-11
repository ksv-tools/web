import Link from "next/link";
import { withBase } from "@/lib/config";
import { areaName, toolImage, type Tool } from "@/lib/tools";
import { Icon } from "./Icon";
import { ToolViews } from "./Views";

export function ToolCard({ tool }: { tool: Tool }) {
  const ready = tool.status === "ready";
  const body = (
    <>
      <div className="tool-thumb">
        <img src={withBase(toolImage(tool))} alt="" loading="lazy" width={800} height={500} />
        <span className={`tool-badge ${ready ? "is-ready" : ""}`}>
          {ready ? { desktop: "Tải về máy", web: "Dùng ngay", both: "Tải về · Dùng ngay" }[tool.kind] : "Sắp có"}
        </span>
      </div>
      <div className="tool-body">
        <h3 className="tool-name">{tool.name}</h3>
        <p className="tool-short">{tool.short}</p>
        <div className="tool-foot">
          <span className="tool-areas">{tool.areas.slice(0, 2).map(areaName).join(" · ")}</span>
          {ready && (
            <span className="tool-foot-end">
              <ToolViews slug={tool.slug} />
              <Icon name="arrow" size={18} />
            </span>
          )}
        </div>
      </div>
    </>
  );
  if (!ready) return <div className="tool-card is-soon">{body}</div>;
  return (
    <Link href={`/cong-cu/${tool.slug}`} className="tool-card">
      {body}
    </Link>
  );
}
