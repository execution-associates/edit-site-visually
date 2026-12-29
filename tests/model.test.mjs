import { test } from 'node:test'
import assert from 'node:assert/strict'
import { move, propose, validateDraft } from '../edit-site-visually/assets/model.mjs'
const m = { text: { title: 20 }, styles: ['title'], order: ['a', 'b'] }
const draft = { copy: {}, styles: {}, order: m.order }
test('bounded changes and reordering preserve the input', () => {
  const next = propose(m, draft, 'title', {
    text: 'hello',
    style: { fontSize: 24, width: 80, align: 'right', background: '#abcdef' },
  })
  assert.deepEqual(move(m, next, 'a', 1).order, ['b', 'a'])
  assert.deepEqual(draft.copy, {})
  assert.equal(next.styles.title.width, 80)
})
test('reject invalid edits and scope changes', () => {
  for (const patch of [
    { id: 'a' },
    { text: 'x'.repeat(21) },
    { style: { opacity: 0 } },
    { style: { width: 19 } },
    { style: { fontSize: 144.1 } },
    { style: { color: 'url(bad)' } },
    { style: { align: 'inherit' } },
    { style: { background: '#bbb' } },
    { order: [] },
  ])
    assert.throws(() => propose(m, draft, 'title', patch))
  assert.throws(() => propose(m, draft, 'other', { text: 'test' }))
  assert.throws(() => validateDraft(m, { ...draft, order: ['a', 'a'] }))
  assert.throws(() => validateDraft(m, { ...draft, copy: JSON.parse('{"__proto__":"test"}') }))
})
