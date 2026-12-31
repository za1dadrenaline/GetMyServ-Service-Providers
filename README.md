# Service Providers — Full-Stack Developer Intern assessment

A small service directory using fictional UAE providers. No real businesses, customer information, accounts, or paid services are used.

## Run locally

Requirements: Node.js 20.19+ (22+ recommended), npm.

```bash
npm ci
npm run dev
```

- React page: <http://localhost:5173>
- Node/Express API: <http://localhost:3001/api/providers>

Stop with Ctrl+C. If you prefer two terminals, run `npm run dev:api` and `npm run dev:web`.

Production-style local run:

```bash
npm run build
npm start
```

Open <http://localhost:3001>.

## Architecture

| Area | Implementation |
| --- | --- |
| Frontend | React, Vite, plain CSS. Accessible labels, responsive cards, status states. |
| API | Express `GET /api/providers`, returning 10 JSON objects. Unknown API routes return a JSON 404. |
| Sample data | `shared/providers.js` is the data source; no database connection is required for this small task. |
| Filtering | `shared/filter.js` combines case-insensitive text search (name, category, city, description) with the selected category. |
| SQL | `sql/providers-by-city.sql`: optional sample table and inserts, plus the required city-count query. |
| Test artifacts | `docs/MANUAL-TEST-CASES.md`, `docs/BUG-REPORT.md`, and `tests/`. |
| API collection | Import `postman/Service-Providers.postman_collection.json` into Postman. |

React fetches the API once on mount. Vite proxies requests from `/api` to Express during development. The UI applies both filters locally because the dataset is only ten records; a production system with many records could move filtering and pagination into the API/database. The API hosts the built static frontend when running in production mode.

## SQL query

```sql
SELECT city, COUNT(*) AS provider_count
FROM providers
GROUP BY city
ORDER BY provider_count DESC, city ASC;
```

Expected sample result:

| City | Count |
| --- | ---: |
| Dubai | 4 |
| Abu Dhabi | 3 |
| Sharjah | 2 |
| Ajman | 1 |

The fixture and query were verified with SQLite's in-memory SQL engine. The SQL uses PostgreSQL-compatible syntax; a live PostgreSQL server is not required for this task and was not used.

## Run automated tests

```bash
npm test
```

Node's built-in test runner checks the API contract, unique IDs, JSON 404, basic filtering, combined filters, empty results, and whitespace regression. The five manual cases and recorded bug are documented separately.

## AI assistance

An AI assistant helped create the initial implementation, test code, find and fix a search whitespace issue, and prepare documentation. The assessment permits AI assistance provided it is disclosed; the applicant should run the project, inspect the implementation, and explain it in their own words.
