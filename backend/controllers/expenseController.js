const { Expense, Finance } = require('../models');

// Add a new expense
exports.addExpense = async (req, res) => {
  try {
    const { user_id, description, amount } = req.body;
    const expense = await Expense.create({ user_id, description, amount });
    res.json({ message: 'Expense added successfully!', expenseId: expense.id });
  } catch (err) {
    res.status(500).json({ error: 'Error adding expense' });
  }
};

// Get all expenses for a user
exports.getExpenses = async (req, res) => {
  try {
    const userId = req.params.userId;
    const expenses = await Expense.findAll({ where: { user_id: userId } });
    res.json({ expenses });
  } catch (err) {
    res.status(500).json({ error: 'Error fetching expenses' });
  }
};

// Update an expense
exports.updateExpense = async (req, res) => {
  try {
    const expenseId = req.params.expenseId;
    const { description, amount } = req.body;
    const expense = await Expense.findByPk(expenseId);
    if (expense) {
      expense.description = description;
      expense.amount = amount;
      await expense.save();
      res.json({ message: 'Expense updated successfully!' });
    } else {
      res.status(404).json({ error: 'Expense not found' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Error updating expense' });
  }
};

// Delete an expense
exports.deleteExpense = async (req, res) => {
  try {
    const expenseId = req.params.expenseId;
    const expense = await Expense.findByPk(expenseId);
    if (expense) {
      await expense.destroy();
      res.json({ message: 'Expense deleted successfully!' });
    } else {
      res.status(404).json({ error: 'Expense not found' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Error deleting expense' });
  }
};

// Get dashboard data (finances + expenses)
exports.getDashboard = async (req, res) => {
  try {
    const userId = req.params.userId;
    const finance = await Finance.findOne({ where: { user_id: userId } });
    const expenses = await Expense.findAll({ where: { user_id: userId } });
    res.json({
      finances: finance || { income: 0, savings: 0 },
      expenses
    });
  } catch (err) {
    res.status(500).json({ error: 'Error fetching dashboard data' });
  }
};
