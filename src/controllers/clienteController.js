import * as clienteService from '../services/clienteService.js';

//validaçao basica de dados
function validarCliente(nome, telefone){

    if(typeof nome !== 'string' || nome.trim() === ''){
        return{
            erro: 'O nome do cliente é obrigatório.'
        };
    }

    if(typeof telefone !== 'string' || telefone.trim() === ''){
        return{
            erro: 'O telefone do cliente é obrigatório.'
        };
    }

    const telefoneLimpo = telefone.replace(/\D/g, '');

    if(telefoneLimpo.length < 10 || telefoneLimpo.length > 13){
        return{
            erro: 'informe um telefone válido.'
        };
    }

    return {
        dados: {
            nome: nome.trim(),
            telefone: telefoneLimpo
        }
    };
}

//Listar clientes
export async function listarClientes(req, res){
    try{
        const clientes = await clienteService.listarTodos();

        return res.status(200).json(clientes);

    } catch (error){
        console.error('Erro ao listar clientes:', error);

        return res.status(500).json({
            erro:'Não foi possivel listar os clientes.'
        });
    }
}


//Cadastrar cliente
export async function cadastrarCliente(req, res){
    try {
        const {nome,telefone} = req.body ??{};

        const validacao = validarCliente(nome,telefone);

        if(validacao.erro){
            return res.status(400).json({
                erro: validacao.erro
            });
        } 

        const cliente = await clienteService.criar(validacao.dados);

        return res.status(201).json({
            mensagem: 'cliente cadastrado com sucesso.',
            cliente
        });
            
    } catch (error){
        console.error('Erro ao cadastrar cliente:', error);

        return res.status(500).json({
            erro:'Nao foi possivel cadastrar o cliente.'
        });
    }
        
}

//Atualizar cliente
export async function atualizarCliente(req, res){
    try {
        const {id} = req.params;
        const {nome, telefone} = req.body  ?? {};

        const validacao = validarCliente(nome, telefone);

        if (validacao.erro){
            return res.status(400).json({
                erro: validacao.erro
            });
        }

        const cliente = await clienteService.atualizar(
            id,
            validacao.dados
        );

        if (!cliente){
            return res.status(404).json({
                erro: 'Cliente nao encontrado.'
            });
        }

        return res.status(200).json({
            mensagem:'Cliente atualizado com sucesso.',
            cliente
        });

    } catch (error){
        console.error('Erro ao atualizar cliente:', error);

        return res.status(500).json({
            erro: 'Nao foi posivel atualizar o cliente.'
        });
    }
}

//Excluir cliente
export async function excluirCliente(req, res){
    try {
        const {id}= req.params;

        const cliente = await clienteService.excluir(id);

        if (!cliente){
            return res.status(404).json({
                erro: 'Cliente não encontrado.'
            });
        }

        return res.status(200).json({
            mensagem: 'Cliente excluido com sucesso!.',
            cliente
        });
    } catch (error){
        console.error('Erro ao excluir clientes:', error);

        return res.status(500).json({
            erro: 'Não foi possivel excluir o cliente.'
        });
    }
}

