import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const styles = readFileSync(new URL('../app/globals.css', import.meta.url), 'utf8');

test('Birthly uses the app identity palette for its product surfaces and actions', () => {
  assert.match(styles, /--birthday:#075b53/);
  assert.match(styles, /--birthday-soft:#dcf3e9/);
  assert.match(styles, /--birthday-surface:#fffcf5/);
  assert.match(styles, /\.product-card\{[^}]*background:var\(--birthday-surface\)/);
  assert.match(styles, /\.coral-button\{background:var\(--birthday\);color:white\}/);
  assert.match(styles, /\.confetti\{[^}]*background:var\(--birthday\)/);
});
