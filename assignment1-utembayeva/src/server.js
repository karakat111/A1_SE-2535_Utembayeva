const http = require('http');
const route = require('./router');
const { sendError } = require('./utils');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${Date.now() - start}ms`);
  });

  try {
    await route(req, res);
  } catch (error) {
    console.error(error);
    sendError(res, 500, 'Internal server error');
  }
});

server.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
