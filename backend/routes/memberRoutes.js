import express from "express";
import { addMember, getMembers, deleteMember, updateMember } from "../controllers/memberController.js";

const router = express.Router();

// Routes
router.post("/", addMember);
router.get("/", getMembers);
router.put("/:id", updateMember);
router.delete("/:id", deleteMember);

export default router;
