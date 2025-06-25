// controllers/professorController.js
const Professor = require('../models/Professor');

module.exports = {
  async listar(req, res) {
    try {
      const professores = await Professor.findAll();
      res.status(200).json(professores);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao buscar professores', detalhes: error.message });
    }
  },

  async criar(req, res) {
    try {
      const professor = await Professor.create(req.body);
      res.status(201).json(professor);
    } catch (error) {
      res.status(400).json({ erro: 'Erro ao criar professor', detalhes: error.message });
    }
  },

  async atualizar(req, res) {
    try {
      const { id } = req.params;
      const [atualizado] = await Professor.update(req.body, { where: { id } });
      if (atualizado) {
        res.sendStatus(204);
      } else {
        res.status(404).json({ erro: 'Professor não encontrado' });
      }
    } catch (error) {
      res.status(400).json({ erro: 'Erro ao atualizar professor', detalhes: error.message });
    }
  },

  async deletar(req, res) {
    try {
      const { id } = req.params;
      const deletado = await Professor.destroy({ where: { id } });
      if (deletado) {
        res.sendStatus(204);
      } else {
        res.status(404).json({ erro: 'Professor não encontrado' });
      }
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao deletar professor', detalhes: error.message });
    }
  },
};
