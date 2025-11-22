import express from "express";
import {
  getIncomes,
  createIncome,
  deleteIncome,
  incomeChart,
} from "../controllers/incomeController.js";

const router = express.Router();

router.get("/", getIncomes);
router.post("/", createIncome);
router.delete("/:id", deleteIncome);
router.get("/chart", incomeChart);

export default router;
