import mongoose from "mongoose";

const staffSchema = new mongoose.Schema({
  name: String,
  phone: String,
  role: {
    type: String,
    enum: ["Billing", "Lab", "Pharmacy", "Insurance", "Admin"],
    required: true
  },
  password: String
}, { timestamps: true });

export default mongoose.model("Staff", staffSchema);