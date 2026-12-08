import { FeedbackBar } from "@/components/Feedback";

/** Mọi trang công cụ con có thêm dải "Góp ý" ở cuối trang. */
export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <FeedbackBar />
    </>
  );
}
