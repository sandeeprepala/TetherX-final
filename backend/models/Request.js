import mongoose from "mongoose";

const requestSchema = new mongoose.Schema({
  patientName: String,
  workflowType: String,
  currentStageIndex: {
    type: Number,
    default: 1
  },
  status: {
    type: String,
    default: "Pending"
  }
}, { timestamps: true });

export default mongoose.model("Request", requestSchema);