import mongoose from "mongoose";

const memberSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  plan: {
    type: String,
    enum: ["Monthly", "Quarterly", "Annual"],
    required: true,
  },
  startDate: {
    type: Date,
    required: true,
  },
  expiryDate: {
    type: Date,
    required: true,
  },
  feesAmount: {
    type: Number,
    required: true,
  },
  paidAmount: {
    type: Number,
    default: 0,
  },
  status: {
    type: String,
    default: "Active", // Active / Expired
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Member", memberSchema);
