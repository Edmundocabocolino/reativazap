import express from 'express';
import { processarLembretesDoDia } from '../jobs/lembreteJob.js';

const router = express.Router();

// POST /api/automacao/executar -> Dispara a verificação manual de lembretes
router.post('/executar', async (req, res) => {
    try {
        await processarLembretesDoDia();
        return res.status(200).json({ mensagem: 'Automação executada com sucesso!' });
    } catch (error) {
        console.error('Erro ao executar automação manual:', error);
        return res.status(500).json({ erro: 'Falha ao executar a automação.' });
    }
});

export default router;
