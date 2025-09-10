const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('ft_db', 'root', 'haRsh@14', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false,
});

module.exports = sequelize;
