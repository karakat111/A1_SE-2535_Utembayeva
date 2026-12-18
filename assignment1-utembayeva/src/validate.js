const isText = (value) => typeof value === 'string' && value.trim() !== '';

const rules = {
  title: { check: isText, message: 'title must be a non-empty string' },
  genre: { check: isText, message: 'genre must be a non-empty string' },
  year: {
    check: (v) => Number.isInteger(v) && v >= 1888 && v <= new Date().getFullYear(),
    message: 'year must be an integer from 1888 to the current year',
  },
  rating: {
    check: (v) => typeof v === 'number' && v >= 0 && v <= 10,
    message: 'rating must be a number from 0 to 10',
  },
};

const REQUIRED = ['title', 'genre', 'year', 'rating'];

function validate(body, partial) {
  const errors = [];
  for (const [field, { check, message }] of Object.entries(rules)) {
    if (body[field] === undefined) {
      if (!partial && REQUIRED.includes(field)) errors.push(`${field} is required`);
    } else if (!check(body[field])) {
      errors.push(message);
    }
  }
  return errors;
}

// Keeps only the variant fields, so id and dates from the client are ignored
function pickFields(body) {
  const known = Object.keys(rules).filter((field) => body[field] !== undefined);
  return Object.fromEntries(known.map((field) => [field, body[field]]));
}

module.exports = { validate, pickFields };
