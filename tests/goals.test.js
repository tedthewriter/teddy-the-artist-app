import test from 'node:test'
import assert from 'node:assert/strict'
import { goalFields } from '../src/lib/goals.js'

test('goal saves trim names, retain multiline notes, and save focus on and off', () => {
  assert.deepEqual(goalFields({ title: '  Paint daily  ', notes: 'First step\nSecond step', is_focus: true, user_id: 'ignored' }),
    { title: 'Paint daily', notes: 'First step\nSecond step', is_focus: true })
  assert.equal(goalFields({ title: 'Paint daily', notes: '', is_focus: false }).is_focus, false)
})
test('empty or overlong goals and notes are rejected before a request is sent', () => {
  for (const title of ['', '   ', 'a'.repeat(201)]) assert.throws(() => goalFields({ title }))
  assert.throws(() => goalFields({ title: 'Art', notes: 'a'.repeat(20001) }))
  assert.equal(goalFields({ title: 'a'.repeat(200), notes: 'a'.repeat(20000) }).notes.length, 20000)
})
