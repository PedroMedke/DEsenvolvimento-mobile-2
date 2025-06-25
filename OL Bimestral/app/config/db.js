const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('escola_infantil', 'admin', 'admin', {
    host: 'db',
    dialect: 'postgres',
    port: 5432,
    logging: false
});

module.exports = sequelize;