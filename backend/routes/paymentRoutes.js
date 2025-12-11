import express from "express";
import {
  addPayment,
  getPaymentsByMember,
  getAllPayments,
  updatePayment,
  deletePayment
} from "../controllers/paymentController.js";

const router = express.Router();

router.post("/", addPayment);
router.get("/", getAllPayments);
router.get("/:memberId", getPaymentsByMember);

// New routes for update and delete
router.put("/:id", updatePayment);
router.delete("/:id", deletePayment);

export default router;
