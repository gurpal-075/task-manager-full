
import mongoose from "mongoose";

const schema = new mongoose.Schema({
  title: String,
  description: String,
  status: String,
  priority: String,
  dueDate: Date,
  documents: [String]
}, { timestamps: true });

export default mongoose.model("Task", schema);
