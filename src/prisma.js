import 'dotenv/config';

import { PrismaPg} from '@prisma/adapter-pg';
import { PrismaClient} from '../generated/prisma/client.ts';


// Recuperar a conexão configurada no arquivo .env
const connectionString = process.env.DATABASE.URL;

if (!connectionString){
    throw new Error('DATABASE.URL nao foi configurada.');
}

//Cria o adaptador PostgreSQL
const adapter = new PrismaPg({
    connectionString
});