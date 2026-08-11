import { createServer } from 'node:net';
import { parseRequest, router } from './shared.js';

createServer(async (socket) => {
  let buf = '';

  for await (const chunk of socket) {
    buf += chunk.toString('latin1');
    const parsedReq = parseRequest(buf);
    if (!parsedReq) return;
    router(socket, parsedReq);
  }
}).listen(3000, () => console.log('Listening...'));
