const sequelize = require('../config/database');
const User = require('./User');
const Finance = require('./Finance');
const Expense = require('./Expense');

// Sync all models
sequelize.sync().then(() => {
  console.log('All models were synchronized successfully.');
}).catch(err => {
  console.error('Failed to sync models:', err);
});

module.exports = { sequelize, User, Finance, Expense };
