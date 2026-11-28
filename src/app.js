import express from 'express';

import clienteRoutes from './routes/clienteRoutes.js';
import atendimentoRoutes from './routes/atendimentoRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import automacaoRoutes from './routes/automacaoRoutes.js';

const app = express();

//Permite receber dados no formato JSON
app.use(express.json());

//Servir arquivos estaticos (html,css,js)da pasta 'public'
app.use(express.static('public'));

//Registro de rotas dos clientes
app.use('/api/clientes', clienteRoutes);
app.use('/api/atendimentos', atendimentoRoutes);  // Registrar o endpoint 
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/automacao', automacaoRoutes); // Rota para o botão disparar o robô
export default app;