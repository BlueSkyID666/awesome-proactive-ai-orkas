import test from 'node:test';
import assert from 'node:assert/strict';
import { loadCatalog } from '../data.mjs';

const { papers, benchmarks } = loadCatalog();
const paper = id => papers.find(p => p.id === id);

test('November 26 scan keeps initiative, support, and artifact availability distinct', () => {
  assert.equal(paper('fluid-situated-guidance').publishedAt, '2026-11-19');
  assert.equal(paper('fluid-situated-guidance').role, 'core');
  assert.equal(paper('nightwatch-cua-perception').role, 'supporting');
  assert.equal(paper('nightwatch-cua-perception').release.model, 'Available');
  assert.equal(paper('uubench-implicit-communication').initiativeNote.kind, 'eval');
  assert.equal(paper('knocking-voice-companion-field-study').streaming, false);
  assert.equal(paper('zerohero-interactive-clarification').initiativeNote.kind, 'ask');
  assert.equal(paper('speak-when-you-see-it').release.model, 'Announced');
  assert.equal(paper('svubench-proactive-streaming').release.data, 'Available');
  for (const name of ['FLUID-Bench', 'RoboHD', 'SVUBench', 'UUBench', 'μ-Bench', 'StreamFun3D', 'EE4D-Stream']) {
    assert.ok(benchmarks.some(b => b.name === name), name);
  }
});
