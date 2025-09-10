const { Finance } = require('../models');

// Add or update finances
exports.addFinances = async (req, res) => {
  try {
    const { user_id, income, savings } = req.body;
    let finance = await Finance.findOne({ where: { user_id } });
    if (finance) {
      finance.income = income;
      finance.savings = savings;
      await finance.save();
    } else {
      finance = await Finance.create({ user_id, income, savings });
    }
    res.json({ message: 'Finances saved successfully!' });
  } catch (err) {
    res.status(500).json({ error: 'Error saving finances' });
  }
};

// Get finances for a user
exports.getFinances = async (req, res) => {
  try {
    const userId = req.params.userId;
    const finance = await Finance.findOne({ where: { user_id: userId } });
    res.json({ finances: finance || { income: 0, savings: 0 } });
  } catch (err) {
    res.status(500).json({ error: 'Error fetching finances' });
  }
};

// Update finances
exports.updateFinances = async (req, res) => {
  try {
    const userId = req.params.userId;
    const { income, savings } = req.body;
    const finance = await Finance.findOne({ where: { user_id: userId } });
    if (finance) {
      finance.income = income;
      finance.savings = savings;
      await finance.save();
      res.json({ message: 'Finances updated successfully!' });
    } else {
      res.status(404).json({ error: 'Finances not found' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Error updating finances' });
  }
};
