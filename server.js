import express from "express";
import cors from "cors";


import expenses from "./src/routes/expenses.js";
import incomes from "./src/routes/incomes.js";
import goals from "./src/routes/goals.js";


const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/expenses", expenses);
app.use("/api/incomes", incomes);
app.use("/api/goals", goals);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
