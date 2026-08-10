import { createServer } from 'node:net';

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

createServer(async (socket) => {
  let buf = '';

  for await (const chunk of socket) {
    buf = chunk.toString('latin1');
    const parsedReq = parseRequest(buf);
    if (!parsedReq) return;
    router(socket, parsedReq);
  }
}).listen(3000, () => console.log('Listening...'));
