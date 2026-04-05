import dbConnect from "@/lib/db";
import Report from "@/models/Report";
import Project from "@/models/Project";
import { TrendingUp, ArrowDownRight, ArrowUpRight } from "lucide-react";
import ClientLineChart from "@/components/ReportEditor/ClientLineChart";

export default async function PublicReport({ params }: { params: { id: string } }) {
  await dbConnect();
  await Project.init();
  
  let report;
  try {
    report = await Report.findById(params.id).populate("projectId");
  } catch(e) {
    return <div className="p-8 text-center bg-surface h-screen">Invalid Report URL</div>;
  }

  if (!report) {
    return <div className="p-8 text-center bg-surface h-screen">Report not found</div>;
  }

  const project = report.projectId;
  const data = report.data || {};

  const trendData = [
    { name: "W1", traffic: Math.max(0, data.traffic * 0.8) },
    { name: "W2", traffic: Math.max(0, data.traffic * 0.9) },
    { name: "W3", traffic: Math.max(0, data.traffic * 0.95) },
    { name: "W4", traffic: data.traffic },
  ];

  return (
    <div className="min-h-screen bg-surface-container flex items-center py-8">
      <div className="max-w-4xl mx-auto" style={{ backgroundColor: "#ffffff" }}>
        <div className="bg-surface-container-lowest min-h-[1056px] w-[816px] mx-auto shadow-ambient relative p-12">
          <div style={{ backgroundColor: project.primaryColor }} className="absolute top-0 left-0 w-full h-2 rounded-t" />
          
          <header className="flex justify-between items-end mb-16 mt-4">
            <div>
              <h1 className="text-5xl font-bold tracking-tight text-on-surface mb-3" style={{ letterSpacing: "-0.04em" }}>{project.clientName || project.projectName}</h1>
              <p className="text-on-surface-variant uppercase tracking-widest text-sm font-semibold">{project.domain} &bull; {report.month}</p>
            </div>
            <div className="text-right">
              <h2 className="text-2xl font-medium" style={{ color: project.primaryColor }}>SEO Curator Report</h2>
              <p className="text-on-surface-variant mt-1 text-sm">Generated securely</p>
            </div>
          </header>

          <div className="grid grid-cols-3 gap-6 mb-16">
            <MetricCard label="Total Traffic" value={data.traffic?.toLocaleString() || "0"} trend="+12%" primaryColor={project.primaryColor} />
            <MetricCard label="Avg. Position" value={data.avgPosition || "0"} trend="-2" invertTrend primaryColor={project.primaryColor}/>
            <MetricCard label="Conversions" value={data.leads || "0"} trend="+5%" primaryColor={project.primaryColor}/>
          </div>

          <div className="mb-16 bg-surface-container-low rounded-2xl p-6">
            <h3 className="text-sm uppercase tracking-widest font-bold text-on-surface-variant mb-6">Traffic Trend</h3>
            <div className="h-64">
              <ClientLineChart data={trendData} primaryColor={project.primaryColor} />
            </div>
          </div>

          <div className="grid grid-cols-12 gap-12 mb-16">
            <div className="col-span-7">
              <h3 className="text-sm uppercase tracking-widest font-bold text-on-surface-variant mb-6 border-b border-surface-container pb-2">Top Keyword Movements</h3>
              <div className="space-y-4">
                {(data.keywords || []).map((kw: any, i: number) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="font-medium text-on-surface">{kw.keyword || "—"}</span>
                    <div className="flex gap-6 text-sm">
                      <span className="w-12 text-right tabular-nums text-on-surface-variant font-medium">#{kw.position}</span>
                      <span className={`w-12 text-right tabular-nums font-bold flex justify-end items-center ${kw.change > 0 ? "text-[green]" : kw.change < 0 ? "text-error" : "text-on-surface-variant"}`}>
                        {kw.change > 0 ? <ArrowUpRight className="w-3 h-3 mr-1"/> : kw.change < 0 ? <ArrowDownRight className="w-3 h-3 mr-1"/> : ""}
                        {Math.abs(kw.change) || "-"}
                      </span>
                    </div>
                  </div>
                ))}
                {(!data.keywords || data.keywords.length === 0) && <p className="text-sm text-on-surface-variant italic">No keyword data.</p>}
              </div>
            </div>
            
            <div className="col-span-5 relative">
              <div className="absolute top-0 -left-6 w-px h-full bg-surface-container" />
              <h3 className="text-sm uppercase tracking-widest font-bold text-on-surface-variant mb-6">Curator Insights</h3>
              <p className="text-on-surface leading-loose text-sm whitespace-pre-wrap">
                {data.insights || "No strategic insights added for this month."}
              </p>
            </div>
          </div>

          <div className="mb-12">
              <h3 className="text-sm uppercase tracking-widest font-bold text-on-surface-variant mb-6 border-b border-surface-container pb-2">Top Performing Pages</h3>
              <div className="w-full text-left bg-surface-container-low rounded-xl overflow-hidden">
                <div className="grid grid-cols-12 p-4 uppercase text-[10px] tracking-widest font-bold text-on-surface-variant border-b border-surface-container-high">
                    <div className="col-span-8">Page URL</div>
                    <div className="col-span-2 text-right">Clicks</div>
                    <div className="col-span-2 text-right">Impr.</div>
                </div>
                {(data.pages || []).map((page: any, i: number) => (
                  <div key={i} className="grid grid-cols-12 p-4 text-sm hover:bg-surface-container transition-colors">
                    <div className="col-span-8 font-medium truncate pr-4 text-on-surface">{page.url || "—"}</div>
                    <div className="col-span-2 text-right tabular-nums text-on-surface-variant">{page.clicks?.toLocaleString() || 0}</div>
                    <div className="col-span-2 text-right tabular-nums text-on-surface-variant">{page.impressions?.toLocaleString() || 0}</div>
                  </div>
                ))}
                {(!data.pages || data.pages.length === 0) && <div className="p-4 text-sm text-on-surface-variant italic">No page data.</div>}
              </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ label, value, trend, invertTrend = false, primaryColor }: any) {
  const isPositive = trend.startsWith("+");
  const isGood = invertTrend ? !isPositive : isPositive;
  return (
    <div className="bg-surface-container-low p-6 rounded-2xl">
      <h3 className="text-[11px] font-bold uppercase tracking-widest text-on-surface-variant mb-4">{label}</h3>
      <div className="flex items-end justify-between">
        <span className="text-4xl font-semibold tracking-tight text-on-surface" style={{ letterSpacing: "-0.04em"}}>{value}</span>
        <span className={`text-sm font-semibold flex items-center bg-surface-container-highest px-2 py-1 rounded-md ${isGood ? 'text-[green]' : 'text-error'}`}>
          {isGood ? <TrendingUp className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
          {trend}
        </span>
      </div>
    </div>
  );
}
