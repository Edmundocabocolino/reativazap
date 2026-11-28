import * as dashboardService from '../services/dashboardService.js';

export async function obterMetricas(req, res) {
    try {
        const dados = await dashboardService.obterMetricas();
        return res.status(200).json(dados);
    } catch (error) {
        console.error('Erro ao buscar métricas do dashboard:', error);
        return res.status(500).json({ erro: 'Não foi possível carregar as métricas.' });
    }
}