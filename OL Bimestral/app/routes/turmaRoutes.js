const express = require('express');
const router = express.Router();
const TurmaController = require('../controllers/turmaController');

// Listar todas as turmas
router.get('/turmas', TurmaController.listar);

// Criar uma nova turma
router.post('/turmas', TurmaController.criar);

// Atualizar uma turma existente por ID
router.put('/turmas/:id', TurmaController.atualizar);

// Deletar uma turma por ID
router.delete('/turmas/:id', TurmaController.deletar);

module.exports = router;