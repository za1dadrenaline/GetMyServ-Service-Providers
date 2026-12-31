import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../server/app.js';

let server;
let baseURL;
before(async () => {
  server = createApp().listen(0, '127.0.0.1');
  await new Promise((resolve, reject) => { server.once('listening', resolve); server.once('error', reject); });
  baseURL = `http://127.0.0.1:${server.address().port}`;
});
after(async () => { await new Promise((resolve) => server.close(resolve)); });

test('GET /api/providers returns 10 valid unique provider records', async () => {
  const response = await fetch(`${baseURL}/api/providers`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /application\/json/);
  const data = await response.json();
  assert.equal(data.length, 10);
  assert.equal(new Set(data.map((item) => item.id)).size, 10);
  for (const item of data) {
    assert.equal(typeof item.id, 'number');
    for (const key of ['name', 'category', 'city', 'description']) assert.ok(typeof item[key] === 'string' && item[key].length);
  }
});

test('unknown API route returns JSON 404', async () => {
  const response = await fetch(`${baseURL}/api/unknown`);
  assert.equal(response.status, 404);
  assert.equal((await response.json()).error, 'API route not found');
});
