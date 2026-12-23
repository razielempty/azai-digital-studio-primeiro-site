import { useState, type FormEvent, type ReactNode } from 'react'
import type { Language } from './contact'
import { availableSlots, canTransition, dateKey, demoClients, demoServices, seedBookings, shiftDay, timeLabel, minutes, type Booking, type BookingStatus, type Service } from './portal-model'
import './portal.css'

type IconName = 'grid' | 'calendar' | 'users' | 'spark' | 'wallet' | 'bolt' | 'arrow' | 'plus' | 'clock' | 'check' | 'bell' | 'reset' | 'external'
const iconPaths: Record<IconName, ReactNode> = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h3m3 0h2m-8 3h3"/></>,
  users: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-3a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v3M16 5a3 3 0 0 1 0 6m1 3a5 5 0 0 1 4 5v1"/></>,
  spark: <><path d="m12 3 2.8 6.2L21 12l-6.2 2.8L12 21l-2.8-6.2L3 12l6.2-2.8L12 3Z"/></>,
  wallet: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M17 10h4v5h-4a2.5 2.5 0 0 1 0-5Z"/></>,
  bolt: <path d="m13 2-9 12h7l-1 8 10-12h-7l0-8Z"/>,
  arrow: <path d="M19 12H5m6-6-6 6 6 6"/>,
  plus: <path d="M12 5v14M5 12h14"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 8-3 8-3 10h18c0-2-3-2-3-10M10 21h4"/></>,
  reset: <><path d="M4 10a8 8 0 1 1 2 8M4 4v6h6"/></>,
  external: <path d="M6 18 18 6M8 6h10v10"/>,
}
function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name]}</svg>
}
type Tab = 'dashboard' | 'agenda' | 'clients' | 'services' | 'finance' | 'automations'
const tabs: { id: Tab; icon: IconName; pt: string; en: string }[] = [
  { id: 'dashboard', icon: 'grid', pt: 'Visão geral', en: 'Overview' },
  { id: 'agenda', icon: 'calendar', pt: 'Agenda inteligente', en: 'Smart calendar' },
  { id: 'clients', icon: 'users', pt: 'Clientes', en: 'Clients' },
  { id: 'services', icon: 'spark', pt: 'Serviços', en: 'Services' },
  { id: 'finance', icon: 'wallet', pt: 'Financeiro', en: 'Finance' },
  { id: 'automations', icon: 'bolt', pt: 'Automações', en: 'Automations' },
]
const statusLabels = { pt: { pending: 'Pendente', confirmed: 'Confirmado', completed: 'Concluído', cancelled: 'Cancelado' }, en: { pending: 'Pending', confirmed: 'Confirmed', completed: 'Completed', cancelled: 'Cancelled' } }
type EventLog = { id: number; pt: string; en: string; detail: string }

export default function PortalDemo({ language }: { language: Language }) {
  const en = language === 'en'
  const tr = (pt: string, eng: string) => en ? eng : pt
  const today = dateKey()
  const [bookings, setBookings] = useState(() => seedBookings(today))
  const [services, setServices] = useState(() => demoServices.map(s => ({ ...s })))
  const [tab, setTab] = useState<Tab>('dashboard')
  const [view, setView] = useState<'team' | 'client'>('team')
  const [date, setDate] = useState(today)
  const [filter, setFilter] = useState<'all' | BookingStatus>('all')
  const [query, setQuery] = useState('')
  const [autoConfirm, setAutoConfirm] = useState(false)
  const [internalAlerts, setInternalAlerts] = useState(true)
  const [logs, setLogs] = useState<EventLog[]>([{ id: 0, pt: 'Solicitações recebidas pelo site', en: 'Requests received through website', detail: 'Studio Flow' }])
  const [notice, setNotice] = useState('')
  const [bookingForm, setBookingForm] = useState(false)
  const [client, setClient] = useState(demoClients[0])
  const [serviceId, setServiceId] = useState(demoServices[0].id)
  const [newDate, setNewDate] = useState(today)
  const [slot, setSlot] = useState('')
  const [receipt, setReceipt] = useState<Booking | null>(null)
  const [editing, setEditing] = useState<Service | null>(null)
  const [editError, setEditError] = useState('')
  const availableService = services.find(s => s.id === serviceId) || services[0]
  const slots = availableSlots(bookings, newDate, availableService.duration)
  const money = (n: number) => new Intl.NumberFormat(en ? 'en-US' : 'pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 2 }).format(n)
  const friendlyDate = (day: string) => new Intl.DateTimeFormat(en ? 'en-US' : 'pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(day + 'T12:00:00'))
  const shortDate = (day: string) => new Intl.DateTimeFormat(en ? 'en-US' : 'pt-BR', { day: 'numeric', month: 'short' }).format(new Date(day + 'T12:00:00'))
  const serviceName = (id: string) => services.find(s => s.id === id)?.[language] ?? id
  const todayBookings = bookings.filter(b => b.date === today && b.status !== 'cancelled')
  const pending = bookings.filter(b => b.status === 'pending')
  const completed = bookings.filter(b => b.status === 'completed')
  const expected = bookings.filter(b => b.status === 'confirmed' || b.status === 'pending')
  const revenue = completed.reduce((sum, b) => sum + b.price, 0)
  const expectedRevenue = expected.reduce((sum, b) => sum + b.price, 0)
  const addLog = (pt: string, eng: string, detail: string) => {
    if (internalAlerts) setLogs(previous => [{ id: Date.now() + previous.length, pt, en: eng, detail }, ...previous].slice(0, 12))
  }
  const navigate = (next: Tab) => { setTab(next); setView('team'); setQuery(''); setFilter('all'); setBookingForm(false); setEditing(null) }
  function startBooking(source: 'team' | 'client') {
    setClient(demoClients[0]); setServiceId(services[0].id); setNewDate(source === 'team' && date >= today && date <= shiftDay(today, 90) ? date : today); setSlot(''); setReceipt(null); setNotice('')
    if (source === 'client') { setView('client'); setBookingForm(false) } else { setView('team'); setTab('agenda'); setBookingForm(true) }
  }
  function addBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!demoClients.includes(client) || !slots.includes(slot)) { setNotice(tr('Selecione um horário disponível.', 'Choose an available time.')); return }
    const source = view
    const status = source === 'team' || autoConfirm ? 'confirmed' : 'pending'
    const b: Booking = { id: 'demo-' + Date.now(), client, serviceId: availableService.id, date: newDate, time: slot, duration: availableService.duration, price: availableService.price, status, source }
    // Recheck against the latest local calendar before updating; no real booking is sent.
    if (!availableSlots(bookings, newDate, availableService.duration).includes(slot)) return
    setBookings(prev => [...prev, b]); setDate(newDate); setSlot(''); setReceipt(b)
    addLog(status === 'confirmed' ? 'Reserva confirmada' : 'Nova solicitação de reserva', status === 'confirmed' ? 'Booking confirmed' : 'New booking request', client + ' · ' + slot)
    setNotice(tr('Reserva simulada registrada na agenda.', 'Demo booking added to the calendar.'))
    if (source === 'team') setBookingForm(false)
  }
  function changeStatus(booking: Booking, status: BookingStatus) {
    if (!canTransition(booking.status, status)) return
    setBookings(previous => previous.map(b => b.id === booking.id && canTransition(b.status, status) ? { ...b, status } : b))
    addLog('Status atualizado: ' + statusLabels.pt[status], 'Status updated: ' + statusLabels.en[status], booking.client + ' · ' + booking.time)
    setNotice(tr('Agenda atualizada.', 'Calendar updated.'))
  }
  function saveService(event: FormEvent) {
    event.preventDefault()
    if (!editing || !Number.isFinite(editing.price) || editing.price < 1 || editing.price > 10000 || ![15,30,45,60,75,90,105,120,135,150,165,180].includes(editing.duration)) { setEditError(tr('Confira o valor e a duração.', 'Check price and duration.')); return }
    setServices(previous => previous.map(s => s.id === editing.id ? editing : s)); setEditing(null); setEditError(''); setNotice(tr('Catálogo atualizado para novas reservas.', 'Catalog updated for new bookings.'))
    addLog('Catálogo de serviços atualizado', 'Service catalog updated', editing[language])
  }
  function reset() {
    setBookings(seedBookings(today)); setServices(demoServices.map(s => ({ ...s }))); setAutoConfirm(false); setInternalAlerts(true); setDate(today); setReceipt(null); setLogs([{ id: 0, pt: 'Solicitações recebidas pelo site', en: 'Requests received through website', detail: 'Studio Flow' }]); navigate('dashboard'); setNotice(tr('Demonstração reiniciada.', 'Demo reset.'))
  }
  const status = (b: Booking) => <span className={'pf-status pf-' + b.status}>{statusLabels[language][b.status]}</span>
  const rows = (list: Booking[], actions = true) => list.length ? <div className="pf-bookings">{[...list].sort((a,b) => (a.date + a.time).localeCompare(b.date + b.time)).map(b => <article className="pf-booking" key={b.id}>
    <div className="pf-time"><b>{b.time}</b><small>{timeLabel(minutes(b.time) + b.duration)}</small></div>
    <div className="pf-booking-person"><span className="pf-avatar">{b.client.split(' ').map(n => n[0]).join('')}</span><div><strong>{b.client}</strong><small>{serviceName(b.serviceId)} · {b.duration} min</small></div></div>
    <div className="pf-booking-status">{status(b)}<small>{b.source === 'client' ? tr('Site do cliente', 'Client website') : tr('Equipe', 'Team')}</small></div>
    {actions && <div className="pf-row-actions">{b.status === 'pending' && <button type="button" className="pf-small pf-positive" onClick={() => changeStatus(b, 'confirmed')}>{tr('Confirmar', 'Confirm')}</button>}{b.status === 'confirmed' && <button type="button" className="pf-small pf-positive" onClick={() => changeStatus(b, 'completed')}>{tr('Concluir', 'Complete')}</button>}{(b.status === 'pending' || b.status === 'confirmed') && <button type="button" className="pf-small" onClick={() => changeStatus(b, 'cancelled')}>{tr('Cancelar', 'Cancel')}</button>}</div>}
  </article>)}</div> : <p className="pf-empty">{tr('Nenhum agendamento encontrado.', 'No bookings found.')}</p>
  const renderBookingForm = () => <form className="pf-form" onSubmit={addBooking}>
    <div className="pf-form-grid"><label>{tr('Cliente fictício', 'Demo client')}<select value={client} onChange={e => setClient(e.target.value)}>{demoClients.map(c => <option key={c}>{c}</option>)}</select></label>
      <label>{tr('Procedimento', 'Service')}<select value={serviceId} onChange={e => { setServiceId(e.target.value); setSlot('') }}>{services.map(s => <option key={s.id} value={s.id}>{s[language]} · {money(s.price)}</option>)}</select></label>
      <label>{tr('Data', 'Date')}<input type="date" required min={today} max={shiftDay(today, 90)} value={newDate} onChange={e => { setNewDate(e.target.value); setSlot('') }}/></label>
      <label>{tr('Horário disponível', 'Available time')}<select required value={slot} onChange={e => setSlot(e.target.value)}><option value="">{tr('Selecione', 'Select')}</option>{slots.map(time => <option key={time}>{time}</option>)}</select></label></div>
    <div className="pf-form-total"><div><small>{tr('Duração e valor', 'Duration and price')}</small><strong>{availableService.duration} min · {money(availableService.price)}</strong></div><button className="pf-primary" disabled={!slots.includes(slot)} type="submit">{view === 'client' ? tr('Simular reserva', 'Simulate booking') : tr('Adicionar à agenda', 'Add to calendar')}<Icon name="plus" size={16}/></button></div>
    {slots.length === 0 && <p className="pf-empty">{tr('Não há horários disponíveis para esse serviço.', 'No available slots for this service.')}</p>}
  </form>

  const kpis = [
    { icon: 'calendar' as const, label: tr('Atendimentos hoje', 'Bookings today'), value: todayBookings.length, hint: tr('Na agenda do studio', 'On the studio calendar') },
    { icon: 'clock' as const, label: tr('Aguardando confirmação', 'Awaiting confirmation'), value: pending.length, hint: tr('Solicitações em aberto', 'Open requests') },
    { icon: 'check' as const, label: tr('Atendimentos concluídos', 'Completed bookings'), value: completed.length, hint: tr('Registros da demonstração', 'Demo records') },
    { icon: 'wallet' as const, label: tr('Receita realizada', 'Revenue collected'), value: money(revenue), hint: tr('Somente serviços concluídos', 'Completed services only') },
  ]
  const selectedBookings = bookings.filter(b => b.date === date && (filter === 'all' || b.status === filter) && (b.client + ' ' + serviceName(b.serviceId)).toLowerCase().includes(query.toLowerCase()))
  return <main className="pf" lang={en ? 'en' : 'pt-BR'}>
    <div className="pf-top"><a href="#projetos"><Icon name="arrow" size={17}/>{tr('Voltar à AZAI', 'Back to AZAI')}</a><span>{tr('Demonstração interativa · dados fictícios', 'Interactive demo · fictional data')}</span><button className="pf-reset" type="button" onClick={reset}><Icon name="reset" size={16}/>{tr('Reiniciar demo', 'Reset demo')}</button></div>
    <div className="pf-shell">
      <aside className="pf-sidebar">
        <div className="pf-brand"><span className="pf-brand-mark">S</span><div><strong>studio<span>flow.</span></strong><small>{tr('Portal colaborativo', 'Collaborative portal')}</small></div></div>
        <p className="pf-side-label">{tr('Espaço de trabalho', 'Workspace')}</p>
        <nav aria-label={tr('Navegação do portal', 'Portal navigation')}>{tabs.map(item => <button type="button" key={item.id} aria-current={view === 'team' && tab === item.id ? 'page' : undefined} onClick={() => navigate(item.id)}><Icon name={item.icon}/><span>{item[language]}</span>{item.id === 'agenda' && pending.length > 0 && <b aria-hidden="true">{pending.length}</b>}</button>)}</nav>
        <div className="pf-side-bottom"><span>{tr('Ambiente de demonstração', 'Demo workspace')}</span><div><span className="pf-avatar">EQ</span><div><strong>{tr('Equipe Studio', 'Studio team')}</strong><small>{tr('Perfil demonstrativo', 'Demo profile')}</small></div></div></div>
      </aside>
      <section className="pf-workspace">
        <header className="pf-header"><div className="pf-breadcrumb"><span>Studio Flow</span><span>/</span><strong>{view === 'client' ? tr('Site do cliente', 'Client website') : tabs.find(t => t.id === tab)?.[language]}</strong></div><div className="pf-view-switch" role="group" aria-label={tr('Perspectiva do sistema', 'System perspective')}><button type="button" aria-pressed={view === 'team'} onClick={() => {setView('team');setReceipt(null)}}>{tr('Portal da equipe', 'Team portal')}</button><button type="button" aria-pressed={view === 'client'} onClick={() => startBooking('client')}>{tr('Site do cliente', 'Client website')} <Icon name="external" size={13}/></button></div></header>
        <div className="pf-content">
        <div className="pf-notice" role="status" aria-live="polite">{notice}</div>
        {view === 'client' ? <>
          <section className="pf-client-hero"><div><span>{tr('STUDIO FLOW · RESERVAS', 'STUDIO FLOW · BOOKINGS')}</span><h1>{tr('Seu próximo momento de cuidado.', 'Your next moment of care.')}</h1><p>{tr('Experimente a jornada do cliente: reserve um horário e acompanhe seu registro no painel da equipe.', 'Try the customer journey: book a time and watch it appear in the team portal.')}</p></div><div className="pf-client-mark"><Icon name="spark" size={60}/></div></section>
          {receipt ? <section className="pf-panel pf-receipt"><span className="pf-receipt-icon"><Icon name="check" size={25}/></span><h2>{tr('Reserva simulada recebida!', 'Demo booking received!')}</h2><p>{receipt.client} · {serviceName(receipt.serviceId)} · {shortDate(receipt.date)} · {receipt.time}</p>{status(receipt)}<div className="pf-receipt-actions"><button className="pf-primary" onClick={() => {setView('team');setTab('agenda');setDate(receipt.date);setReceipt(null);setFilter('all')}}>{tr('Ver reserva no portal', 'View booking in portal')}<Icon name="external" size={16}/></button><button className="pf-secondary" onClick={() => startBooking('client')}>{tr('Outra reserva', 'New booking')}</button></div></section> : <section className="pf-panel"><div className="pf-panel-heading"><div><h2>{tr('Escolha seu horário', 'Choose your time')}</h2><p>{tr('Todos os campos são simulados. Não insira dados pessoais.', 'All fields are simulated. No personal details are needed.')}</p></div></div>{renderBookingForm()}</section>}
        </> : <>
          <div className="pf-page-head"><div><div className="pf-date"><Icon name="calendar" size={15}/>{friendlyDate(today)}</div><h1>{tab === 'dashboard' ? tr('Olá, equipe!', 'Hello, team!') : tabs.find(t => t.id === tab)?.[language]}</h1><p>{tab === 'dashboard' ? tr('Acompanhe os atendimentos e a operação do seu studio.', 'Track appointments and your studio operations.') : tr('Gerencie sua operação em um só lugar.', 'Manage your operations in one place.')}</p></div><button type="button" className="pf-primary" onClick={() => startBooking('team')}><Icon name="plus"/>{tr('Novo agendamento', 'New booking')}</button></div>
          {tab === 'dashboard' && <>
            <div className="pf-kpi-grid">{kpis.map(k => <article className="pf-kpi" key={k.label}><div><span>{k.label}</span><Icon name={k.icon}/></div><strong>{k.value}</strong><small>{k.hint}</small></article>)}</div>
            <div className="pf-dashboard-grid"><section className="pf-panel"><div className="pf-panel-heading"><div><h2>{tr('Agenda de hoje', 'Today’s calendar')}</h2><p>{tr('Atendimentos e solicitações', 'Bookings and requests')}</p></div><button className="pf-text-btn" onClick={() => {navigate('agenda');setDate(today)}}>{tr('Ver agenda', 'View calendar')} ↗</button></div>{rows(todayBookings, false)}</section><section className="pf-panel pf-activity"><div className="pf-panel-heading"><div><h2>{tr('Atividade recente', 'Recent activity')}</h2><p>{tr('Eventos do sistema', 'System events')}</p></div><Icon name="bell"/></div>{logs.slice(0, 5).map(log => <div className="pf-log" key={log.id}><span><Icon name="bolt" size={15}/></span><div><strong>{log[language]}</strong><small>{log.detail}</small></div></div>)}<button type="button" className="pf-secondary pf-activity-cta" onClick={() => startBooking('client')}>{tr('Testar site do cliente', 'Try client website')}<Icon name="external" size={15}/></button></section></div>
            <section className="pf-integrated"><div className="pf-flow-icon"><Icon name="bolt" size={27}/></div><div><h2>{tr('Site e equipe, trabalhando juntos.', 'Website and team, working together.')}</h2><p>{tr('Uma reserva no site do cliente aparece na agenda desta demonstração. Os horários ocupados são bloqueados automaticamente.', 'A booking on the customer website appears in this demo calendar. Occupied slots are automatically blocked.')}</p></div><button type="button" className="pf-secondary" onClick={() => navigate('automations')}>{tr('Ver automações', 'View automations')}<Icon name="external" size={15}/></button></section>
          </>}
          {tab === 'agenda' && <><section className="pf-panel"><div className="pf-panel-heading pf-agenda-heading"><div><h2>{friendlyDate(date)}</h2><p>{tr('Selecione o dia e acompanhe os horários.', 'Select the day and track appointments.')}</p></div><div className="pf-date-controls"><button className="pf-secondary" aria-label={tr('Dia anterior', 'Previous day')} onClick={() => setDate(shiftDay(date, -1))}>‹</button><input type="date" aria-label={tr('Data da agenda', 'Calendar date')} value={date} onChange={e => e.target.value && setDate(e.target.value)}/><button className="pf-secondary" aria-label={tr('Próximo dia', 'Next day')} onClick={() => setDate(shiftDay(date, 1))}>›</button><button className="pf-secondary" onClick={() => setDate(today)}>{tr('Hoje', 'Today')}</button></div></div>
            <div className="pf-filters"><input type="search" aria-label={tr('Buscar agendamento', 'Search bookings')} placeholder={tr('Buscar cliente ou serviço...', 'Search client or service...')} value={query} onChange={e => setQuery(e.target.value)}/><select aria-label={tr('Filtrar status', 'Filter status')} value={filter} onChange={e => setFilter(e.target.value as typeof filter)}><option value="all">{tr('Todos os status', 'All statuses')}</option>{Object.entries(statusLabels[language]).map(([id,label]) => <option value={id} key={id}>{label}</option>)}</select></div>{rows(selectedBookings)}</section>{bookingForm && <section className="pf-panel"><div className="pf-panel-heading"><h2>{tr('Adicionar agendamento manual', 'Add a manual booking')}</h2><button className="pf-text-btn" type="button" onClick={() => setBookingForm(false)}>{tr('Fechar', 'Close')}</button></div>{renderBookingForm()}</section>}</>}
          {tab === 'clients' && <section className="pf-panel"><div className="pf-panel-heading"><div><h2>{tr('Cadastro de clientes', 'Client records')}</h2><p>{tr('Perfis fictícios e histórico de atendimento.', 'Fictional profiles and booking history.')}</p></div><span className="pf-pill">{demoClients.length} {tr('clientes', 'clients')}</span></div><input className="pf-search-wide" type="search" aria-label={tr('Pesquisar cliente', 'Search clients')} placeholder={tr('Pesquisar cliente...', 'Search client...')} value={query} onChange={e => setQuery(e.target.value)}/><div className="pf-list">{demoClients.filter(c => c.toLowerCase().includes(query.toLowerCase())).map(c => {const visits = bookings.filter(b => b.client === c && b.status !== 'cancelled');return <article className="pf-list-row" key={c}><span className="pf-avatar">{c.split(' ').map(n => n[0]).join('')}</span><div><strong>{c}</strong><small>{visits.length} {tr('agendamentos', 'bookings')}</small></div><div><small>{tr('Concluídos', 'Completed')}</small><strong>{visits.filter(b => b.status === 'completed').length}</strong></div><div><small>{tr('Valor realizado', 'Revenue')}</small><strong>{money(visits.filter(b => b.status === 'completed').reduce((sum,b) => sum + b.price,0))}</strong></div></article>})}{!demoClients.some(c => c.toLowerCase().includes(query.toLowerCase())) && <p className="pf-empty">{tr('Nenhum cliente encontrado.', 'No clients found.')}</p>}</div></section>}
          {tab === 'services' && <section className="pf-panel"><div className="pf-panel-heading"><div><h2>{tr('Catálogo de serviços', 'Service catalog')}</h2><p>{tr('Valores e durações refletidos no site do cliente.', 'Prices and durations reflected on the customer website.')}</p></div></div><div className="pf-service-grid">{services.map(s => <article className="pf-service" key={s.id}><span><Icon name="spark" size={24}/></span><h3>{s[language]}</h3><small><Icon name="clock" size={14}/> {s.duration} min</small><div><strong>{money(s.price)}</strong><button type="button" className="pf-secondary" onClick={() => {setEditing({...s});setEditError('')}}>{tr('Editar', 'Edit')}</button></div></article>)}</div>{editing && <form className="pf-form pf-service-edit" onSubmit={saveService}><div className="pf-panel-heading"><h2>{tr('Editar', 'Edit')} {editing[language]}</h2><button type="button" className="pf-text-btn" onClick={() => setEditing(null)}>{tr('Fechar', 'Close')}</button></div><div className="pf-form-grid"><label>{tr('Valor (R$)', 'Price (BRL)')}<input type="number" required min="1" max="10000" step="0.01" value={editing.price} onChange={e => setEditing({...editing,price:Number(e.target.value)})}/></label><label>{tr('Duração (minutos)', 'Duration (minutes)')}<select value={editing.duration} onChange={e => setEditing({...editing,duration:Number(e.target.value)})}>{Array.from({length:12},(_,i)=>(i+1)*15).map(n => <option key={n}>{n}</option>)}</select></label></div>{editError && <p role="alert">{editError}</p>}<button className="pf-primary" type="submit">{tr('Salvar alterações', 'Save changes')}</button></form>}</section>}
          {tab === 'finance' && <><div className="pf-kpi-grid pf-finance-kpis"><article className="pf-kpi"><div><span>{tr('Receita realizada', 'Revenue collected')}</span><Icon name="wallet"/></div><strong>{money(revenue)}</strong><small>{tr('Serviços concluídos', 'Completed services')}</small></article><article className="pf-kpi"><div><span>{tr('Receita prevista', 'Expected revenue')}</span><Icon name="calendar"/></div><strong>{money(expectedRevenue)}</strong><small>{tr('Reservas pendentes e confirmadas', 'Pending and confirmed bookings')}</small></article><article className="pf-kpi"><div><span>{tr('Total de atendimentos', 'Total completed')}</span><Icon name="check"/></div><strong>{completed.length}</strong><small>{tr('Demonstração financeira', 'Finance demonstration')}</small></article></div><section className="pf-panel"><div className="pf-panel-heading"><div><h2>{tr('Receita por procedimento', 'Revenue by service')}</h2><p>{tr('Calculada a partir dos atendimentos concluídos.', 'Calculated from completed bookings.')}</p></div></div><div className="pf-chart">{services.map(s=>{const total=completed.filter(b=>b.serviceId===s.id).reduce((sum,b)=>sum+b.price,0);return <div key={s.id}><div><span>{s[language]}</span><strong>{money(total)}</strong></div><div className="pf-track"><span style={{width: (revenue === 0 ? 0 : total/revenue*100)+'%'}}/></div></div>})}</div></section></>}
          {tab === 'automations' && <><section className="pf-panel"><div className="pf-panel-heading"><div><h2>{tr('Regras de automação', 'Automation rules')}</h2><p>{tr('Ative regras e experimente o efeito nas próximas reservas. Nenhuma mensagem real é enviada.', 'Enable rules and try their effect on new bookings. No real messages are sent.')}</p></div></div><div className="pf-rule"><span className="pf-rule-icon"><Icon name="calendar"/></span><div><strong>{tr('Bloqueio de horários ocupados', 'Occupied slot protection')}</strong><p>{tr('Evita sobreposição de reservas considerando a duração do serviço.', 'Prevents overlapping bookings based on service duration.')}</p></div><span className="pf-status pf-confirmed">{tr('Ativo', 'Active')}</span></div><div className="pf-rule"><span className="pf-rule-icon"><Icon name="check"/></span><div><strong>{tr('Confirmação automática', 'Automatic confirmation')}</strong><p>{tr('Novas reservas do cliente entram como confirmadas quando ativada.', 'New customer bookings are confirmed when enabled.')}</p></div><button type="button" role="switch" aria-label={tr('Confirmação automática', 'Automatic confirmation')} aria-checked={autoConfirm} className="pf-switch" onClick={() => setAutoConfirm(!autoConfirm)}><span/></button></div><div className="pf-rule"><span className="pf-rule-icon"><Icon name="bell"/></span><div><strong>{tr('Notificações internas', 'Internal notifications')}</strong><p>{tr('Registra novas reservas e mudanças no histórico abaixo.', 'Logs new bookings and changes in the activity history.')}</p></div><button type="button" role="switch" aria-label={tr('Notificações internas', 'Internal notifications')} aria-checked={internalAlerts} className="pf-switch" onClick={() => setInternalAlerts(!internalAlerts)}><span/></button></div></section><section className="pf-panel"><div className="pf-panel-heading"><h2>{tr('Histórico de atividade', 'Activity history')}</h2><button className="pf-text-btn" onClick={() => startBooking('client')}>{tr('Testar reserva', 'Try booking')} ↗</button></div>{logs.map(log => <div className="pf-log" key={log.id}><span><Icon name="bolt" size={15}/></span><div><strong>{log[language]}</strong><small>{log.detail}</small></div></div>)}</section></>}
        </>}
        <footer className="pf-footer"><span>{tr('Conceito desenvolvido pela AZAI Digital Studio. Alterações válidas apenas nesta demonstração.', 'Concept developed by AZAI Digital Studio. Changes apply only to this demo.')}</span><a href="#contato">{tr('Quero um portal para minha empresa', 'I want a portal for my business')} <Icon name="external" size={14}/></a></footer>
        </div>
      </section>
    </div>
  </main>
}
