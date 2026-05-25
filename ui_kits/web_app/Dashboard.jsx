/* global React, Icon, Card, StatCard, Badge, Avatar, AvatarStack, Button, SectionHeader, MEMBERS, EVENTS, SCHEDULES, ANNOUNCEMENTS, MINISTRY_TONE */

function Dashboard({ onNavigate }) {
  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 1440, margin: '0 auto' }}>
      <DashboardHeader />

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        <StatCard label="Membros ativos"   value="142" delta="+8 este mês" icon="users"    iconBg="var(--brand-primary-soft)" iconColor="var(--brand-primary)" />
        <StatCard label="Eventos na semana" value="6"   delta="2 hoje"     icon="pin2"     iconBg="#FEF6E0" iconColor="#F59E0B" />
        <StatCard label="Escalas pendentes" value="3"   delta="resolva até qua." deltaTone="danger" icon="calendar" iconBg="var(--warning-soft)" iconColor="#D97706" />
        <StatCard label="Saldo do mês"      value="R$ 8.264" delta="+12% vs. abril" icon="trending" iconBg="var(--success-soft)" iconColor="var(--success)" />
      </div>

      {/* Main two-column */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 14, alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <NextEventsCard />
          <TodaySchedulesCard />
          <AnnouncementsCard />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <MiniCalendar />
          <BirthdaysCard />
          <QuickShortcuts onNavigate={onNavigate} />
        </div>
      </div>
    </div>
  );
}

function DashboardHeader() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
      <div>
        <div className="t-eyebrow" style={{ marginBottom: 6 }}>Quarta · 13 de mai. de 2026</div>
        <h1 style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--fg-strong)' }}>{greeting}, Renata.</h1>
        <p style={{ fontSize: 14, color: 'var(--fg-muted)', marginTop: 4 }}>Você tem <strong style={{ color: 'var(--fg-default)' }}>3 escalas</strong> aguardando resposta e <strong style={{ color: 'var(--fg-default)' }}>2 eventos</strong> hoje.</p>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button variant="secondary" icon="download">Exportar</Button>
        <Button variant="primary" icon="plus">Novo evento</Button>
      </div>
    </div>
  );
}

function NextEventsCard() {
  return (
    <Card padded={false}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div className="t-eyebrow" style={{ marginBottom: 4 }}>Próximos eventos</div>
          <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--fg-strong)' }}>Semana de 13 a 19 de maio</h3>
        </div>
        <a href="#" style={{ fontSize: 12, fontWeight: 600 }}>Ver agenda →</a>
      </div>
      <div>
        {EVENTS.slice(0, 4).map((e, i) => {
          const m = MEMBERS.find(m => m.id === e.responsible);
          const dateObj = new Date(e.date);
          const day = dateObj.getDate();
          const month = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'][dateObj.getMonth()];
          const weekday = ['dom','seg','ter','qua','qui','sex','sáb'][dateObj.getDay()];
          return (
            <div key={e.id} style={{
              padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 16,
              borderBottom: i < 3 ? '1px solid var(--border-subtle)' : 'none',
            }}>
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: 'var(--bg-sunken)', border: '1px solid var(--border-subtle)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', color: 'var(--brand-primary)', letterSpacing: '0.05em' }}>{weekday}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--fg-strong)', lineHeight: 1 }}>{day}</div>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg-strong)' }}>{e.title}</span>
                  <Badge tone={MINISTRY_TONE[e.ministry] || 'neutral'}>{e.ministry}</Badge>
                </div>
                <div style={{ display: 'flex', gap: 14, fontSize: 12, color: 'var(--fg-muted)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Icon name="clock" size={12} /> {e.time}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Icon name="pin2" size={12} /> {e.location}
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Avatar name={m?.name} color={m?.color} size="sm" />
                <span style={{ fontSize: 12, color: 'var(--fg-muted)', fontVariantNumeric: 'tabular-nums' }}>{e.attendees} pessoas</span>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function TodaySchedulesCard() {
  const todaySchedules = SCHEDULES.filter(s => s.date === '2026-05-17').slice(0, 5);
  const byMinistry = todaySchedules.reduce((acc, s) => {
    if (!acc[s.ministry]) acc[s.ministry] = [];
    acc[s.ministry].push(s);
    return acc;
  }, {});

  return (
    <Card padded={false}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div className="t-eyebrow" style={{ marginBottom: 4 }}>Escalas de domingo</div>
          <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--fg-strong)' }}>Culto da família · 19h</h3>
        </div>
        <a href="#" style={{ fontSize: 12, fontWeight: 600 }}>Editar escala →</a>
      </div>
      <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {Object.entries(byMinistry).map(([ministry, items]) => (
          <div key={ministry}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <Badge tone={MINISTRY_TONE[ministry] || 'neutral'} dot>{ministry}</Badge>
              <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>
                {items.filter(i => i.status === 'confirmed').length} de {items.length} confirmados
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {items.map(s => {
                const m = MEMBERS.find(m => m.id === s.memberId);
                const tone = s.status === 'confirmed' ? 'success' : s.status === 'pending' ? 'warning' : 'danger';
                const txt  = s.status === 'confirmed' ? 'Confirmado' : s.status === 'pending' ? 'Pendente' : 'Recusou';
                return (
                  <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 8px', borderRadius: 8, background: 'var(--bg-canvas)' }}>
                    <Avatar name={m.name} color={m.color} size="sm" />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--fg-strong)' }}>{m.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{s.role}</div>
                    </div>
                    <Badge tone={tone} dot>{txt}</Badge>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function AnnouncementsCard() {
  return (
    <Card padded={false}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div className="t-eyebrow" style={{ marginBottom: 4 }}>Comunicados recentes</div>
          <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--fg-strong)' }}>Mural da igreja</h3>
        </div>
        <Button variant="ghost" size="sm" icon="plus">Novo</Button>
      </div>
      <div>
        {ANNOUNCEMENTS.map((a, i) => {
          const m = MEMBERS.find(m => m.id === a.author);
          return (
            <div key={a.id} style={{
              padding: '14px 20px', display: 'flex', gap: 12,
              borderBottom: i < ANNOUNCEMENTS.length - 1 ? '1px solid var(--border-subtle)' : 'none',
            }}>
              <Avatar name={m.name} color={m.color} size="md" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-strong)' }}>{a.title}</span>
                  {a.pinned && <Icon name="pin" size={12} style={{ color: 'var(--brand-accent)' }} />}
                </div>
                <p style={{ fontSize: 12.5, color: 'var(--fg-default)', lineHeight: 1.4, marginBottom: 6 }}>{a.body}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 11, color: 'var(--fg-muted)' }}>
                  <span>{m.name.split(' ')[0]}</span>
                  <span>·</span>
                  <span>{a.date.split(' ')[1]}</span>
                  <span>·</span>
                  <span><Icon name="check" size={11} style={{ verticalAlign: -1, marginRight: 2 }} />{a.read} de {a.total} leram</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function MiniCalendar() {
  // May 2026 — May 1 is Friday (day 5)
  const days = Array.from({ length: 35 }, (_, i) => i - 4); // -4..30
  const today = 13;
  const eventDays = [14, 15, 16, 17, 21];
  return (
    <Card>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg-strong)' }}>Maio de 2026</h3>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button style={iconBtn}><Icon name="chevronL" size={14} /></button>
          <button style={iconBtn}><Icon name="chevronR" size={14} /></button>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2, fontSize: 10, color: 'var(--fg-muted)', textAlign: 'center', marginBottom: 4 }}>
        {['D','S','T','Q','Q','S','S'].map((d, i) => <div key={i} style={{ padding: 4, fontWeight: 600 }}>{d}</div>)}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2 }}>
        {days.map((d, i) => {
          const valid = d >= 1 && d <= 31;
          const isToday = d === today;
          const hasEvent = eventDays.includes(d);
          return (
            <button key={i} style={{
              aspectRatio: '1', border: 'none', borderRadius: 8,
              background: isToday ? 'var(--brand-primary)' : 'transparent',
              color: isToday ? '#fff' : valid ? 'var(--fg-default)' : 'var(--fg-subtle)',
              fontSize: 12, fontWeight: isToday ? 700 : 500,
              cursor: valid ? 'pointer' : 'default', position: 'relative',
              fontFamily: 'inherit',
            }}>
              {valid ? d : ''}
              {hasEvent && !isToday && (
                <span style={{ position: 'absolute', bottom: 4, left: '50%', transform: 'translateX(-50%)', width: 4, height: 4, borderRadius: 999, background: 'var(--brand-primary)' }} />
              )}
            </button>
          );
        })}
      </div>
    </Card>
  );
}

const iconBtn = {
  width: 26, height: 26, border: 'none', borderRadius: 8,
  background: 'var(--bg-sunken)', color: 'var(--fg-muted)',
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  cursor: 'pointer',
};

function BirthdaysCard() {
  const birthdays = MEMBERS.filter(m => /mai/.test(m.birthday)).slice(0, 4);
  return (
    <Card padded={false}>
      <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 8 }}>
        <Icon name="cake" size={16} style={{ color: 'var(--brand-accent)' }} />
        <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg-strong)', flex: 1 }}>Aniversariantes</h3>
        <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>maio</span>
      </div>
      <div style={{ padding: '8px 8px 12px' }}>
        {birthdays.map(m => (
          <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 8px', borderRadius: 8 }}>
            <Avatar name={m.name} color={m.color} size="sm" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--fg-strong)' }}>{m.name}</div>
              <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{m.role}</div>
            </div>
            <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--brand-accent)', fontVariantNumeric: 'tabular-nums' }}>{m.birthday}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function QuickShortcuts({ onNavigate }) {
  const shortcuts = [
    { icon: 'plus',    label: 'Novo membro',    color: 'var(--brand-primary)', page: 'members' },
    { icon: 'calendar',label: 'Criar escala',   color: '#8E5C9A', page: 'schedules' },
    { icon: 'message', label: 'Enviar recado',  color: 'var(--success)', page: 'communication' },
    { icon: 'money',   label: 'Lançar oferta',  color: 'var(--brand-accent)', page: 'finance' },
  ];
  return (
    <Card>
      <div className="t-eyebrow" style={{ marginBottom: 10 }}>Atalhos rápidos</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
        {shortcuts.map(s => (
          <button key={s.label} onClick={() => onNavigate?.(s.page)} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
            gap: 8, padding: 12, border: '1px solid var(--border-subtle)',
            borderRadius: 10, background: 'var(--bg-surface)',
            cursor: 'pointer', textAlign: 'left',
            fontFamily: 'inherit',
          }}>
            <span style={{
              width: 28, height: 28, borderRadius: 8,
              background: s.color + '18', color: s.color,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon name={s.icon} size={14} />
            </span>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--fg-strong)' }}>{s.label}</span>
          </button>
        ))}
      </div>
    </Card>
  );
}

Object.assign(window, { Dashboard });
