import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  memberId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Member",
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  type: {
    type: String,
    enum: ["Admission", "Renewal"],
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  }
});

export default mongoose.model("Payment", paymentSchema);
