import { prisma} from '../config/prisma.js';

//Listar todos os clientes
export async function listarTodos(){
    return await prisma.client.findMany({
        orderBy: {
            criadoEm: 'desc'
        }
    });
} 

// Criar cliente
export async function criar(dados){
    return await prisma.client.create({
        data:{
            nome: dados.nome,
            telefone: dados.telefone
        }
    });
}

// Atualizar cliente
export async function atualizar(id, dados){
    const clienteExistente = await prisma.client.findUnique({
        where: {id}
    });

    if (!clienteExistente){
        return null;
    }

    return await prisma.client.update({
        where: {id},
        data:{
            nome: dados.nome,
            telefone: dados.telefone
        }
    });
}


// Excluir cliente
export async function excluir(id){

    const clienteExistente = await prisma.client.findUnique({
        where:{id}
    });

    if (!clienteExistente){
        return null;
    }

    return await prisma.client.delete({
        where:{id}
    });
}