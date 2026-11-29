import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

import clienteRoutes from './routes/clienteRoutes.js';
import atendimentoRoutes from './routes/atendimentoRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import automacaoRoutes from './routes/automacaoRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

app.use(express.json());

// Serve static files using absolute path (required for cloud hosting)
app.use(express.static(join(__dirname, '..', 'public')));

app.use('/api/clientes', clienteRoutes);
app.use('/api/atendimentos', atendimentoRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/automacao', automacaoRoutes);

export default app;
