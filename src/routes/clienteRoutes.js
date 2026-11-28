import express from 'express';

import {
    listarClientes,
    cadastrarCliente,
    atualizarCliente,
    excluirCliente
} from '../controllers/clienteController.js';

const router = express.Router();

router.get('/', listarClientes);

//cadastrar cliente
router.post('/', cadastrarCliente);

//atualizar cliente
router.put('/:id', atualizarCliente);

//excluir cliente
router.delete('/:id', excluirCliente);

export default router;