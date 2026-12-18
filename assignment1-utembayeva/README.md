# Assignment 1: Movies API

Utembayeva Karakat, SE-2535. Last digit of student ID: 2, variant 2 (Movies).

## Run
Node.js 22+. `npm install`, then `npm start` or `npm run dev`.

## Endpoints
| Endpoint | Example |
|---|---|
| GET / | `curl localhost:3000/` |
| GET /api/movies | `curl "localhost:3000/api/movies?genre=sci-fi"` |
| GET /api/movies/:id | `curl localhost:3000/api/movies/ID` |
| POST /api/movies | `curl -X POST localhost:3000/api/movies -d '{"title":"Up","genre":"animation","year":2009,"rating":8.3}'` |
| PUT /api/movies/:id | `curl -X PUT localhost:3000/api/movies/ID -d '{"title":"Up","genre":"animation","year":2009,"rating":9}'` |
| PATCH /api/movies/:id | `curl -X PATCH localhost:3000/api/movies/ID -d '{"rating":9}'` |
| DELETE /api/movies/:id | `curl -X DELETE localhost:3000/api/movies/ID` |

## AI usage statement
Claude (Anthropic) was used to generate the initial code, sample data, Postman collection and README.
