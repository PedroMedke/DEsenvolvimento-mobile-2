const db = require('../config/db');

exports.getAllAlunos = async (req, res) => {
  const result = await db.query('SELECT * FROM Aluno');
  res.json(result.rows);
};
