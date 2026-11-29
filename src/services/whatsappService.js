export function formatarMensagemLembrete({ nomeCliente, descricaoServico, frequenciaDias }) {
    return (
        `Olá, ${nomeCliente}! Tudo bem?\n\n` +
        `Notamos que já se passaram aproximadamente ${frequenciaDias} dias desde o seu último atendimento (${descricaoServico}).\n\n` +
        `Gostaria de agendar seu próximo horário? Estamos à disposição!`
    );
}

export async function enviarMensagemWhatsApp({ telefone, mensagem }) {
    console.log(`[whatsapp:send] Para: +55${telefone} | Mensagem:\n${mensagem}\n`);

    return {
        sucesso: true,
        messageId: `msg_${Date.now()}`
    };
}
