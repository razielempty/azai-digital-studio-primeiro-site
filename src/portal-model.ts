export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled'
export type Service = { id: string; pt: string; en: string; duration: number; price: number }
export type Booking = { id: string; client: string; serviceId: string; date: string; time: string; duration: number; price: number; status: BookingStatus; source: 'client' | 'team' }
export const demoClients = ['Marina A.', 'Camila R.', 'Isabela M.', 'Fernanda L.', 'Beatriz S.', 'Sofia C.']
export const demoServices: Service[] = [
  { id: 'manicure', pt: 'Manicure clássica', en: 'Classic manicure', duration: 45, price: 45 },
  { id: 'pedicure', pt: 'Pedicure spa', en: 'Spa pedicure', duration: 60, price: 65 },
  { id: 'gel', pt: 'Esmaltação em gel', en: 'Gel polish', duration: 60, price: 90 },
  { id: 'design', pt: 'Nail design', en: 'Nail design', duration: 90, price: 120 },
]
export function dateKey(day = new Date()) { return [day.getFullYear(), String(day.getMonth() + 1).padStart(2, '0'), String(day.getDate()).padStart(2, '0')].join('-') }
export function shiftDay(date: string, amount: number) { const day = new Date(date + 'T12:00:00'); day.setDate(day.getDate() + amount); return dateKey(day) }
export function minutes(time: string) { const [hour, minute] = time.split(':').map(Number); return hour * 60 + minute }
export function timeLabel(value: number) { return String(Math.floor(value / 60)).padStart(2, '0') + ':' + String(value % 60).padStart(2, '0') }
export function availableSlots(bookings: Booking[], date: string, duration: number) {
  if (!date || !Number.isInteger(duration) || duration < 15 || duration > 180) return []
  return Array.from({ length: 36 }, (_, i) => 9 * 60 + i * 15)
    .filter(start => start + duration <= 18 * 60 && !bookings.some(b => b.date === date && b.status !== 'cancelled' && start < minutes(b.time) + b.duration && start + duration > minutes(b.time)))
    .map(timeLabel)
}
export function canTransition(from: BookingStatus, to: BookingStatus) {
  return (from === 'pending' && (to === 'confirmed' || to === 'cancelled')) || (from === 'confirmed' && (to === 'completed' || to === 'cancelled'))
}
export function seedBookings(today: string): Booking[] {
  const sample = (id: number, client: string, service: Service, time: string, status: BookingStatus, date = today): Booking => ({ id: 'demo-' + id, client, serviceId: service.id, date, time, duration: service.duration, price: service.price, status, source: id % 2 ? 'client' : 'team' })
  return [
    sample(1, demoClients[0], demoServices[0], '09:00', 'completed'),
    sample(2, demoClients[1], demoServices[2], '10:00', 'confirmed'),
    sample(3, demoClients[2], demoServices[1], '11:30', 'pending'),
    sample(4, demoClients[3], demoServices[3], '14:00', 'confirmed'),
    sample(5, demoClients[4], demoServices[0], '16:00', 'pending'),
    sample(6, demoClients[5], demoServices[2], '10:00', 'confirmed', shiftDay(today, 1)),
  ]
}
