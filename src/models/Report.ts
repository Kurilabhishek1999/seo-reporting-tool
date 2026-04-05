import mongoose from "mongoose";

const KeywordSchema = new mongoose.Schema({
  keyword: String,
  position: Number,
  change: Number,
  volume: Number,
});

const PageSchema = new mongoose.Schema({
  url: String,
  clicks: Number,
  impressions: Number,
});

const ReportDataSchema = new mongoose.Schema({
  traffic: { type: Number, default: 0 },
  clicks: { type: Number, default: 0 },
  impressions: { type: Number, default: 0 },
  ctr: { type: Number, default: 0 },
  avgPosition: { type: Number, default: 0 },
  leads: { type: Number, default: 0 },
  revenue: { type: Number, default: 0 },
  keywords: [KeywordSchema],
  pages: [PageSchema],
  insights: { type: String, default: "" },
});

const ReportSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  month: { type: String, required: true },
  status: { type: String, enum: ["draft", "completed"], default: "draft" },
  data: { type: ReportDataSchema, default: () => ({}) }
}, { timestamps: true });

export default mongoose.models.Report || mongoose.model("Report", ReportSchema);
