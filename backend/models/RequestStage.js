import mongoose from "mongoose";

const requestStageSchema = new mongoose.Schema({
  requestId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Request"
  },
  department: String,
  order: Number,
  approved: {
    type: Boolean,
    default: false
  },
  actedBy: String,
  approvedAt: Date
});

export default mongoose.model("RequestStage", requestStageSchema);