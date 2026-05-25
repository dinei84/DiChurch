/* global React, Icon, MAv, MTag, MBtn, MTopBar, MSection, MCard, MEMBERS, EVENTS, ANNOUNCEMENTS, MINISTRY_TONE */

// =============================================================================
// Mobile · DASHBOARD home
// Resumo objetivo: próxima escala, eventos do dia, aniversariantes, atalhos.
// =============================================================================

function MobileHome({ onScheduleTap, onMuralTap }) {
  return (
    <>
      {/* Custom header (no top bar) */}
      <div style={{ padding: '8px 16px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#6E7689' }}>Quinta · 14 de mai.</div>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: '#0B1020', letterSpacing: '-0.02em', margin: '2px 0 0' }}>Olá, Renata 👋</h1>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button style={{ ...iconBtnStyle(), background: '#fff', border: '1px solid rgba(15,23,42,0.05)' }}><Icon name="search" size={18} /></button>
            <span style={{ position: 'relative' }}>
              <button style={{ ...iconBtnStyle(), background: '#fff', border: '1px solid rgba(15,23,42,0.05)' }}><Icon name="bell" size={18} /></button>
              <span style={{ position: 'absolute', top: -2, right: -2, width: 10, height: 10, borderRadius: 999, background: '#DC2626', boxShadow: '0 0 0 2px #F7F8FB' }} />
            </span>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto', paddingBottom: 24 }}>
        {/* Hero — next schedule needs response */}
        <div style={{ padding: '14px 16px 0' }}>
          <div onClick={onScheduleTap} style={{
            padding: 18, borderRadius: 18, cursor: 'pointer',
            background: 'linear-gradient(135deg, #4F46E5 0%, #818CF8 100%)',
            position: 'relative', overflow: 'hidden', color: '#fff',
          }}>
            <span style={{ position: 'absolute', top: -40, right: -40, width: 160, height: 160, borderRadius: 999, background: 'radial-gradient(circle, rgba(200,165,82,0.3) 0%, transparent 60%)' }} />
            <div style={{ position: 'relative' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#FEF6E0', marginBottom: 6 }}>
                <Icon name="alert" size={12} /> Você tem 1 convite aguardando
              </div>
              <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em' }}>Culto da família</div>
              <div style={{ fontSize: 13, opacity: 0.9, marginTop: 2 }}>Vocal principal · domingo, 19h</div>
              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <button style={{ flex: 1, height: 38, borderRadius: 10, background: '#fff', color: '#3730A3', border: 'none', fontWeight: 600, fontSize: 13, fontFamily: 'inherit', cursor: 'pointer' }}>Confirmar</button>
                <button style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(255,255,255,0.2)', color: '#fff', border: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <Icon name="x" size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* KPIs row */}
        <div style={{ padding: '14px 16px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[
            { lbl: 'Suas escalas', v: '3', sub: 'esta semana', color: '#4F46E5' },
            { lbl: 'Pendentes',   v: '1', sub: 'aguardando',   color: '#D97706' },
          ].map(s => (
            <div key={s.lbl} style={{ padding: 14, borderRadius: 14, background: '#fff', border: '1px solid rgba(15,23,42,0.05)' }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: '#6E7689', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{s.lbl}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 5, marginTop: 4 }}>
                <span style={{ fontSize: 24, fontWeight: 700, color: '#0B1020', letterSpacing: '-0.02em' }}>{s.v}</span>
                <span style={{ fontSize: 11, color: s.color, fontWeight: 600 }}>{s.sub}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Quick shortcuts */}
        <MSection title="Atalhos rápidos" style={{ marginTop: 20 }} />
        <div style={{ padding: '0 16px', marginTop: 8, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {[
            { icon: 'check',    label: 'Confirmar', color: '#16A364' },
            { icon: 'calendar', label: 'Agenda',    color: '#4F46E5' },
            { icon: 'message',  label: 'Avisar',    color: '#7C3AED' },
            { icon: 'gift',     label: 'Felicitar', color: '#F59E0B' },
          ].map(s => (
            <button key={s.label} style={{ padding: '14px 4px', borderRadius: 14, background: '#fff', border: '1px solid rgba(15,23,42,0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer', fontFamily: 'inherit' }}>
              <span style={{ width: 32, height: 32, borderRadius: 10, background: s.color + '18', color: s.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={s.icon} size={15} />
              </span>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#0B1020' }}>{s.label}</span>
            </button>
          ))}
        </div>

        {/* Today's events */}
        <MSection title="Hoje" style={{ marginTop: 22 }} action={<span style={{ fontSize: 12, color: '#4F46E5', fontWeight: 600 }}>Ver agenda</span>} />
        <div style={{ padding: '0 16px', marginTop: 8, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {EVENTS.slice(2, 4).map(e => (
            <MCard key={e.id} style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 4, height: 36, borderRadius: 2, background: dotForMin(e.ministry), flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: '#0B1020' }}>{e.title}</div>
                <div style={{ fontSize: 11.5, color: '#6E7689', marginTop: 2 }}>{e.time} · {e.location}</div>
              </div>
              <MTag tone={MINISTRY_TONE[e.ministry] || 'info'} size="sm" dot>{e.ministry}</MTag>
            </MCard>
          ))}
        </div>

        {/* Aniversariantes */}
        <MSection title="Aniversariantes desta semana" style={{ marginTop: 22 }} />
        <div style={{ padding: '0 16px', marginTop: 8 }}>
          <MCard padded={false}>
            {MEMBERS.filter(m => /mai/.test(m.birthday)).slice(0, 3).map((m, i, arr) => (
              <div key={m.id} style={{ padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: i < arr.length - 1 ? '1px solid #EFF1F6' : 'none' }}>
                <MAv name={m.name} color={m.color} size={36} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#0B1020' }}>{m.name}</div>
                  <div style={{ fontSize: 11.5, color: '#6E7689' }}>{m.birthday}</div>
                </div>
                <button style={{ padding: '5px 11px', borderRadius: 999, fontSize: 11, fontWeight: 600, background: '#FEF6E0', color: '#78350F', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>Felicitar</button>
              </div>
            ))}
          </MCard>
        </div>

        {/* Mural preview */}
        <MSection title="Mural" style={{ marginTop: 22 }} action={<span style={{ fontSize: 12, color: '#4F46E5', fontWeight: 600 }}>Ver tudo</span>} />
        <div style={{ padding: '0 16px', marginTop: 8 }}>
          <MCard onClick={onMuralTap} style={{ padding: 14, borderLeft: '3px solid #DC2626' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <MAv name="André Oliveira" color="#0891B2" size={28} />
              <span style={{ fontSize: 12.5, fontWeight: 600, color: '#0B1020' }}>André Oliveira</span>
              <MTag tone="danger" size="sm" dot>Urgente</MTag>
            </div>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: '#0B1020', marginBottom: 2 }}>Mudança no horário do ensaio</div>
            <div style={{ fontSize: 12.5, color: '#6E7689' }}>O ensaio de quarta passa a começar às 19:30.</div>
          </MCard>
        </div>
      </div>
    </>
  );
}
function dotForMin(m) { return { Louvor: '#7C3AED', Kids: '#DB2777', Mídia: '#4F46E5', Jovens: '#16A364', Ensino: '#0891B2', Recepção: '#D97706', Geral: '#4F46E5' }[m] || '#4F46E5'; }

Object.assign(window, { MobileHome });
