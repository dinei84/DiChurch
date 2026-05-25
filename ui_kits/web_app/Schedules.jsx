/* global React, Icon, Card, Avatar, AvatarStack, Badge, Button, IconButton, SegmentedTabs, MEMBERS, SCHEDULES, EVENTS, MINISTRY_TONE */

function SchedulesPage({ state = 'normal' }) {
  const [view, setView] = React.useState('week');
  const [filters, setFilters] = React.useState({ Louvor: true, Mídia: true, Kids: true, Ensino: true, Recepção: true, Jovens: true });
  const [conflict, setConflict] = React.useState(null);
  const [conflictResolved, setConflictResolved] = React.useState(() => localStorage.getItem('dichurch:schedules:conflictResolved') === 'true');

  const toggle = (k) => setFilters({ ...filters, [k]: !filters[k] });

  if (state === 'loading') return <SchedulesLoading />;
  if (state === 'empty')   return <SchedulesEmpty />;
  if (state === 'error')   return <SchedulesError />;

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 1440, margin: '0 auto', minHeight: '100%' }}>
      <Header />

      {/* Toolbar */}
      <Card padded={false} style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 4 }}>
          <IconButton icon="chevronL" size="sm" />
          <IconButton icon="chevronR" size="sm" />
        </div>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg-strong)' }}>
          {view === 'month' ? 'Maio · 2026' : view === 'week' ? '13 a 19 de maio · 2026' : 'Quinta, 14 de maio'}
        </div>
        <span style={{ fontSize: 11.5, color: 'var(--brand-primary)', fontWeight: 600, padding: '2px 8px', background: 'var(--brand-primary-soft)', borderRadius: 6, cursor: 'pointer' }}>Hoje</span>
        <div style={{ flex: 1 }} />
        <SegmentedTabs value={view} onChange={setView} tabs={[
          { value: 'day',   label: 'Dia' },
          { value: 'week',  label: 'Semana' },
          { value: 'month', label: 'Mês' },
        ]} />
        <Button variant="secondary" size="sm" icon="filter">Filtrar</Button>
        <Button variant="primary" size="sm" icon="plus">Nova escala</Button>
      </Card>

      {/* Ministry filter chips */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--fg-muted)', marginRight: 4 }}>Ministérios:</span>
        {Object.keys(filters).map(k => (
          <button key={k} onClick={() => toggle(k)} style={chipStyle(filters[k], k)}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: dotFor(k) }} />
            {k}
            {filters[k] && <Icon name="check" size={11} />}
          </button>
        ))}
        <button onClick={() => setFilters(Object.fromEntries(Object.keys(filters).map(k => [k, false])))} style={{ fontSize: 11.5, color: 'var(--fg-muted)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', marginLeft: 4 }}>
          Limpar
        </button>
      </div>

      {/* Main view */}
      {view === 'week'  && <WeekGrid filters={filters} conflictResolved={conflictResolved} onConflictClick={setConflict} />}
      {view === 'month' && <MonthGrid filters={filters} />}
      {view === 'day'   && <DayView filters={filters} />}

      {/* Pending acceptances */}
      <PendingScheduleCard />

      {/* Conflict modal */}
      {conflict && <ConflictModal conflict={conflict} onClose={() => setConflict(null)} onResolve={() => {
        setConflictResolved(true);
        localStorage.setItem('dichurch:schedules:conflictResolved', 'true');
        setConflict(null);
      }} />}
    </div>
  );
}

function chipStyle(active, k) {
  return {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    height: 28, padding: '0 10px', borderRadius: 999,
    background: active ? 'var(--bg-surface)' : 'transparent',
    border: '1px solid ' + (active ? 'var(--border-default)' : 'var(--border-subtle)'),
    color: active ? 'var(--fg-strong)' : 'var(--fg-muted)',
    cursor: 'pointer', fontFamily: 'inherit',
    fontSize: 12, fontWeight: 500,
    opacity: active ? 1 : 0.55,
  };
}
function dotFor(k) { return { Louvor: '#7C3AED', Mídia: '#4F46E5', Kids: '#DB2777', Ensino: '#0891B2', 'Recepção': '#D97706', Jovens: '#16A364' }[k] || '#4F46E5'; }

function Header() {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
      <div>
        <div className="t-eyebrow" style={{ marginBottom: 6 }}>Operações</div>
        <h1 style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--fg-strong)' }}>Escalas</h1>
        <p style={{ fontSize: 13, color: 'var(--fg-muted)', marginTop: 4 }}>Organize voluntários por ministério e evento.</p>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button variant="secondary" icon="download">Exportar</Button>
        <Button variant="primary" icon="plus">Criar escala</Button>
      </div>
    </div>
  );
}

// ---------------- Week view ----------------
function WeekGrid({ filters, conflictResolved, onConflictClick }) {
  const days = [
    { label: 'qua', date: 13, isToday: false },
    { label: 'qui', date: 14, isToday: true },
    { label: 'sex', date: 15 },
    { label: 'sáb', date: 16 },
    { label: 'dom', date: 17, isHighlight: true },
    { label: 'seg', date: 18 },
    { label: 'ter', date: 19 },
  ];
  const eventsByDay = {
    14: [{ time: '19:30', title: 'Ensaio do louvor', ministry: 'Louvor', team: 5 }],
    15: [{ time: '20:00', title: 'Encontro de jovens', ministry: 'Jovens', team: 4 }],
    16: [{ time: '09:00', title: 'Reunião de líderes', ministry: 'Ensino', team: 6 }],
    17: [
      { time: '10:00', title: 'Culto kids',       ministry: 'Kids',   team: 4, pending: 1 },
      { time: '14:00', title: 'Mídia · ensaio',   ministry: 'Mídia',  team: 3 },
      { time: '19:00', title: 'Culto da família', ministry: 'Geral',  team: 12, pending: 2, conflict: true },
    ],
    19: [{ time: '20:00', title: 'Curso para batismo', ministry: 'Ensino', team: 2 }],
  };

  // Time rail
  const hours = ['07:00', '09:00', '11:00', '13:00', '15:00', '17:00', '19:00', '21:00'];

  return (
    <Card padded={false}>
      <div style={{ display: 'grid', gridTemplateColumns: '60px repeat(7, 1fr)' }}>
        {/* Day headers */}
        <div />
        {days.map((d, i) => (
          <div key={i} style={{
            padding: '12px 14px',
            background: d.isToday ? 'var(--brand-primary-soft)' : d.isHighlight ? 'var(--brand-accent-soft)' : 'transparent',
            borderRight: i < 6 ? '1px solid var(--border-subtle)' : 'none',
            borderBottom: '1px solid var(--border-subtle)',
          }}>
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase',
              color: d.isToday ? 'var(--brand-primary-press)' : d.isHighlight ? '#92450C' : 'var(--fg-muted)', marginBottom: 2 }}>{d.label}</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: d.isToday ? 'var(--brand-primary-press)' : d.isHighlight ? '#92450C' : 'var(--fg-strong)', letterSpacing: '-0.02em' }}>{d.date}</div>
          </div>
        ))}

        {/* Time rail + event cells */}
        {hours.map((h, hi) => (
          <React.Fragment key={hi}>
            <div style={{ padding: '8px 8px 0', fontSize: 10, color: 'var(--fg-muted)', fontFamily: 'JetBrains Mono', textAlign: 'right', borderTop: hi > 0 ? '1px dashed var(--border-subtle)' : 'none' }}>{h}</div>
            {days.map((d, di) => (
              <div key={di} style={{ minHeight: 44, padding: 4, borderRight: di < 6 ? '1px solid var(--border-subtle)' : 'none', borderTop: hi > 0 ? '1px dashed var(--border-subtle)' : 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>
                {(eventsByDay[d.date] || [])
                  .filter(e => h === bucketFor(e.time))
                  .filter(e => filters[e.ministry] !== false || e.ministry === 'Geral')
                  .map((e, ei) => <ScheduleBlock key={ei} ev={{ ...e, conflict: e.conflict && !conflictResolved }} onClick={() => e.conflict && !conflictResolved && onConflictClick({ ev: e, day: d })} />)}
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </Card>
  );
}

function bucketFor(time) {
  const h = parseInt(time);
  const buckets = [7, 9, 11, 13, 15, 17, 19, 21];
  const b = buckets.find(x => x >= h - 1 && x <= h + 1) || (h < 9 ? 7 : h < 11 ? 9 : h < 13 ? 11 : h < 15 ? 13 : h < 17 ? 15 : h < 19 ? 17 : h < 21 ? 19 : 21);
  return String(b).padStart(2, '0') + ':00';
}

function ScheduleBlock({ ev, onClick }) {
  const tone = MINISTRY_TONE[ev.ministry] || 'info';
  const colors = {
    info:     { bg: '#EAF0FE', fg: '#3730A3', border: '#4F46E5' },
    louvor:   { bg: '#F1ECFE', fg: '#5B27B5', border: '#7C3AED' },
    ensino:   { bg: '#E0F4F8', fg: '#066680', border: '#0891B2' },
    kids:     { bg: '#FBE7F1', fg: '#9D1758', border: '#DB2777' },
    jovens:   { bg: '#E4F6EC', fg: '#0A6940', border: '#16A364' },
    midia:    { bg: '#ECEBFD', fg: '#352FAA', border: '#4F46E5' },
    recepcao: { bg: '#FDF1DD', fg: '#92450C', border: '#D97706' },
  };
  const c = colors[tone];
  return (
    <div
      onClick={onClick}
      draggable
      style={{
        background: c.bg, borderLeft: `3px solid ${c.border}`,
        borderRadius: 6, padding: '6px 8px', cursor: 'grab',
        position: 'relative',
        boxShadow: ev.conflict ? '0 0 0 1.5px #DC2626' : 'none',
      }}
    >
      <div style={{ fontSize: 10.5, fontWeight: 700, color: c.fg }}>{ev.time}</div>
      <div style={{ fontSize: 11.5, fontWeight: 600, color: c.fg, marginTop: 1, lineHeight: 1.25 }}>{ev.title}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 5, fontSize: 10, color: c.fg, opacity: 0.85 }}>
        <Icon name="users" size={10} /> {ev.team}
        {ev.pending && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, color: '#92450C', marginLeft: 4 }}>
            <Icon name="alert" size={10} /> {ev.pending}
          </span>
        )}
        {ev.conflict && (
          <span style={{ position: 'absolute', top: -6, right: -6, width: 16, height: 16, borderRadius: 999, background: '#DC2626', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700 }}>!</span>
        )}
      </div>
    </div>
  );
}

// ---------------- Month view ----------------
function MonthGrid({ filters }) {
  // May 2026 — May 1 is Friday (weekday 5)
  const dayChips = {
    14: ['Louvor'],
    15: ['Jovens'],
    16: ['Ensino'],
    17: ['Kids', 'Mídia', 'Geral'],
    19: ['Ensino'],
    21: ['Ensino'],
    24: ['Geral', 'Louvor'],
    28: ['Louvor'],
    31: ['Geral'],
  };
  const cells = [];
  for (let i = -4; i <= 35; i++) cells.push(i);
  const today = 14;
  return (
    <Card padded={false}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', borderBottom: '1px solid var(--border-subtle)' }}>
        {['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map(w => (
          <div key={w} style={{ padding: '10px 12px', fontSize: 11, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--fg-muted)', textAlign: 'left' }}>{w}</div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gridAutoRows: 'minmax(96px, 1fr)' }}>
        {cells.slice(0, 35).map((d, i) => {
          const valid = d >= 1 && d <= 31;
          const isToday = d === today;
          const chips = (dayChips[d] || []).filter(m => filters[m] !== false || m === 'Geral');
          return (
            <div key={i} style={{
              padding: 8, borderRight: (i % 7 < 6) ? '1px solid var(--border-subtle)' : 'none',
              borderBottom: i < 28 ? '1px solid var(--border-subtle)' : 'none',
              background: isToday ? 'var(--brand-primary-soft)' : 'transparent',
              opacity: valid ? 1 : 0.4,
              display: 'flex', flexDirection: 'column', gap: 4,
              minHeight: 96,
            }}>
              <div style={{ fontSize: 11.5, fontWeight: isToday ? 700 : 500, color: isToday ? 'var(--brand-primary-press)' : valid ? 'var(--fg-default)' : 'var(--fg-subtle)' }}>
                {valid ? d : ''}
              </div>
              {chips.slice(0, 3).map((m, ci) => (
                <div key={ci} style={{
                  background: monthChipBg(m), color: monthChipFg(m),
                  fontSize: 10, fontWeight: 600, padding: '2px 6px', borderRadius: 4,
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  borderLeft: `2px solid ${dotFor(m)}`,
                }}>{m === 'Geral' ? 'Culto' : m}</div>
              ))}
              {chips.length > 3 && <div style={{ fontSize: 10, color: 'var(--fg-muted)' }}>+{chips.length - 3}</div>}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
function monthChipBg(m) { return { Louvor: '#F1ECFE', Kids: '#FBE7F1', Midia: '#ECEBFD', 'Mídia': '#ECEBFD', Ensino: '#E0F4F8', Jovens: '#E4F6EC', 'Recepção': '#FDF1DD', Geral: '#EAF0FE' }[m] || '#EFF1F6'; }
function monthChipFg(m) { return { Louvor: '#5B27B5', Kids: '#9D1758', 'Mídia': '#352FAA', Ensino: '#066680', Jovens: '#0A6940', 'Recepção': '#92450C', Geral: '#3730A3' }[m] || '#4F5668'; }

// ---------------- Day view ----------------
function DayView({ filters }) {
  const slots = [];
  for (let h = 7; h <= 21; h++) slots.push(h);
  const events = [
    { start: 9, end: 11, title: 'Reunião de líderes',  ministry: 'Ensino' },
    { start: 19, end: 21.5, title: 'Ensaio do louvor', ministry: 'Louvor' },
  ].filter(e => filters[e.ministry] !== false);

  return (
    <Card padded={false} style={{ display: 'flex', overflow: 'hidden' }}>
      <div style={{ width: 80, padding: '12px 0', borderRight: '1px solid var(--border-subtle)', background: 'var(--bg-canvas)' }}>
        {slots.map(h => (
          <div key={h} style={{ height: 56, padding: '0 12px 0 0', fontSize: 10.5, color: 'var(--fg-muted)', fontFamily: 'JetBrains Mono', textAlign: 'right' }}>{String(h).padStart(2,'0')}:00</div>
        ))}
      </div>
      <div style={{ flex: 1, position: 'relative', padding: '12px 16px', minHeight: 56 * slots.length + 24 }}>
        {/* Now line */}
        <div style={{ position: 'absolute', top: 12 + (10.4 - 7) * 56, left: 0, right: 16, display: 'flex', alignItems: 'center', gap: 6, zIndex: 2 }}>
          <span style={{ width: 8, height: 8, borderRadius: 999, background: '#DC2626' }} />
          <div style={{ flex: 1, height: 1.5, background: '#DC2626' }} />
          <span style={{ fontSize: 10, fontFamily: 'JetBrains Mono', color: '#DC2626', fontWeight: 600 }}>10:24</span>
        </div>
        {/* Hour grid */}
        {slots.map(h => (
          <div key={h} style={{ position: 'absolute', top: 12 + (h - 7) * 56, left: 0, right: 0, borderTop: '1px dashed var(--border-subtle)' }} />
        ))}
        {/* Events */}
        {events.map((e, i) => {
          const top = 12 + (e.start - 7) * 56;
          const height = (e.end - e.start) * 56 - 4;
          return (
            <div key={i} style={{
              position: 'absolute', top, left: 8, right: 16, height,
              background: monthChipBg(e.ministry), borderRadius: 10,
              borderLeft: `3px solid ${dotFor(e.ministry)}`, padding: '10px 12px',
              boxShadow: 'var(--shadow-xs)',
            }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: monthChipFg(e.ministry) }}>{e.start.toString().padStart(2,'0')}:00 – {Math.floor(e.end)}:{((e.end - Math.floor(e.end)) * 60).toString().padStart(2,'0')}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: monthChipFg(e.ministry), marginTop: 4 }}>{e.title}</div>
              <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <AvatarStack members={MEMBERS.slice(0, 4)} size="sm" max={4} />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

// ---------------- Pending list ----------------
function PendingScheduleCard() {
  const pending = SCHEDULES.filter(s => s.status === 'pending' || s.status === 'declined');
  return (
    <Card padded={false}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div className="t-eyebrow" style={{ marginBottom: 4 }}>Aguardando resposta</div>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--fg-strong)' }}>{pending.length} convites pendentes</h3>
        </div>
        <Button variant="secondary" size="sm" icon="bell">Reenviar todos</Button>
      </div>
      {pending.map((s, i) => {
        const m = MEMBERS.find(m => m.id === s.memberId);
        return (
          <div key={s.id} style={{
            padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 12,
            borderBottom: i < pending.length - 1 ? '1px solid var(--border-subtle)' : 'none',
          }}>
            <Avatar name={m.name} color={m.color} size="md" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-strong)' }}>{m.name}</span>
                <Badge tone={MINISTRY_TONE[s.ministry] || 'neutral'} dot>{s.ministry}</Badge>
              </div>
              <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>{s.event} · {s.role} · convite enviado há 2 dias</div>
            </div>
            {s.status === 'pending' && <Badge tone="warning" dot>Pendente</Badge>}
            {s.status === 'declined' && <Badge tone="danger" dot>Recusou</Badge>}
            <div style={{ display: 'flex', gap: 6 }}>
              <IconButton icon="bell" size="sm" label="Cobrar resposta" />
              <IconButton icon="more" size="sm" />
            </div>
          </div>
        );
      })}
    </Card>
  );
}

// ---------------- Conflict modal ----------------
function ConflictModal({ conflict, onClose, onResolve }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'var(--scrim)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 300,
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        width: 480, background: 'var(--bg-surface)', borderRadius: 16, padding: 24,
        boxShadow: 'var(--shadow-xl)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--danger-soft)', color: 'var(--danger)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="alert" size={20} />
          </div>
          <div>
            <div className="t-eyebrow">Conflito de agenda</div>
            <h3 style={{ fontSize: 17, fontWeight: 600, color: 'var(--fg-strong)' }}>2 voluntários com horários sobrepostos</h3>
          </div>
        </div>
        <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', lineHeight: 1.5, marginBottom: 16 }}>
          No <strong style={{ color: 'var(--fg-default)' }}>Culto da família</strong> de domingo (19:00), Rafael Ferreira e Patricia Lima já estão em outras escalas ao mesmo tempo.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
          {[
            { name: 'Rafael Ferreira', color: '#4F46E5', conflict: 'Encontro de jovens · 18:00 – 22:00' },
            { name: 'Patricia Lima',   color: '#7C3AED', conflict: 'Ensaio do louvor · 19:30 – 21:30' },
          ].map(c => (
            <div key={c.name} style={{ padding: 12, borderRadius: 10, background: 'var(--bg-sunken)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <Avatar name={c.name} color={c.color} size="sm" />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-strong)' }}>{c.name}</div>
                <div style={{ fontSize: 11.5, color: 'var(--fg-muted)' }}>Sobrepõe com {c.conflict}</div>
              </div>
              <button style={{ padding: '5px 10px', fontSize: 11.5, fontWeight: 600, color: 'var(--brand-primary)', background: 'var(--brand-primary-soft)', border: 'none', borderRadius: 6, cursor: 'pointer', fontFamily: 'inherit' }}>Sugerir substituto</button>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <Button variant="ghost" onClick={onClose}>Decidir depois</Button>
          <Button variant="primary" icon="check" onClick={onResolve}>Resolver conflitos</Button>
        </div>
      </div>
    </div>
  );
}

// ---------------- States ----------------
function SchedulesLoading() {
  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 1440, margin: '0 auto' }}>
      <Header />
      <Card padded={false} style={{ padding: 16 }}>
        <Skeleton h={40} />
      </Card>
      <Card padded={false}>
        <div style={{ padding: 16, display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 12 }}>
          {Array.from({ length: 7 }).map((_, i) => <Skeleton key={i} h={70} />)}
        </div>
        <div style={{ padding: 16, display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 12 }}>
          {Array.from({ length: 14 }).map((_, i) => <Skeleton key={i} h={40} />)}
        </div>
      </Card>
    </div>
  );
}
function Skeleton({ h = 20, w = '100%' }) {
  return <div style={{
    height: h, width: w, borderRadius: 8,
    background: 'linear-gradient(90deg, var(--bg-sunken) 0%, var(--bg-hover) 50%, var(--bg-sunken) 100%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.4s infinite',
  }} />;
}

function SchedulesEmpty() {
  return (
    <div style={{ padding: 24, maxWidth: 1440, margin: '0 auto' }}>
      <Header />
      <Card style={{ padding: '60px 24px', marginTop: 16, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 64, height: 64, borderRadius: 16, background: 'var(--brand-primary-soft)', color: 'var(--brand-primary)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="calendar" size={32} />
        </div>
        <h2 style={{ fontSize: 18, fontWeight: 600, color: 'var(--fg-strong)' }}>Nenhuma escala criada ainda</h2>
        <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', maxWidth: 380, lineHeight: 1.5 }}>
          Comece criando a escala da próxima semana. Você pode convidar voluntários por ministério e acompanhar quem confirmou.
        </p>
        <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
          <Button variant="secondary" icon="doc">Ver modelo de escala</Button>
          <Button variant="primary" icon="plus">Criar primeira escala</Button>
        </div>
      </Card>
    </div>
  );
}

function SchedulesError() {
  return (
    <div style={{ padding: 24, maxWidth: 1440, margin: '0 auto' }}>
      <Header />
      <Card style={{ padding: '40px 24px', marginTop: 16, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, border: '1px solid var(--danger-soft)' }}>
        <div style={{ width: 56, height: 56, borderRadius: 14, background: 'var(--danger-soft)', color: 'var(--danger)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="alert" size={28} />
        </div>
        <h2 style={{ fontSize: 17, fontWeight: 600, color: 'var(--fg-strong)' }}>Não conseguimos carregar as escalas</h2>
        <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', maxWidth: 380, lineHeight: 1.5 }}>
          A conexão caiu enquanto buscávamos os dados. Suas alterações locais foram salvas.
        </p>
        <Button variant="primary" icon="check">Tentar novamente</Button>
      </Card>
    </div>
  );
}

Object.assign(window, { SchedulesPage });
