import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
  company: { type: String, required: true, trim: true, maxlength: 80 },
  role: { type: String, required: true, trim: true, maxlength: 100 },
  location: { type: String, trim: true, maxlength: 100, default: "" },
  jobType: {
    type: String,
    enum: ["Full-time", "Internship", "Part-time", "Contract"],
    default: "Full-time"
  },
  status: {
    type: String,
    enum: ["Applied", "Interview", "Offer", "Rejected"],
    default: "Applied"
  },
  appliedDate: { type: Date, default: Date.now },
  jobUrl: { type: String, trim: true, default: "" },
  notes: { type: String, trim: true, maxlength: 1000, default: "" }
}, { timestamps: true });

export default mongoose.model("Application", applicationSchema);
