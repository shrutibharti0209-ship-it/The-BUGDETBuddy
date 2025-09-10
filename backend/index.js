const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(express.static('Client'));

// Import and sync models
require('./models');

// Import routes
const userRoutes = require('./routes/users');
const financeRoutes = require('./routes/finances');
const expenseRoutes = require('./routes/expenses');

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/users', userRoutes);
app.use('/finances', financeRoutes);
app.use('/expenses', expenseRoutes);

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Finance Tracker API is running!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
