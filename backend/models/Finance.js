const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

class Finance extends Model {}

Finance.init({
  income: { type: DataTypes.FLOAT, allowNull: false },
  savings: { type: DataTypes.FLOAT, allowNull: false }
}, {
  sequelize,
  modelName: 'Finance',
  tableName: 'finances',
  timestamps: false
});

Finance.belongsTo(User, { foreignKey: 'user_id' });
User.hasOne(Finance, { foreignKey: 'user_id' });

module.exports = Finance;
