import test from 'node:test'
import assert from 'node:assert/strict'
import { validPhone, validateContact, confirmedSubmission } from '../src/contact.ts'

const valid = { name: 'Maria Costa', email: 'maria@example.test', phone: '+351 912 345 678', project: 'institutional', message: 'Preciso de um site para a empresa.' }
test('validates Brazilian and international numbers', () => {
  for (const number of ['(11) 99999-9999', '+55 11 99999-9999', '+351 912 345 678', '+1 (202) 555-0100']) assert.equal(validPhone(number), true)
  for (const number of ['123', '11111111111', 'call 123456789', '++5511987654321', '1234567890123456']) assert.equal(validPhone(number), false)
})
test('accepts an international lead and stable project ID in both languages', () => {
  assert.deepEqual(validateContact(valid, 'pt'), {})
  assert.deepEqual(validateContact(valid, 'en'), {})
})
test('rejects incomplete or oversized information', () => {
  const errors = validateContact({ name: 'x', email: 'a', phone: '0', project: 'bad', message: 'short' }, 'pt')
  assert.deepEqual(Object.keys(errors), ['name', 'email', 'phone', 'project', 'message'])
  assert.ok(validateContact({ ...valid, message: 'x'.repeat(2001) }, 'en').message)
})
test('requires explicit positive provider confirmation', () => {
  for (const payload of [null, {}, { success: false }, { success: 'false' }, { success: 1 }]) assert.equal(confirmedSubmission(true, payload), false)
  assert.equal(confirmedSubmission(false, { success: true }), false)
  assert.equal(confirmedSubmission(true, { success: true }), true)
  assert.equal(confirmedSubmission(true, { success: 'true' }), true)
})

test('accepts collaborative portal interest in both languages', () => {
  assert.deepEqual(validateContact({ ...valid, project: 'portal' }, 'pt'), {})
  assert.deepEqual(validateContact({ ...valid, project: 'portal' }, 'en'), {})
})
