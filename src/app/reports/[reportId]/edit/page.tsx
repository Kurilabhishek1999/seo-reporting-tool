"use client";

import { useEffect, useState, useCallback } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useReportStore } from "@/store/useReportStore";
import LeftPane from "@/components/ReportEditor/LeftPane";
import RightPane from "@/components/ReportEditor/RightPane";
import { Loader2 } from "lucide-react";
import { useDebounce } from "@/hooks/useDebounce";

export default function ReportEditor({ params }: { params: { reportId: string } }) {
  const { status } = useSession();
  const router = useRouter();
  const { report, setReport } = useReportStore();
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<"saved" | "saving" | "error">("saved");

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    else if (status === "authenticated") {
      fetch(`/api/reports/${params.reportId}`)
        .then(res => res.json())
        .then(data => {
          setReport(data);
          setLoading(false);
        })
        .catch(console.error);
    }
  }, [status, router, params.reportId, setReport]);

  const debouncedData = useDebounce(report?.data, 2000);

  useEffect(() => {
    if (!report || loading) return;
    const autoSave = async () => {
      setSaveStatus("saving");
      try {
        await fetch(`/api/reports/${params.reportId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ data: debouncedData })
        });
        setSaveStatus("saved");
      } catch (e) {
        setSaveStatus("error");
      }
    };
    if (debouncedData) autoSave();
  }, [debouncedData, params.reportId, loading]);

  if (loading || !report) {
    return <div className="flex h-screen items-center justify-center bg-surface"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      <div className="w-[380px] h-full flex-shrink-0 bg-surface-container-low border-r border-surface-container-high overflow-y-auto custom-scrollbar">
        <LeftPane saveStatus={saveStatus} />
      </div>

      <div className="flex-1 h-full overflow-y-auto bg-surface-container p-8 relative">
        <RightPane />
      </div>
    </div>
  );
}
