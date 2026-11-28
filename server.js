import app from './src/app.js';
import { iniciarRoboLembretes }  from './src/jobs/lembreteJob.js';

const PORT = 3000;

app.listen(PORT, () => {
console.log(`Servidor rodando na porta ${PORT}`);

//ligar o robô junto com o servidor
iniciarRoboLembretes();
});