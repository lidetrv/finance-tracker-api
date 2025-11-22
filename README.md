# Finance Tracker API

Backend API for the Finance Tracker application built with Node.js, Express, and MySQL.

## Features
- Expense management
- Income tracking  
- Savings goals
- Chart data for analytics

## Tech Stack
- Node.js
- Express.js
- MySQL
- CORS

## Installation
1. Clone the repository
2. Install dependencies: `npm install`
3. Set up MySQL database
4. Configure environment variables
5. Run: `node server.js`

## API Endpoints
- `GET /api/expenses` - Get all expenses
- `POST /api/expenses` - Create new expense
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense
- `GET /api/incomes` - Get all incomes
- `GET /api/goals` - Get all goals