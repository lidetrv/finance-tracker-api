import { db } from "../config/db.js";

export const getExpenses = (req, res) => {
  db.query("SELECT * FROM expenses", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

export const createExpense = (req, res) => {
  const data = req.body;
  db.query("INSERT INTO expenses SET ?", data, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Expense added!" });
  });
};
// missing function added
export const updateExpense =(req, res) => {
  const { id } = req.params;
  const { category , amount } = req.body;

  db.query(
    "UPDATE expenses SET category = ?, amount = ? WHERE id = ?",
    [category, amount, id],
    (err,result) => {
        if(err) return res.status(500).json(err);
        res.json({message: "Expense updated!"});
    }
  )
};
export const deleteExpense = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM expenses WHERE id = ?", id, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Expense deleted" });
  });
};

export const expenseChart = (req, res) => {
  const query = `
    SELECT category, SUM(amount) AS amount
    FROM expenses
    GROUP BY category
  `;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};
