const crypto = require('crypto');
const { readAll, writeAll } = require('./storage');
const { validate, pickFields } = require('./validate');
const { sendJson, sendError, parseBody } = require('./utils');

function getInfo(req, res) {
  sendJson(res, 200, {
    data: {
      name: 'Utembayeva Karakat',
      group: 'SE-2535',
      variant: 2,
      resource: 'movies',
      endpoints: ['GET /', 'GET /api/movies', 'GET /api/movies/:id', 'POST /api/movies',
        'PUT /api/movies/:id', 'PATCH /api/movies/:id', 'DELETE /api/movies/:id'],
    },
  });
}

async function getAll(req, res, { url }) {
  let movies = await readAll();
  const genre = url.searchParams.get('genre');
  if (genre !== null) {
    movies = movies.filter((movie) => movie.genre.toLowerCase() === genre.toLowerCase());
  }
  sendJson(res, 200, { count: movies.length, data: movies });
}

async function getOne(req, res, { id }) {
  const movie = (await readAll()).find((item) => item.id === id);
  if (!movie) return sendError(res, 404, 'Movie not found');
  sendJson(res, 200, { data: movie });
}

// Reads and checks the body. Sends 400 and returns null if it is wrong.
async function readValidBody(req, res, partial) {
  const body = await parseBody(req);
  if (body === null) {
    sendError(res, 400, 'Body must be a valid JSON object');
    return null;
  }
  const errors = validate(body, partial);
  if (errors.length > 0) {
    sendError(res, 400, 'Validation failed', errors);
    return null;
  }
  return pickFields(body);
}

async function create(req, res) {
  const fields = await readValidBody(req, res, false);
  if (!fields) return;

  const now = new Date().toISOString();
  const movie = { id: crypto.randomUUID(), ...fields, createdAt: now, updatedAt: now };
  const movies = await readAll();
  movies.push(movie);
  await writeAll(movies);

  res.setHeader('Location', `/api/movies/${movie.id}`);
  sendJson(res, 201, { data: movie });
}

async function save(req, res, id, partial) {
  const exists = (await readAll()).some((item) => item.id === id);
  if (!exists) return sendError(res, 404, 'Movie not found');

  const fields = await readValidBody(req, res, partial);
  if (!fields) return;

  // Read again: the data could change while the body was arriving
  const movies = await readAll();
  const index = movies.findIndex((item) => item.id === id);
  if (index === -1) return sendError(res, 404, 'Movie not found');

  const old = movies[index];
  const base = partial ? old : { id: old.id, createdAt: old.createdAt };
  movies[index] = { ...base, ...fields, updatedAt: new Date().toISOString() };
  await writeAll(movies);
  sendJson(res, 200, { data: movies[index] });
}

const replace = (req, res, { id }) => save(req, res, id, false);
const update = (req, res, { id }) => save(req, res, id, true);

async function remove(req, res, { id }) {
  const movies = await readAll();
  const rest = movies.filter((item) => item.id !== id);
  if (rest.length === movies.length) return sendError(res, 404, 'Movie not found');

  await writeAll(rest);
  res.writeHead(204);
  res.end();
}

module.exports = { getInfo, getAll, getOne, create, replace, update, remove };
