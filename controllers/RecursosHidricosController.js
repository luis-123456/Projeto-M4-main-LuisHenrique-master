const RecursosHidricos = require('../models/RecursosHidricos.js');

let idCounter = 7;

// Mock com 6 recursos hídricos
let recursos = [
  new RecursosHidricos(1, "Rio Amazonas", "Maior bacia hidrográfica do mundo."),
  new RecursosHidricos(2, "Aquífero Guarani", "Grande reserva subterrânea de água doce."),
  new RecursosHidricos(3, "Rio São Francisco", "Importante para irrigação e abastecimento no Nordeste."),
  new RecursosHidricos(4, "Represa de Itaipu", "Usina hidrelétrica binacional Brasil-Paraguai."),
  new RecursosHidricos(5, "Lago Paranoá", "Manancial artificial em Brasília."),
  new RecursosHidricos(6, "Rio Tietê", "Importância histórica e econômica para SP.")
];

const getAll = (req, res) => res.json(recursos);

const getById = (req, res) => {
  const recurso = recursos.find(r => r.id === parseInt(req.params.id));
  recurso
    ? res.json(recurso)
    : res.status(404).json({ message: "Recurso não encontrado" });
};

const create = (req, res) => {
  const { nome, descricao } = req.body;
  const novoRecurso = new RecursosHidricos(idCounter++, nome, descricao);
  recursos.push(novoRecurso);
  res.status(201).json(novoRecurso);
};

const update = (req, res) => {
  const recurso = recursos.find(r => r.id === parseInt(req.params.id));
  if (recurso) {
    recurso.nome = req.body.nome || recurso.nome;
    recurso.descricao = req.body.descricao || recurso.descricao;
    res.json(recurso);
  } else {
    res.status(404).json({ message: "Recurso não encontrado" });
  }
};

const remove = (req, res) => {
  const index = recursos.findIndex(r => r.id === parseInt(req.params.id));
  if (index !== -1) {
    recursos.splice(index, 1);
    res.json({ message: "Recurso removido com sucesso" });
  } else {
    res.status(404).json({ message: "Recurso não encontrado" });
  }
};

module.exports = { getAll, getById, create, update, remove };
