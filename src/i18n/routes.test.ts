import assert from 'node:assert/strict';
import { test } from 'node:test';
import { alternatePath, routes } from './routes.ts';

test('každá stránka má adresu v obou jazycích, anglické pod /en/', () => {
  for (const [page, paths] of Object.entries(routes)) {
    assert.ok(paths.cs.startsWith('/') && paths.cs.endsWith('/'), page);
    assert.ok(paths.en.startsWith('/en/') && paths.en.endsWith('/'), page);
  }
});

test('adresy se neopakují', () => {
  const all = Object.values(routes).flatMap((paths) => [paths.cs, paths.en]);
  assert.equal(new Set(all).size, all.length);
});

test('přepínač jazyka vede na protějšek stránky, mimo mapu na úvod', () => {
  assert.equal(alternatePath('patents', 'cs'), '/en/patents/');
  assert.equal(alternatePath('designs', 'en'), '/prumyslove-vzory/');
  assert.equal(alternatePath(undefined, 'cs'), '/en/');
  assert.equal(alternatePath(undefined, 'en'), '/');
});
