import { prisma} from '../config/prisma.js';
import { calcularProximoLembrete} from '../utils/dataUtils.js';


//1. Cadastrar um novo atendimento para o cliente
export async function criar({ clienteId, descricao, dataServico,frequenciaDias}){
    //passo 1 : Verificar se o cliente existe
    const clienteExiste = await prisma.client.findUnique({
        where: {id: clienteId}
    });
    if(!clienteExiste){
        throw new Error('CLIENTE_NAO_ENCONTRADO');
    }

    //passo 2: Calcular a data do próximo lembrete
    const dataBase = dataServico ? new Date(dataServico) : new Date();
    const proximoLembrete = calcularProximoLembrete(dataBase, frequenciaDias);

    //passo 3: Criar o atendimento no banco de dados
    return await prisma.atendimento.create({
        data: {
            clienteId,
            descricao,
            dataServico: dataBase,
            frequenciaDias: Number(frequenciaDias ),
            proximoLembrete,
            statusLembrete: 'PENDENTE'
        },
        include: {
            cliente: true // ja tras junto os dado do cliente(nome, telefone)
        }
    });
}

//2. Listar todos os atendimentos de um cliente
export async function listarPorCliente(clienteId){
    return await prisma.atendimento.findMany({
        where: {clienteId},
        orderBy: {dataServico: 'desc'},
    });
}

//3. buscar todos os atendimentos que precisam de lembrete hoje
export async function listarLembretePendente(){
    const hoje = new Date();

    return await prisma.atendimento.findMany({
        where: {
            statusLembrete: 'PENDENTE',
            proximoLembrete: {
                lte: hoje // lte = less than or equal (menor ou igual)
            }
        },
        include: {
            cliente: true // ja tras junto os dado do cliente(nome, telefone)
        }
    });
}

//4.Atualizar o status do lembrete para ENVIADO após o disparo
export async function marcarComoEnviado(atendimentoId) {
    return await prisma.atendimento.update({
        where: {id: atendimentoId},
        data: {
            statusLembrete: 'ENVIADO'
        }
    });
}
