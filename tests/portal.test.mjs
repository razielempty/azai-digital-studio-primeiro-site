import test from 'node:test'
import assert from 'node:assert/strict'
import { availableSlots, seedBookings, canTransition, shiftDay } from '../src/portal-model.ts'
const day = '2026-12-23'
test('blocks overlapping reservations, including pending requests and service duration', () => {
  const bookings = seedBookings(day)
  const slots = availableSlots(bookings, day, 60)
  assert.ok(!slots.includes('09:30'))
  assert.ok(!slots.includes('11:00'))
  assert.ok(slots.includes('12:30'))
  assert.ok(!slots.includes('17:15'))
})
test('cancelling releases the slot and reservations on other days do not block', () => {
  const bookings = seedBookings(day).map(b => ({ ...b, status: 'cancelled' }))
  assert.ok(availableSlots(bookings, day, 60).includes('09:00'))
  assert.ok(availableSlots(seedBookings(day), shiftDay(day, 1), 45).includes('09:00'))
})
test('only valid team status transitions are allowed', () => {
  assert.equal(canTransition('pending', 'confirmed'), true)
  assert.equal(canTransition('confirmed', 'completed'), true)
  assert.equal(canTransition('cancelled', 'confirmed'), false)
  assert.equal(canTransition('pending', 'completed'), false)
})
