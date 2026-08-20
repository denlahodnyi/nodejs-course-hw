import fastify from 'fastify';
import { Pool } from 'pg';

const { DB_URL } = process.env;

const pool = DB_URL ? new Pool({ connectionString: DB_URL }) : null;

const server = fastify({ logger: {transport: {target: 'pino-pretty'}} });

server.get('/health', () => ({ ok: true }));

server.get('/', () => 'Hello World');

server.get('/users', async (req, rep) => {
  if (!pool) {
    rep.code(500).send('No DB');
    return;
  }
  const users = (await pool?.query('select * from users')).rows;
  return { users };
});

async function shutdown() {
  console.log('shutdown')
  await server.close();
  await pool?.end();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

server.listen({ port: 8080, host: '0.0.0.0' }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server listening at ${address}`);
});
