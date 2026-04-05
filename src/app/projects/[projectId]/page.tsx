"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Plus, FileText, Loader2, ArrowRight } from "lucide-react";

export default function ProjectPage({ params }: { params: { projectId: string } }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [project, setProject] = useState<any>(null);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newMonth, setNewMonth] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    else if (status === "authenticated") fetchProjectData();
  }, [status, router, params.projectId]);

  const fetchProjectData = async () => {
    try {
      const [projRes, repRes] = await Promise.all([
        fetch(`/api/projects/${params.projectId}`),
        fetch(`/api/projects/${params.projectId}/reports`)
      ]);
      const projData = await projRes.json();
      const repData = await repRes.json();
      setProject(projData);
      setReports(repData);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateReport = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/projects/${params.projectId}/reports`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ month: newMonth })
      });
      const data = await res.json();
      if (res.ok) {
        router.push(`/reports/${data._id}/edit`);
      }
    } catch (e) {
      console.error(e);
    }
  };

  if (loading || status === "loading") {
    return <div className="flex h-screen items-center justify-center bg-surface"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  }

  if (!project) return <div>Project not found</div>;

  return (
    <div className="min-h-screen bg-surface p-8">
      <div className="max-w-5xl mx-auto space-y-12">
        <Link href="/dashboard" className="inline-flex items-center text-sm font-medium text-on-surface-variant hover:text-primary transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
        </Link>

        {/* Header */}
        <header className="flex justify-between items-end border-b-4 pb-8" style={{ borderColor: project.primaryColor }}>
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-on-surface mb-2">{project.projectName}</h1>
            <p className="text-on-surface-variant uppercase tracking-wide text-sm font-medium">{project.domain}</p>
          </div>
          <button 
            onClick={() => setShowModal(true)}
            className="px-6 py-3 rounded-xl bg-gradient-to-br from-primary to-primary-container text-white font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <Plus className="w-5 h-5" /> Create Report
          </button>
        </header>

        {/* Reports List */}
        <div className="bg-surface-container-lowest rounded-2xl shadow-ambient overflow-hidden">
          {reports.length === 0 ? (
            <div className="p-16 text-center text-on-surface-variant">
              <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No reports generated yet.</p>
            </div>
          ) : (
            <div className="divide-y divide-surface-container">
              {reports.map((report: any) => (
                <div key={report._id} className="p-6 flex items-center justify-between hover:bg-surface-container-low transition-colors group">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-primary">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-on-surface">{report.month} Report</h3>
                      <p className="text-sm text-on-surface-variant capitalize">Status: {report.status}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-on-surface-variant tabular-nums">
                      {new Date(report.createdAt).toLocaleDateString()}
                    </span>
                    <Link href={`/reports/${report._id}/edit`} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container hover:bg-primary/10 text-on-surface hover:text-primary transition-colors">
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/20 backdrop-blur-sm">
          <div className="bg-surface-container-lowest rounded-2xl p-8 w-full max-w-md shadow-ambient animate-in fade-in zoom-in-95 duration-200">
            <h2 className="text-2xl font-semibold text-on-surface mb-6">New SEO Report</h2>
            <form onSubmit={handleCreateReport} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-on-surface mb-2 uppercase tracking-wide">Reporting Month</label>
                <input required className="w-full px-4 py-3 rounded-xl bg-surface-container-low focus:bg-surface-container-lowest text-on-surface outline-none focus:ring-2 focus:ring-primary/20" value={newMonth} onChange={e => setNewMonth(e.target.value)} placeholder="e.g. March 2026" />
              </div>
              <div className="flex gap-3 mt-8">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl bg-surface-container-high text-on-surface font-medium hover:bg-outline-variant transition-colors">Cancel</button>
                <button type="submit" className="flex-1 py-3 rounded-xl bg-gradient-to-br from-primary to-primary-container text-white font-medium hover:opacity-90 transition-opacity">Continue</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
