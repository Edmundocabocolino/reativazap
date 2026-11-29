import { prisma } from '../config/prisma.js';
import { calcularProximoLembrete } from '../utils/dataUtils.js';

export async function criar({ clienteId, descricao, dataServico, frequenciaDias }) {
    const cliente = await prisma.client.findUnique({
        where: { id: clienteId }
    });

    if (!cliente) {
        throw new Error('CLIENTE_NAO_ENCONTRADO');
    }

    const dataBase = dataServico ? new Date(dataServico) : new Date();
    const proximoLembrete = calcularProximoLembrete(dataBase, frequenciaDias);

    return await prisma.atendimento.create({
        data: {
            clienteId,
            descricao,
            dataServico: dataBase,
            frequenciaDias: Number(frequenciaDias),
            proximoLembrete,
            statusLembrete: 'PENDENTE'
        },
        include: {
            cliente: true
        }
    });
}

export async function listarPorCliente(clienteId) {
    return await prisma.atendimento.findMany({
        where: { clienteId },
        orderBy: { dataServico: 'desc' }
    });
}

export async function listarLembretePendente() {
    const hoje = new Date();

    return await prisma.atendimento.findMany({
        where: {
            statusLembrete: 'PENDENTE',
            proximoLembrete: {
                lte: hoje
            }
        },
        include: {
            cliente: true
        }
    });
}

export async function marcarComoEnviado(atendimentoId) {
    return await prisma.atendimento.update({
        where: { id: atendimentoId },
        data: {
            statusLembrete: 'ENVIADO'
        }
    });
}
