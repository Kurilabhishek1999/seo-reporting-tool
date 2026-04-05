import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  projectName: { type: String, required: true },
  domain: { type: String, required: true },
  clientName: { type: String },
  industry: { type: String },
  logo: { type: String }, // URL or base64
  primaryColor: { type: String, default: "#3525cd" },
}, { timestamps: true });

export default mongoose.models.Project || mongoose.model("Project", ProjectSchema);
