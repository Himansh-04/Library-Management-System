import Payment from "../models/Payment.js";
import Member from "../models/Member.js";

// ===============================
// ADD PAYMENT
// ===============================
export const addPayment = async (req, res) => {
  try {
    const { memberId, amount, type } = req.body;

    const payment = await Payment.create({ memberId, amount, type });

    const member = await Member.findById(memberId);
    if (!member) return res.status(404).json({ success: false, message: "Member not found" });

    member.paidAmount += amount;

    // If renewal, extend expiry by 1 month
    if (type === "Renewal") {
      const currentExpiry = new Date(member.expiryDate || Date.now());
      currentExpiry.setMonth(currentExpiry.getMonth() + 1);
      member.expiryDate = currentExpiry;
    }

    await member.save();

    res.status(201).json({ success: true, payment, member });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ===============================
// GET ALL PAYMENTS OF SINGLE MEMBER
// ===============================
export const getPaymentsByMember = async (req, res) => {
  try {
    const payments = await Payment.find({ memberId: req.params.memberId }).sort({ date: -1 });
    res.status(200).json({ success: true, payments });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ===============================
// GET ALL PAYMENTS (Dashboard)
// ===============================
export const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate("memberId", "name phone")
      .sort({ date: -1 });
    res.status(200).json({ success: true, payments });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ===============================
// UPDATE PAYMENT
// ===============================
export const updatePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!payment) return res.status(404).json({ success: false, message: "Payment not found" });

    res.status(200).json({ success: true, payment });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ===============================
// DELETE PAYMENT
// ===============================
export const deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndDelete(req.params.id);
    if (!payment) return res.status(404).json({ success: false, message: "Payment not found" });

    res.status(200).json({ success: true, message: "Payment deleted successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
