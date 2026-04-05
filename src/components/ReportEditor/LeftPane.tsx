import { useReportStore } from "@/store/useReportStore";
import { Plus, Trash2, CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";

export default function LeftPane({ saveStatus }: { saveStatus: string }) {
  const { report, updateData, addKeyword, updateKeyword, removeKeyword, addPage, updatePage, removePage } = useReportStore();
  const data = report?.data || {};

  return (
    <div className="p-6 space-y-8">
      <div className="flex justify-between items-center bg-surface-container-highest p-3 rounded-xl sticky top-0 z-10 shadow-sm backdrop-blur-md bg-opacity-80">
        <Link href={`/projects/${report.projectId?._id}`} className="text-sm font-medium text-primary hover:underline">
          &larr; Back
        </Link>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide">
          {saveStatus === "saving" ? <><Loader2 className="w-3 h-3 animate-spin"/> Saving...</> : 
           saveStatus === "error" ? <span className="text-error">Error saving</span> : 
           <><CheckCircle2 className="w-3 h-3 text-primary"/> Saved</>}
        </div>
      </div>

      <section>
        <h2 className="text-xs uppercase tracking-widest text-on-surface-variant font-bold mb-4">Core Metrics</h2>
        <div className="grid grid-cols-2 gap-4">
          <InputGroup label="Traffic" type="number" value={data.traffic} onChange={(v: string) => updateData("traffic", Number(v))} />
          <InputGroup label="Clicks" type="number" value={data.clicks} onChange={(v: string) => updateData("clicks", Number(v))} />
          <InputGroup label="Impressions" type="number" value={data.impressions} onChange={(v: string) => updateData("impressions", Number(v))} />
          <InputGroup label="CTR (%)" type="number" value={data.ctr} onChange={(v: string) => updateData("ctr", Number(v))} />
          <InputGroup label="Avg Position" type="number" value={data.avgPosition} onChange={(v: string) => updateData("avgPosition", Number(v))} />
          <InputGroup label="Leads" type="number" value={data.leads} onChange={(v: string) => updateData("leads", Number(v))} />
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xs uppercase tracking-widest text-on-surface-variant font-bold">Top Keywords</h2>
          <button onClick={addKeyword} className="text-xs text-primary font-medium flex items-center gap-1 hover:underline"><Plus className="w-3 h-3"/> Add</button>
        </div>
        <div className="space-y-4">
          {(data.keywords || []).map((kw: any, i: number) => (
            <div key={i} className="bg-surface p-4 rounded-xl border border-surface-container shadow-sm space-y-3 relative group">
              <button onClick={() => removeKeyword(i)} className="absolute top-2 right-2 p-1 text-on-surface-variant hover:text-error opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-4 h-4"/></button>
              <InputGroup label="Keyword" value={kw.keyword} onChange={(v: string) => updateKeyword(i, "keyword", v)} />
              <div className="grid grid-cols-3 gap-2">
                <InputGroup label="Pos" type="number" value={kw.position} onChange={(v: string) => updateKeyword(i, "position", Number(v))} />
                <InputGroup label="Chg" type="number" value={kw.change} onChange={(v: string) => updateKeyword(i, "change", Number(v))} />
                <InputGroup label="Vol" type="number" value={kw.volume} onChange={(v: string) => updateKeyword(i, "volume", Number(v))} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xs uppercase tracking-widest text-on-surface-variant font-bold">Top Pages</h2>
          <button onClick={addPage} className="text-xs text-primary font-medium flex items-center gap-1 hover:underline"><Plus className="w-3 h-3"/> Add</button>
        </div>
        <div className="space-y-4">
          {(data.pages || []).map((pg: any, i: number) => (
            <div key={i} className="bg-surface p-4 rounded-xl border border-surface-container shadow-sm space-y-3 relative group">
              <button onClick={() => removePage(i)} className="absolute top-2 right-2 p-1 text-on-surface-variant hover:text-error opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-4 h-4"/></button>
              <InputGroup label="URL (Path)" value={pg.url} onChange={(v: string) => updatePage(i, "url", v)} />
              <div className="grid grid-cols-2 gap-2">
                <InputGroup label="Clicks" type="number" value={pg.clicks} onChange={(v: string) => updatePage(i, "clicks", Number(v))} />
                <InputGroup label="Impr." type="number" value={pg.impressions} onChange={(v: string) => updatePage(i, "impressions", Number(v))} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xs uppercase tracking-widest text-on-surface-variant font-bold mb-4">Curator Insights</h2>
        <textarea 
          className="w-full h-32 px-4 py-3 rounded-xl bg-surface text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary/20 border border-surface-container resize-none"
          placeholder="Enter your strategic insights..."
          value={data.insights || ""}
          onChange={e => updateData("insights", e.target.value)}
        />
      </section>
    </div>
  );
}

function InputGroup({ label, type = "text", value, onChange }: any) {
  return (
    <div>
      <label className="block text-[10px] font-bold text-on-surface-variant mb-1 uppercase tracking-wider">{label}</label>
      <input 
        type={type} 
        value={value} 
        onChange={e => onChange(e.target.value)} 
        className="w-full px-3 py-2 text-sm rounded-lg bg-surface text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 border border-surface-container" 
      />
    </div>
  );
}
