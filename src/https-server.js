import { createServer } from 'node:tls';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

function parseRequest(req) {
  const headerEndIdx = req.indexOf('\r\n\r\n');

  if (headerEndIdx === -1) return;

  const [reqLine, ...rawHeaders] = req.slice(0, headerEndIdx).split('\r\n');
  const [method, path, protocol] = reqLine.split(' ');
  const headers = rawHeaders.reduce((result, header) => {
    const [key, val] = header.split(': ');
    return (result += `${key.toLowerCase()}=${val}\n`);
  }, '');

  return { method, path, headers };
}

function router(socket, { path, method, headers }) {
  console.log(`🚀 -> router -> path:`, path);
  if (path === '/') {
    const resp = `HTTP/1.1 200 OK\r
      Content-Type: text/plain\r\n\r\n`;
    socket.end(resp);
  } else if (path === '/headers') {
    const resp = `HTTP/1.1 200 OK\r
      Content-Type: text/plain; charset=utf-8\r
      Content-Length: ${Buffer.byteLength(headers)}\r\n\r\n${headers}`;
    socket.end(resp);
  } else {
    const resp = `HTTP/1.1 404 Not Found\r\n\r\n`;
    socket.end(resp);
  }
}

const options = {
  cert: readFileSync(resolve(import.meta.dirname, '../cert.pem')),
  key: readFileSync(resolve(import.meta.dirname, '../key.pem')),
};

createServer(options, async (socket) => {
  console.log('sock authorized', socket.authorized);
  console.log('sock protocol', socket.getProtocol());
  let buf = '';

  for await (const chunk of socket) {
    buf = chunk.toString('latin1');
    const parsedReq = parseRequest(buf);
    if (!parsedReq) return;
    router(socket, parsedReq);
  }
}).listen(3443, () => console.log('Listening...'));
