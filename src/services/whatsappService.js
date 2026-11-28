/**
 * Monta o texto personalizado do lembrete.
 */

export function formatarMensagemLembrete({ nomeCliente, descricaoServico, frequenciaDias }) {
    return (
        `Olá, ${nomeCliente}! Tudo bem? 💈\n\n` +
        `Já está chegando a hora de cuidar do seu visual novamente!\n` +
        `Faz aproximadamente ${frequenciaDias} dias desde o seu último(a) "${descricaoServico}".\n\n` +
        `Que tal agendar seu próximo horário? Estamos esperando por você!`
    );
}

/**
 * Dispara a mensagem via wahatsApp.
 * Em modo de desenvolvimento, simula o envio no terminal com visualização realista.
 */

export async function enviarMensagemWhatsApp({telefone,mensagem}){
    //Simulação profissional de envio no console
    console.log('\n=============================================');
    console.log(`[WHATSAPP ENVIADO] Para: +55 ${telefone}`);
    console.log('-----------------------------------------------');
    console.log(mensagem);
    console.log('===============================================');


    //Retona sucesso para o robô saber que a mensagem foi entregue
    return{
        sucesso: true,
        idMensageWhatsApp: `wamid_${Date.now()}`
    };
}