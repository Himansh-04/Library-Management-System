import Member from "../models/Member.js";

// Add Member
export const addMember = async (req, res) => {
  try {
    const { name, phone, plan, startDate, expiryDate, feesAmount, paidAmount } = req.body;

    if (!name || !phone || !startDate) {
      return res.status(400).json({
        success: false,
        message: "Name, phone and start date are required",
      });
    }

    const member = await Member.create({
      name,
      phone,
      plan,
      startDate,
      expiryDate,
      feesAmount,
      paidAmount,
      status: "Active",
    });

    res.status(201).json({ success: true, member });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get All Members
export const getMembers = async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });

    const today = new Date();

    members.forEach((m) => {
      if (m.expiryDate && new Date(m.expiryDate) < today) {
        m.status = "Expired";
      } else {
        m.status = "Active";
      }
    });

    res.status(200).json({ success: true, members });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Update Member
export const updateMember = async (req, res) => {
  try {
    const updated = await Member.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.status(200).json({ success: true, member: updated });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Delete Member
export const deleteMember = async (req, res) => {
  try {
    await Member.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Member deleted" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
