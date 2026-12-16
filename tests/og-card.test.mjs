import assert from 'node:assert/strict';
import test from 'node:test';
import { renderOgCard } from '../src/lib/og-card.ts';

// Wrap the label to exercise the real Satori layout with less headline space.
// The production fonts and footer geometry stay unchanged.
function crowdedCard(words, labels) {
  return renderOgCard({
    title: 'Record '.repeat(words).trim(),
    threadLabel: 'The record '.repeat(labels).trim(),
    strand: 'mission',
  });
}

test('a smaller headline clears the pigment rule and the footer', async () => {
  // At the initial size these lines reach y=490 and y=510 respectively.
  // The pigment rule starts at y=485 and the footer starts at y=497.
  for (const png of [await crowdedCard(6, 19), await crowdedCard(12, 13)]) {
    assert.equal(png.readUInt32BE(16), 1200);
    assert.equal(png.readUInt32BE(20), 630);
  }
});

test('a second collision fails instead of shrinking the headline again', async () => {
  await assert.rejects(crowdedCard(6, 25), /Share-card rule collision/);
  await assert.rejects(crowdedCard(6, 31), /Share-card footer collision/);
});
