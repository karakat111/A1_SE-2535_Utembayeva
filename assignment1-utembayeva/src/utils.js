function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function sendError(res, status, message, details) {
  sendJson(res, status, { error: { status, message, details } });
}

async function parseBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  try {
    const body = JSON.parse(Buffer.concat(chunks).toString('utf-8'));
    const isObject = typeof body === 'object' && body !== null && !Array.isArray(body);
    return isObject ? body : null;
  } catch {
    return null;
  }
}

module.exports = { sendJson, sendError, parseBody };
