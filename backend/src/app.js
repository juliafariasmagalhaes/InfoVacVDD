const express = require('express');
const cors = require('cors');
const ubsRoutes = require('./routes/ubs.routes');
const vacinasRoutes = require('./routes/vacinas.routes');
const historicoRoutes = require('./routes/historico.routes');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors({
  origin: ['http://localhost:3000', 'https://infovac-frontend.onrender.com'],
  methods: ['GET','POST','PATCH','PUT','DELETE'],
  credentials: true
}));
app.use(express.json());

app.use('/ubs', ubsRoutes);
app.use('/vacinas', vacinasRoutes);
app.use('/historico', historicoRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'API funcionando!' });
});

// Middleware para rotas não encontradas (deve vir antes do errorHandler)
app.use(notFoundHandler);

// Middleware de tratamento de erros (deve vir por último)
app.use(errorHandler);

module.exports = app;
