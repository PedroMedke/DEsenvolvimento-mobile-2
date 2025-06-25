const express = require('express');
const app = express();
const alunoRoutes = require('./routes/alunoRoutes');
const turmaRoutes = require('./routes/turmaRoutes');
const professorRoutes = require('./routes/professorRoutes');

app.use(express.json());

app.use('/api/alunos', alunoRoutes);
app.use('/api/turmas', turmaRoutes);
app.use('/api/professores', professorRoutes);

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
