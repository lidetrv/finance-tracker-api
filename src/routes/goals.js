import express from "express";
import {
  getGoals,
  createGoal,
  updateGoalAmount,
  deleteGoal,
} from "../controllers/goalController.js";

const router = express.Router();

router.get("/", getGoals);
router.post("/", createGoal);
router.put("/:id", updateGoalAmount);
router.delete("/:id", deleteGoal);

export default router;
