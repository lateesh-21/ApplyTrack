import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
console.log("Mongo URI loaded:", !!process.env.MONGO_URI);
const uri = process.env.MONGO_URI;

console.log("Username exists:", /^mongodb\+srv:\/\/[^:]+:/.test(uri));
console.log("Cluster host:", uri.split("@")[1]?.split("/")[0]);
console.log("Database:", uri.split("@")[1]?.split("/")[1]?.split("?")[0]);
const app = express();

app.use(cors());
app.use(express.json());

const applicationSchema = new mongoose.Schema({
  company: { type: String, required: true, trim: true },
  role: { type: String, required: true, trim: true },
  status: {
    type: String,
    enum: ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"],
    default: "Applied"
  },
  appliedDate: { type: String, default: () => new Date().toISOString().slice(0, 10) },
  notes: { type: String, default: "" }
}, { timestamps: true });

const Application = mongoose.model("Application", applicationSchema);

app.get("/", (req, res) => {
  res.json({ message: "ApplyTrack API is running!" });
});

app.get("/api/applications", async (req, res) => {
  try {
    const applications = await Application.find().sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post("/api/applications", async (req, res) => {
  try {
    const application = await Application.create(req.body);
    res.status(201).json(application);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.put("/api/applications/:id", async (req, res) => {
  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!application) return res.status(404).json({ message: "Application not found" });
    res.json(application);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.delete("/api/applications/:id", async (req, res) => {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) return res.status(404).json({ message: "Application not found" });
    res.json({ message: "Application deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");
    app.listen(PORT, () => {
      console.log(`ApplyTrack API running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });