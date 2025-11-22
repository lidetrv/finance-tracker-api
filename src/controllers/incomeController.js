import { db } from "../config/db.js";

export const getIncomes = (req, res) => {
  db.query("SELECT * FROM incomes", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

export const createIncome = (req, res) => {
  db.query("INSERT INTO incomes SET ?", req.body, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Income added!" });
  });
};

export const deleteIncome = (req, res) => {
  db.query("DELETE FROM incomes WHERE id = ?", req.params.id, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Income deleted!" });
  });
};

export const incomeChart = (req, res) => {
  const query = `
    SELECT MONTH(date) AS month, SUM(amount) AS income
    FROM incomes
    GROUP BY MONTH(date)
  `;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};
