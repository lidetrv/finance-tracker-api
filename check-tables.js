import { db } from "./src/config/db.js";

console.log("Checking database tables...");

const tables = ['expenses', 'incomes', 'goals'];

tables.forEach(table => {
  db.query(`SELECT 1 FROM ${table} LIMIT 1`, (err, results) => {
    if (err) {
      console.log(`❌ Table '${table}' doesn't exist:`, err.message);
      
      // Create the missing table
      if (table === 'incomes') {
        db.query(`
          CREATE TABLE incomes (
            id INT AUTO_INCREMENT PRIMARY KEY,
            source VARCHAR(255) NOT NULL,
            amount DECIMAL(10,2) NOT NULL,
            date DATE DEFAULT CURRENT_DATE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          )
        `, (err) => {
          if (err) console.log("Error creating incomes table:", err);
          else console.log("✅ Created incomes table");
        });
      }
      else if (table === 'goals') {
        db.query(`
          CREATE TABLE goals (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            target_amount DECIMAL(10,2) NOT NULL,
            current_amount DECIMAL(10,2) DEFAULT 0,
            deadline DATE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          )
        `, (err) => {
          if (err) console.log("Error creating goals table:", err);
          else console.log("✅ Created goals table");
        });
      }
    } else {
      console.log(`✅ Table '${table}' exists`);
    }
  });
});

// Close connection after 3 seconds
setTimeout(() => {
  db.end();
  process.exit();
}, 3000);