const EconomiaVerde = require('../models/EconomiaVerde.js');

let idCounter = 7;

// Mock com 6 iniciativas
let iniciativas = [
  new EconomiaVerde(1, "Energia Solar em Escolas", "Redução de emissões de CO2 em ambientes educacionais."),
  new EconomiaVerde(2, "Transporte Coletivo Sustentável", "Incentivo ao uso de ônibus elétricos."),
  new EconomiaVerde(3, "Reciclagem Comunitária", "Projetos de reciclagem em bairros."),
  new EconomiaVerde(4, "Agricultura Urbana", "Hortas comunitárias em áreas urbanas."),
  new EconomiaVerde(5, "Eficiência Energética em Prédios Públicos", "Troca de lâmpadas por LED."),
  new EconomiaVerde(6, "Captação de Água da Chuva", "Uso em prédios residenciais e comerciais.")
];

const getAll = (req, res) => res.json(iniciativas);

const getById = (req, res) => {
  const iniciativa = iniciativas.find(i => i.id === parseInt(req.params.id));
  iniciativa
    ? res.json(iniciativa)
    : res.status(404).json({ message: "Iniciativa não encontrada" });
};

const create = (req, res) => {
  const { iniciativa, impacto } = req.body;
  const novaIniciativa = new EconomiaVerde(idCounter++, iniciativa, impacto);
  iniciativas.push(novaIniciativa);
  res.status(201).json(novaIniciativa);
};

const update = (req, res) => {
  const iniciativa = iniciativas.find(i => i.id === parseInt(req.params.id));
  if (iniciativa) {
    iniciativa.iniciativa = req.body.iniciativa || iniciativa.iniciativa;
    iniciativa.impacto = req.body.impacto || iniciativa.impacto;
    res.json(iniciativa);
  } else {
    res.status(404).json({ message: "Iniciativa não encontrada" });
  }
};

const remove = (req, res) => {
  const index = iniciativas.findIndex(i => i.id === parseInt(req.params.id));
  if (index !== -1) {
    iniciativas.splice(index, 1);
    res.json({ message: "Iniciativa removida com sucesso" });
  } else {
    res.status(404).json({ message: "Iniciativa não encontrada" });
  }
};

module.exports = { getAll, getById, create, update, remove };
