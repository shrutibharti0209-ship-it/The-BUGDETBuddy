const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

class Expense extends Model {}

Expense.init({
  description: { type: DataTypes.STRING, allowNull: false },
  amount: { type: DataTypes.FLOAT, allowNull: false }
}, {
  sequelize,
  modelName: 'Expense',
  tableName: 'expenses',
  timestamps: false
});

Expense.belongsTo(User, { foreignKey: 'user_id' });
User.hasMany(Expense, { foreignKey: 'user_id' });

module.exports = Expense;
