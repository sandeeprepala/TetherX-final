import mongoose from "mongoose";

const stageSchema = new mongoose.Schema({
  department: String,
  order: Number
});

const workflowTemplateSchema = new mongoose.Schema({
  name: String,
  stages: [stageSchema]
});

export default mongoose.model("WorkflowTemplate", workflowTemplateSchema);