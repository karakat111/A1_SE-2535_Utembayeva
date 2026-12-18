const fs = require('fs/promises');
const path = require('path');

const FILE = path.join(__dirname, '..', 'data', 'movies.json');

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(FILE, 'utf-8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    await writeAll([]);
    return [];
  }
}

async function writeAll(movies) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(movies, null, 2));
}

module.exports = { readAll, writeAll };
