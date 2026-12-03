import cron from 'node-cron';
import * as atendimentoService from '../services/atendimentoService.js';
import * as whatsappService from '../services/whatsappService.js';

export async function processarLembretesDoDia() {
    try {
        const lembretesPendentes = await atendimentoService.listarLembretePendente();

        if (lembretesPendentes.length === 0) {
            console.log('[job:lembretes] Nenhum lembrete pendente para processar.');
            return;
        }

        console.log(`[job:lembretes] Processando ${lembretesPendentes.length} lembrete(s)...`);

        for (const atendimento of lembretesPendentes) {
            const { cliente } = atendimento;

            const mensagem = whatsappService.formatarMensagemLembrete({
                nomeCliente: cliente.nome,
                descricaoServico: atendimento.descricao,
                frequenciaDias: atendimento.frequenciaDias
            });

            await whatsappService.enviarMensagemWhatsApp({
                telefone: cliente.telefone,
                mensagem
            });

            await atendimentoService.marcarComoEnviado(atendimento.id);
            console.log(`[job:lembretes] Atendimento ${atendimento.id} atualizado para ENVIADO.`);
        }
    } catch (error) {
        console.error('[job:lembretes] Falha ao processar lembretes:', error);
    }
}

export function iniciarRoboLembretes() {
    // Executa diariamente às 09:00 no horário de Brasília
    cron.schedule('0 9 * * *', async () => {
        console.log('[cron] Disparando rotina de lembretes diários...');
        await processarLembretesDoDia();
    }, {
        timezone: 'America/Sao_Paulo',
        noOverlap: true
    });

    console.log('[cron] Agendador iniciado (09:00 America/Sao_Paulo).');
}
