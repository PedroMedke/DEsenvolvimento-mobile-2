const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Turma = sequelize.define('Turma', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    turno: {
        type: DataTypes.ENUM('manhã', 'tarde', 'integral'),
        allowNull: false
    }
}, {
    tableName: 'turmas',
    timestamps: false
});

module.exports = Turma;