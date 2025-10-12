const express = require('express');
const cors = require("cors");
const app = express();
const port = 3000;

const recursosHidricosRoutes = require('./routes/RecursosHidricosRoutes.js');
const economiaVerdeRoutes = require('./routes/EconomiaVerdeRoutes.js');

app.use(express.json());
app.use(cors());

app.use('/recursos-hidricos', recursosHidricosRoutes);
app.use('/economia-verde', economiaVerdeRoutes);

app.get('/', (req, res) => {
  res.send('Bem-vindo ao projeto Recurso Hídrico & Economia Verde!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
