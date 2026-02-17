import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('homepage greets Universe', () => {
  const page = fs.readFileSync('app/page.tsx', 'utf8');
  assert.match(page, /Hello Universe/);
});
