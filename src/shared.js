export function parseRequest(req) {
  const headerEndIdx = req.indexOf('\r\n\r\n');

  if (headerEndIdx === -1) return;

  const [reqLine, ...rawHeaders] = req.slice(0, headerEndIdx).split('\r\n');
  const [method, path, protocol] = reqLine.split(' ');
  const headers = Object.fromEntries(
    rawHeaders.map((h) => [
      h.slice(0, h.indexOf(':')).trim().toLowerCase(),
      h.slice(h.indexOf(':') + 1).trim(),
    ]),
  );

  return { method, path, headers };
}

export function router(socket, { path, method, headers }) {
  if (path === '/') {
    const resp = [
      'HTTP/1.1 200 OK',
      'Content-Type: text/plain; charset=utf-8',
      'Content-Length: 0',
      '\r\n',
    ].join('\r\n');
    socket.end(resp);
  } else if (path === '/headers') {
    const jsonHeaders = JSON.stringify(headers);
    const resp = [
      'HTTP/1.1 200 OK',
      'Content-Type: application/json',
      `Content-Length: ${Buffer.byteLength(jsonHeaders)}`,
      `\r\n${jsonHeaders}`,
    ].join('\r\n');
    socket.end(resp);
  } else {
    const resp = [
      'HTTP/1.1 404 Not Found',
      'Content-Type: text/plain; charset=utf-8',
      'Content-Length: 0',
      '\r\n',
    ].join('\r\n');
    socket.end(resp);
  }
}
