import { prisma } from '../config/prisma.js';

export async function obterMetricas() {
    // 1. Contagens rápidas usando o método count() do Prisma
    const totalClientes = await prisma.client.count();
    const totalAtendimentos = await prisma.atendimento.count();
    
    const lembretesPendentes = await prisma.atendimento.count({
        where: { statusLembrete: 'PENDENTE' }
    });

    const lembretesEnviados = await prisma.atendimento.count({
        where: { statusLembrete: 'ENVIADO' }
    });

    // 2. Busca os próximos 5 clientes que vão receber lembrete
    const proximosLembretes = await prisma.atendimento.findMany({
        where: { statusLembrete: 'PENDENTE' },
        orderBy: { proximoLembrete: 'asc' },
        take: 5,
        include: {
            cliente: {
                select: { nome: true, telefone: true }
            }
        }
    });

    return {
        metricas: {
            totalClientes,
            totalAtendimentos,
            lembretesPendentes,
            lembretesEnviados
        },
        proximosLembretes
    };
}