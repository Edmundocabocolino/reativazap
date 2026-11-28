import * as atendimentoService from '../services/atendimentoService.js';

//Cadastrar novo atendimento
export async function cadastrarAtendimento(req, res){
    try {
        const{
            clienteId, descricao, dataServico, frequenciaDias} = req.body ?? {};

            // Validações básicas de entrada
            if(!clienteId) {
                return res.status(400).json({ erro: 'O ID do cliente é obrigatório.'});
            }

            if(!descricao || typeof descricao !== 'string' || descricao.trim() === ''){
                return res.status(400).json({ erro: 'A descrição do atendimento é obrigatória.'});
            }

            if (!frequenciaDias || isNaN(frequenciaDias) || Number(frequenciaDias) <= 0){
                return res.status(400).json({ erro: 'A frequencia em dias deve ser um numero maior que zero.'});
            }

            const atendimento =  await atendimentoService.criar({
                clienteId,
                descricao: descricao.trim(),
                dataServico,
                frequenciaDias
            });

            return res.status(201).json({
                mensagem: 'Atendimento cadastrado e lembrete agendado com sucesso.',
                atendimento
            });

    } catch (error) {
        if (error.message === 'CLIENTE_NAO_ENCONTRADO'){
            return res.status(404).json({
                erro: 'Cliente informado  não existe no sistema.'
            });
        }

        console.error('Erro ao cadastrar atendimento:', error);
        return res.status(500).json({
            erro: 'Não foi possível cadastrar o atendimento.'
        });
    }
}

//Listar historico de atendimento de um cliente
export async function listarPorCliente(req, res){
    try {
        const { clienteId} = req.params;
        const atendimentos = await atendimentoService.listarPorCliente(clienteId);
        return res.status(200).json({ atendimentos });
    } catch (error) {
        console.error('Erro ao listar atendimentos do cliente:', error);
        return res.status(500).json({
            erro: 'Não foi possível listar os atendimentos do cliente.'
        });
    }
}