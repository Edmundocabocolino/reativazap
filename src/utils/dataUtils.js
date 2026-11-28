//Funçao que calcula a data do lembrete
//function calcularProximoLembrete(dataServico, frequenciaDias) {
    //const data = new Date(dataServico);// pega a data original(ex. 2024-06-01)
    //o setDate pega o dia atual e soma os dias da frequencia
    //o javascript entende que se passar de 30 dias ele vai para o proximo mes, e se passar de 12 meses ele vai para o proximo ano
    //data.setDate(data.getDate() + frequenciaDias);
    //return data;
//}

//Exemplo de uso
//const dataDoServico = '2024-06-01';
//const proximoLembrete = calcularProximoLembrete(dataDoServico, 30);

//console.log(proximoLembrete.toISOString().split('T')[0]); // Saída: 2024-07-01



export function calcularProximoLembrete(dataServico, frequenciaDias) {
    const data = new Date(dataServico);

    //Soma os dias na data original para calcular a próxima data do lembrete
    data.setDate(data.getDate() + frequenciaDias);
    return data;
}