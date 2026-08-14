import { createServer } from 'node:net';
import { parseRequest, router } from './shared.js';

createServer({highWaterMark: 20}, async (socket) => {
  let buf = '';

  for await (const chunk of socket) {
    buf += chunk.toString('latin1');
    console.log(chunk.length, buf.length);
    const parsedReq = parseRequest(buf);
    if (!parsedReq) continue;
    router(socket, parsedReq);
    break;
  }
}).listen(3000, () => console.log('Listening...'));
