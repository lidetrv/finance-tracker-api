import { db } from "../config/db.js";

export const getGoals = (req, res) => {
  db.query("SELECT * FROM goals", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

export const createGoal = (req, res) => {
  db.query("INSERT INTO goals SET ?", req.body, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Goal created!" });
  });
};

export const updateGoalAmount = (req, res) => {
  const { id } = req.params;
  const { amount } = req.body;

  const query = `
    UPDATE goals
    SET current_amount = current_amount + ?
    WHERE id = ?
  `;

  db.query(query, [amount, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Goal updated!" });
  });
};

export const deleteGoal = (req, res) => {
  db.query("DELETE FROM goals WHERE id = ?", req.params.id, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Goal deleted!" });
  });
};
