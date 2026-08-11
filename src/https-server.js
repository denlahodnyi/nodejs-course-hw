import { createServer } from 'node:tls';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseRequest, router } from './shared.js';

const options = {
  cert: readFileSync(resolve(import.meta.dirname, '../cert.pem')),
  key: readFileSync(resolve(import.meta.dirname, '../key.pem')),
};

createServer(options, async (socket) => {
  console.log('sock authorized', socket.authorized);
  console.log('sock protocol', socket.getProtocol());
  let buf = '';

  for await (const chunk of socket) {
    buf += chunk.toString('latin1');
    const parsedReq = parseRequest(buf);
    if (!parsedReq) return;
    router(socket, parsedReq);
  }
}).listen(3443, () => console.log('Listening...'));
