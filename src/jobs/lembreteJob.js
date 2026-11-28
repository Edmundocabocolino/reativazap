import cron from 'node-cron';
import * as atendimentoService from '../services/atendimentoService.js';
import * as whatsappService from '../services/whatsappService.js';

/**
 * Funçao principal que processa os lembretes pendentes
 */
export async function processarLembretesDoDia() {
    console.log('\n [ROBÔ] Verificando se há clientes para reativar hoje...');

    try{
        // Pergunta para o banco quem precisa de lembrete hoje
        const lembretesPendentes = await atendimentoService.listarLembretePendente();

        if (lembretesPendentes.length === 0){
            console.log('[ROBÔ] Nehnum lembrete pendente.Tudo em dia');
            return;
        }
   
    console.log(`[ROBÔ]Emcontrados ${lembretesPendentes.length} cliente(s) para notificar!\n`);
    
    //Percorre cada cliente que venceu o prazo
    for (const atendimento of lembretesPendentes){
        const cliente = atendimento.cliente;

        //Monta a mensagem personalizada
        const mensagem = whatsappService.formatarMensagemLembrete({
            nomeCliente: cliente.nome,
            descricaoServico: atendimento.descricao,
            frequenciaDias: atendimento.frequenciaDias
        });
        // Dispara via whatsApp
        await whatsappService.enviarMensagemWhatsApp({
            telefone: cliente.telefone,
            mensagem
        });

        //Marca no banco de dados como ENVIADO(evita envio duplicado)
        await atendimentoService.marcarComoEnviado(atendimento.id);
        console.log(`[ROBÔ] Lembrete do cliente"${cliente.nome}" marcado como ENVIADO no banco.\n`);
    }
    console.log('[ROBÔ] Todos os lembretes do ciclo foram disparados com sucesso!\n');
    } catch(error){
        console.error('[ROBÔ] Erro durante o processamento de lembretes:',error);
    }
    
}

/**
 * Inicializa o agendador automatico
 */

export function iniciarRoboLembretes(){
    // Agenda para rodar todo dia às 09:00 da manhã
    cron.schedule('0  9  *  *  *', async () => {
        console.log('[CRON] 09:00 da manhã: Iniciando rotina diária de lembretes!');
        await processarLembretesDoDia();
    });

    console.log('Robô de lembretes ativado: (Agendado para rodar diariamente ás 09:00')
}