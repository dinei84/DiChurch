/* global React, Icon, Card, Avatar, AvatarStack, Badge, Button, IconButton, MEMBERS, EVENTS, MINISTRY_TONE, SegmentedTabs */

function EventsPage() {
  const [view, setView] = React.useState('grid');
  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 1440, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <div className="t-eyebrow" style={{ marginBottom: 6 }}>Agenda</div>
          <h1 style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--fg-strong)' }}>Eventos</h1>
          <p style={{ fontSize: 13, color: 'var(--fg-muted)', marginTop: 4 }}>{EVENTS.length} eventos programados nas próximas 2 semanas.</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <SegmentedTabs value={view} onChange={setView} tabs={[
            { value: 'grid', label: 'Cards' },
            { value: 'list', label: 'Lista' },
          ]} />
          <Button variant="primary" icon="plus">Criar evento</Button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {EVENTS.map(e => <EventCard key={e.id} ev={e} />)}
      </div>
    </div>
  );
}

function EventCard({ ev }) {
  const m = MEMBERS.find(m => m.id === ev.responsible);
  const dateObj = new Date(ev.date);
  const day = dateObj.getDate();
  const monthLong = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'][dateObj.getMonth()];
  const weekday = ['domingo','segunda','terça','quarta','quinta','sexta','sábado'][dateObj.getDay()];

  // mock attendees (3-5 members) from the list
  const attendees = MEMBERS.slice(0, 5);

  // mock cover gradient by ministry
  const tone = MINISTRY_TONE[ev.ministry] || 'info';
  const covers = {
    info:     'linear-gradient(135deg,#4F46E5,#818CF8)',
    louvor:   'linear-gradient(135deg,#7C3AED,#A36BFF)',
    ensino:   'linear-gradient(135deg,#0891B2,#22B8DA)',
    kids:     'linear-gradient(135deg,#DB2777,#F472B6)',
    jovens:   'linear-gradient(135deg,#16A364,#34D399)',
    midia:    'linear-gradient(135deg,#4F46E5,#7C7BF0)',
    recepcao: 'linear-gradient(135deg,#D97706,#FBBF24)',
  };

  return (
    <Card padded={false} style={{ overflow: 'hidden', cursor: 'pointer' }}>
      <div style={{ height: 120, background: covers[tone], position: 'relative', padding: 14 }}>
        <div style={{ position: 'absolute', top: 14, left: 14, background: 'rgba(255,255,255,0.95)', borderRadius: 10, padding: '6px 10px', textAlign: 'center', backdropFilter: 'blur(4px)' }}>
          <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', color: '#4F46E5', letterSpacing: '0.06em' }}>{weekday.slice(0, 3)}</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--fg-strong)', lineHeight: 1 }}>{day}</div>
          <div style={{ fontSize: 9, fontWeight: 500, color: 'var(--fg-muted)', marginTop: 2 }}>{monthLong.slice(0, 3)}</div>
        </div>
        <div style={{ position: 'absolute', top: 14, right: 14 }}>
          {ev.status === 'confirmed' ? <Badge tone="success" dot>Confirmado</Badge> : <Badge tone="warning" dot>Em planejamento</Badge>}
        </div>
      </div>
      <div style={{ padding: 16 }}>
        <Badge tone={MINISTRY_TONE[ev.ministry] || 'neutral'}>{ev.ministry}</Badge>
        <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--fg-strong)', marginTop: 8 }}>{ev.title}</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 10, fontSize: 12, color: 'var(--fg-muted)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Icon name="clock" size={12} /> {ev.time}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Icon name="pin2" size={12} /> {ev.location}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <AvatarStack members={attendees} max={3} size="sm" />
            <span style={{ fontSize: 12, color: 'var(--fg-muted)', fontVariantNumeric: 'tabular-nums' }}>{ev.attendees} confirmados</span>
          </div>
          <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>Por {m?.name.split(' ')[0]}</span>
        </div>
      </div>
    </Card>
  );
}

Object.assign(window, { EventsPage });
