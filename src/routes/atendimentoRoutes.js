import express from 'express';
import{
    cadastrarAtendimento,
    listarPorCliente
} from '../controllers/atendimentoController.js';

const router = express.Router();

//POST /api/atendimentos -> Cadastra um novo serviço e calcular o lembrete
router.post('/', cadastrarAtendimento);

//GET /api/atendimentos/cliente/:clienteId -> Busca o historico de um cliente 
router.get('/cliente/:clienteId', listarPorCliente);


export default router;