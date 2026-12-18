const handlers = require('./handlers');
const { sendError } = require('./utils');

const routes = [
  { pattern: /^\/$/, methods: { GET: handlers.getInfo } },
  { pattern: /^\/api\/movies$/, methods: { GET: handlers.getAll, POST: handlers.create } },
  {
    pattern: /^\/api\/movies\/([^/]+)$/,
    methods: { GET: handlers.getOne, PUT: handlers.replace, PATCH: handlers.update, DELETE: handlers.remove },
  },
];

async function route(req, res) {
  const url = new URL(req.url, 'http://localhost');

  for (const { pattern, methods } of routes) {
    const match = url.pathname.match(pattern);
    if (!match) continue;

    const handler = methods[req.method];
    if (!handler) {
      res.setHeader('Allow', Object.keys(methods).join(', '));
      return sendError(res, 405, 'Method not allowed');
    }
    return handler(req, res, { url, id: match[1] });
  }

  sendError(res, 404, 'Route not found');
}

module.exports = route;
