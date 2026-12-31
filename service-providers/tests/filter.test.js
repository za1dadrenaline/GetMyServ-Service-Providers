import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filterProviders } from '../shared/filter.js';
import { providers } from '../shared/providers.js';

test('empty filters include all ten providers', () => assert.equal(filterProviders(providers).length, 10));
test('search matches case-insensitively', () => assert.equal(filterProviders(providers, 'DUBAI').length, 4));
test('category filter returns only cleaning', () => {
  const result = filterProviders(providers, '', 'Cleaning');
  assert.equal(result.length, 2);
  assert.ok(result.every((provider) => provider.category === 'Cleaning'));
});
test('search and category must both match', () => {
  assert.deepEqual(filterProviders(providers, 'Dubai', 'Plumbing').map((provider) => provider.id), [7]);
});
test('no match gives an empty list', () => assert.deepEqual(filterProviders(providers, 'unmatchable xyz'), []));
test('surrounding whitespace in search is ignored', () => assert.equal(filterProviders(providers, '  Dubai  ').length, 4));
