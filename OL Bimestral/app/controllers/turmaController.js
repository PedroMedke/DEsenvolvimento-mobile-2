// controllers/turmaController.js
const Turma = require('../models/Turma');

module.exports = {
  async listar(req, res) {
    try {
      const turmas = await Turma.findAll();
      res.status(200).json(turmas);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao buscar turmas', detalhes: error.message });
    }
  },

  async criar(req, res) {
    try {
      const turma = await Turma.create(req.body);
      res.status(201).json(turma);
    } catch (error) {
      res.status(400).json({ erro: 'Erro ao criar turma', detalhes: error.message });
    }
  },

  async atualizar(req, res) {
    try {
      const { id } = req.params;
      const [atualizado] = await Turma.update(req.body, { where: { id } });
      if (atualizado) {
        res.sendStatus(204);
      } else {
        res.status(404).json({ erro: 'Turma não encontrada' });
      }
    } catch (error) {
      res.status(400).json({ erro: 'Erro ao atualizar turma', detalhes: error.message });
    }
  },

  async deletar(req, res) {
    try {
      const { id } = req.params;
      const deletado = await Turma.destroy({ where: { id } });
      if (deletado) {
        res.sendStatus(204);
      } else {
        res.status(404).json({ erro: 'Turma não encontrada' });
      }
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao deletar turma', detalhes: error.message });
    }
  },
};
