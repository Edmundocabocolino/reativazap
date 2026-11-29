export function calcularProximoLembrete(dataServico, frequenciaDias) {
    const data = new Date(dataServico);
    data.setDate(data.getDate() + Number(frequenciaDias));
    return data;
}
