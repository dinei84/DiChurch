/* global React, Icon, MEMBERS, EVENTS, SCHEDULES, ANNOUNCEMENTS, MINISTRY_TONE */

// =============================================================================
// Three dashboard directions for DiChurch — all consume the same mock data.
// Each variant is a self-contained, ~1280×860 page meant to live inside a
// <DCArtboard>. They share data + brand tokens but diverge on layout, density,
// typography hierarchy, sidebar style and color weight.
// =============================================================================

// -------------- Shared mini helpers --------------
function vAvatar({ name, color, size = 32 }) {
  const initials = (name || '').split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
  return (
    <span style={{
      width: size, height: size, borderRadius: 999, background: color,
      color: '#fff', fontWeight: 600, fontSize: size * 0.38,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    }}>{initials}</span>
  );
}

// =============================================================================
// A. CORPORATE PREMIUM
// Linear / Vercel inspired. Dense info, restrained color, refined type, dark sidebar,
// subtle gold accent for highlights. Data viz takes center stage.
// =============================================================================
function DashboardCorporate() {
  const corpStyles = {
    bg: '#FAFAFB',
    surface: '#FFFFFF',
    border: '#E8E9EE',
    text: '#11131A',
    muted: '#666B7A',
    sidebar: '#11131A',
    sidebarMuted: '#7A7F8E',
    accent: '#F59E0B',
  };
  return (
    <div style={{ width: 1280, height: 860, display: 'flex', background: corpStyles.bg, color: corpStyles.text, fontFamily: 'Manrope, system-ui, sans-serif', overflow: 'hidden' }}>
      {/* Sidebar — dark, dense */}
      <aside style={{ width: 220, background: corpStyles.sidebar, color: '#fff', padding: 18, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
          <svg width="26" height="26" viewBox="0 0 48 48"><rect x="2" y="2" width="44" height="44" rx="10" fill="#4F46E5"/><path d="M14 13.5h11.2c6.4 0 11.3 4.6 11.3 10.5S31.6 34.5 25.2 34.5H14V13.5z" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round"/><circle cx="35" cy="14" r="3" fill="#F59E0B"/></svg>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '-0.02em' }}>DiChurch</div>
            <div style={{ fontSize: 10, color: corpStyles.sidebarMuted }}>Igreja Vida Nova</div>
          </div>
        </div>
        <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', color: corpStyles.sidebarMuted, textTransform: 'uppercase', marginBottom: 8 }}>Workspace</div>
        {[
          { icon: 'dashboard', label: 'Overview', active: true },
          { icon: 'users',     label: 'Membros',   count: 142 },
          { icon: 'calendar',  label: 'Escalas',   count: 3 },
          { icon: 'pin2',      label: 'Eventos' },
          { icon: 'message',   label: 'Comunicação', count: 12 },
          { icon: 'money',     label: 'Financeiro' },
        ].map(it => (
          <div key={it.label} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '7px 10px', borderRadius: 6,
            background: it.active ? 'rgba(255,255,255,0.08)' : 'transparent',
            color: it.active ? '#fff' : '#C8CCD8',
            fontSize: 12.5, fontWeight: it.active ? 600 : 500, marginBottom: 1,
          }}>
            <Icon name={it.icon} size={15} />
            <span style={{ flex: 1 }}>{it.label}</span>
            {it.count && <span style={{ fontSize: 10, color: corpStyles.sidebarMuted, fontFamily: 'JetBrains Mono' }}>{it.count}</span>}
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{ padding: '10px 8px', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: 8 }}>
          {vAvatar({ name: 'Renata Ferreira', color: '#4F46E5', size: 26 })}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 11.5, fontWeight: 600, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Renata Ferreira</div>
            <div style={{ fontSize: 10, color: corpStyles.sidebarMuted }}>Admin</div>
          </div>
        </div>
      </aside>

      <main style={{ flex: 1, padding: 28, overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 18 }}>
        {/* Topbar minimal */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ fontSize: 11, color: corpStyles.muted, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Overview · Mai 2026</div>
          <div style={{ width: 1, height: 14, background: corpStyles.border }} />
          <div style={{ display: 'flex', gap: 4 }}>
            {['Hoje', 'Semana', 'Mês', 'Trimestre'].map((t, i) => (
              <span key={t} style={{
                padding: '4px 10px', fontSize: 11.5, fontWeight: 500, borderRadius: 5,
                background: i === 1 ? corpStyles.text : 'transparent',
                color: i === 1 ? '#fff' : corpStyles.muted, cursor: 'pointer',
              }}>{t}</span>
            ))}
          </div>
          <div style={{ flex: 1 }} />
          <span style={{ fontSize: 11, color: corpStyles.muted, fontFamily: 'JetBrains Mono' }}>⌘K</span>
        </div>

        <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.025em', margin: 0 }}>Visão executiva</h1>

        {/* KPI row — dense, no icons, accent line on top */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {[
            { label: 'Membros ativos',    v: '142', d: '+8 vs. abril', dt: 'up' },
            { label: 'Engajamento',       v: '87%', d: '+4 pts',       dt: 'up' },
            { label: 'Receita mensal',    v: 'R$ 12.480', d: '+18%',   dt: 'up' },
            { label: 'Custos operacionais', v: 'R$ 4.215', d: '-4%',   dt: 'down' },
          ].map((k, i) => (
            <div key={i} style={{ background: corpStyles.surface, border: `1px solid ${corpStyles.border}`, borderTop: `2px solid ${i === 2 ? corpStyles.accent : corpStyles.text}`, borderRadius: 8, padding: 16 }}>
              <div style={{ fontSize: 10.5, color: corpStyles.muted, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6 }}>{k.label}</div>
              <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>{k.v}</div>
              <div style={{ fontSize: 11, color: k.dt === 'up' ? '#0A6940' : '#A11919', marginTop: 4, fontWeight: 500 }}>{k.dt === 'up' ? '↑ ' : '↓ '}{k.d}</div>
            </div>
          ))}
        </div>

        {/* Main 2-col */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr', gap: 14, flex: 1, minHeight: 0 }}>
          {/* Chart */}
          <div style={{ background: corpStyles.surface, border: `1px solid ${corpStyles.border}`, borderRadius: 8, padding: 18, display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>Crescimento</div>
                <div style={{ fontSize: 11, color: corpStyles.muted, marginTop: 2 }}>Membros, presenças e ofertas · últimos 6 meses</div>
              </div>
              <div style={{ display: 'flex', gap: 12, fontSize: 10.5, color: corpStyles.muted }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><span style={{ width: 10, height: 2, background: corpStyles.text }} /> Membros</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><span style={{ width: 10, height: 2, background: corpStyles.accent }} /> Ofertas</span>
              </div>
            </div>
            <ChartLine />
          </div>
          {/* Right column: priorities */}
          <div style={{ background: corpStyles.surface, border: `1px solid ${corpStyles.border}`, borderRadius: 8, padding: 18, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Prioridades</div>
            {[
              { sev: 'alta',  txt: '3 escalas sem confirmação para domingo' },
              { sev: 'média', txt: 'Conflito de agenda — Rafael F., 19h' },
              { sev: 'média', txt: 'Plano renova em 12/06 · R$ 89' },
              { sev: 'baixa', txt: '8 novos visitantes para cadastrar' },
            ].map((p, i) => (
              <div key={i} style={{
                padding: '10px 0', borderBottom: i < 3 ? `1px solid ${corpStyles.border}` : 'none',
                display: 'flex', gap: 10, alignItems: 'flex-start',
              }}>
                <span style={{
                  marginTop: 5, width: 6, height: 6, borderRadius: 999, flexShrink: 0,
                  background: p.sev === 'alta' ? '#DC2626' : p.sev === 'média' ? '#D97706' : '#9BA2B5',
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12.5, color: corpStyles.text, lineHeight: 1.4 }}>{p.txt}</div>
                  <div style={{ fontSize: 10.5, color: corpStyles.muted, marginTop: 3, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{p.sev}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

function ChartLine() {
  // 6 month data
  const months = ['Dez', 'Jan', 'Fev', 'Mar', 'Abr', 'Mai'];
  const m = [98, 108, 116, 124, 134, 142]; // members
  const o = [6.2, 7.0, 6.8, 9.4, 10.5, 12.5]; // money (k)
  const path = (vals, maxv, minv) => vals.map((v, i) => `${(i / (vals.length - 1)) * 100},${100 - ((v - minv) / (maxv - minv)) * 100}`).join(' L ');
  return (
    <div style={{ flex: 1, position: 'relative', minHeight: 0 }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: 'calc(100% - 30px)' }}>
        {[0, 25, 50, 75, 100].map(y => <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#E8E9EE" strokeWidth="0.15" />)}
        <path d={`M ${path(m, 142, 90)}`} stroke="#11131A" strokeWidth="0.5" fill="none" vectorEffect="non-scaling-stroke" />
        <path d={`M ${path(o, 13, 6)}`}   stroke="#F59E0B" strokeWidth="0.5" fill="none" strokeDasharray="2 1" vectorEffect="non-scaling-stroke" />
        {m.map((v, i) => <circle key={'m'+i} cx={(i / 5) * 100} cy={100 - ((v - 90) / 52) * 100} r="0.8" fill="#11131A" />)}
        {o.map((v, i) => <circle key={'o'+i} cx={(i / 5) * 100} cy={100 - ((v - 6) / 7) * 100} r="0.8" fill="#F59E0B" />)}
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#666B7A', fontFamily: 'JetBrains Mono', marginTop: 4 }}>
        {months.map(mo => <span key={mo}>{mo}</span>)}
      </div>
    </div>
  );
}

// =============================================================================
// B. ACOLHEDORA & AMIGÁVEL
// Warm cream background, larger photos, generous padding, conversational copy,
// pastel category cards, illustration-style empty hints. Feel of a community app.
// =============================================================================
function DashboardWarm() {
  const w = { bg: '#FAF6EF', surface: '#FFFFFF', border: '#F1E8D7', text: '#2A2017', muted: '#7A6A56', primary: '#4F46E5', accent: '#F59E0B' };
  return (
    <div style={{ width: 1280, height: 860, display: 'flex', background: w.bg, color: w.text, fontFamily: 'Manrope, system-ui, sans-serif', overflow: 'hidden' }}>
      <aside style={{ width: 230, background: w.surface, borderRight: `1px solid ${w.border}`, padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22, padding: '4px 8px' }}>
          <svg width="28" height="28" viewBox="0 0 48 48"><rect x="2" y="2" width="44" height="44" rx="14" fill="#4F46E5"/><path d="M14 13.5h11.2c6.4 0 11.3 4.6 11.3 10.5S31.6 34.5 25.2 34.5H14V13.5z" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round"/><circle cx="35" cy="14" r="3" fill="#F59E0B"/></svg>
          <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.02em' }}>DiChurch</div>
        </div>
        {[
          { icon: 'home', label: 'Início', active: true, color: '#4F46E5' },
          { icon: 'users', label: 'Nossa família', color: '#16A364' },
          { icon: 'calendar', label: 'Escalas', count: 3, color: '#7C3AED' },
          { icon: 'pin2', label: 'Eventos', color: '#D97706' },
          { icon: 'message', label: 'Mural', count: 12, color: '#DB2777' },
          { icon: 'money', label: 'Finanças', color: '#16A364' },
        ].map(it => (
          <div key={it.label} style={{
            display: 'flex', alignItems: 'center', gap: 11, padding: '10px 12px', borderRadius: 12,
            background: it.active ? '#EAF0FE' : 'transparent',
            color: it.active ? '#3730A3' : w.text, fontSize: 13.5, fontWeight: it.active ? 600 : 500,
            marginBottom: 4,
          }}>
            <span style={{ width: 28, height: 28, borderRadius: 8, background: it.active ? '#fff' : it.color + '14', color: it.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon name={it.icon} size={15} />
            </span>
            <span style={{ flex: 1 }}>{it.label}</span>
            {it.count && <span style={{ background: '#4F46E5', color: '#fff', fontSize: 10.5, fontWeight: 700, padding: '1px 7px', borderRadius: 999 }}>{it.count}</span>}
          </div>
        ))}
      </aside>

      <main style={{ flex: 1, padding: 28, overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 18 }}>
        {/* Big welcome banner */}
        <div style={{
          background: 'linear-gradient(120deg, #FFF6E0 0%, #FEF6E0 100%)',
          borderRadius: 22, padding: 24, display: 'flex', alignItems: 'center', gap: 18,
          border: `1px solid ${w.border}`,
        }}>
          <div style={{
            width: 56, height: 56, borderRadius: 999, background: '#F59E0B',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <Icon name="heart" size={28} style={{ color: '#fff' }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#92450C' }}>Boa tarde · Quinta, 14 de maio</div>
            <h1 style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', margin: '4px 0 2px', color: w.text }}>Que bom te ver de novo, Renata 🌿</h1>
            <p style={{ fontSize: 13.5, color: w.muted, margin: 0 }}>Sua igreja tem <strong style={{ color: w.text }}>2 eventos hoje</strong> e <strong style={{ color: w.text }}>3 aniversariantes</strong> esta semana.</p>
          </div>
          <button style={{ padding: '10px 16px', borderRadius: 12, background: '#4F46E5', color: '#fff', border: 'none', fontWeight: 600, fontFamily: 'inherit', fontSize: 13 }}>Novo aviso</button>
        </div>

        {/* Stats — pastel category cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
          {[
            { lbl: 'Nossa família', v: '142', sub: 'pessoas', color: '#16A364', bg: '#E4F6EC', icon: 'users' },
            { lbl: 'Eventos da semana', v: '6', sub: 'agendados', color: '#7C3AED', bg: '#F1ECFE', icon: 'pin2' },
            { lbl: 'Aniversariantes', v: '5', sub: 'em maio', color: '#DB2777', bg: '#FBE7F1', icon: 'cake' },
            { lbl: 'Voluntários ativos', v: '38', sub: 'esta semana', color: '#4F46E5', bg: '#EAF0FE', icon: 'heart' },
          ].map(k => (
            <div key={k.lbl} style={{ background: w.surface, border: `1px solid ${w.border}`, borderRadius: 18, padding: 18 }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: k.bg, color: k.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>
                <Icon name={k.icon} size={18} />
              </div>
              <div style={{ fontSize: 13, color: w.muted, fontWeight: 500 }}>{k.lbl}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 5, marginTop: 2 }}>
                <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>{k.v}</span>
                <span style={{ fontSize: 12, color: w.muted }}>{k.sub}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Two columns */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14, flex: 1, minHeight: 0 }}>
          <div style={{ background: w.surface, border: `1px solid ${w.border}`, borderRadius: 18, padding: 18, overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 14 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0, letterSpacing: '-0.01em' }}>Aniversariantes do mês</h3>
              <a style={{ fontSize: 12, fontWeight: 600, color: w.primary }}>Ver todos →</a>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
              {MEMBERS.filter(m => /mai/.test(m.birthday)).slice(0, 4).map(m => (
                <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 10, background: '#FEF6E0', borderRadius: 14 }}>
                  {vAvatar({ name: m.name, color: m.color, size: 40 })}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: w.text }}>{m.name.split(' ')[0]}</div>
                    <div style={{ fontSize: 11.5, color: w.muted }}>{m.role}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 11, color: '#92450C', fontWeight: 600 }}>{m.birthday}</div>
                    <button style={{ marginTop: 2, padding: '2px 8px', fontSize: 10.5, fontWeight: 600, borderRadius: 999, background: '#F59E0B', color: '#2A1F00', border: 'none', cursor: 'pointer' }}>Felicitar</button>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>Próximo culto</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 14, borderRadius: 14, background: 'linear-gradient(120deg, #EAF0FE, #FEF6E0)' }}>
                <div style={{ textAlign: 'center', minWidth: 50 }}>
                  <div style={{ fontSize: 10, fontWeight: 600, color: '#3730A3', textTransform: 'uppercase' }}>DOM</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: w.text, lineHeight: 1 }}>17</div>
                  <div style={{ fontSize: 10, color: w.muted }}>maio</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: w.text }}>Culto da família</div>
                  <div style={{ fontSize: 12, color: w.muted, marginTop: 2 }}>19:00 · Salão principal</div>
                </div>
                <button style={{ padding: '8px 14px', borderRadius: 10, background: '#4F46E5', color: '#fff', border: 'none', fontWeight: 600, fontFamily: 'inherit', fontSize: 12.5 }}>Confirmar</button>
              </div>
            </div>
          </div>

          <div style={{ background: w.surface, border: `1px solid ${w.border}`, borderRadius: 18, padding: 18, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0, marginBottom: 14, letterSpacing: '-0.01em' }}>Comunicados quentinhos</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1, overflow: 'hidden' }}>
              {ANNOUNCEMENTS.slice(0, 2).map(a => {
                const m = MEMBERS.find(m => m.id === a.author);
                return (
                  <div key={a.id} style={{ padding: 12, borderRadius: 14, background: '#FAF6EF', border: `1px solid ${w.border}` }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                      {vAvatar({ name: m.name, color: m.color, size: 26 })}
                      <span style={{ fontSize: 12, fontWeight: 600 }}>{m.name.split(' ')[0]}</span>
                      <span style={{ fontSize: 10.5, color: w.muted }}>· {a.date.split(' ')[1]}</span>
                      {a.pinned && <Icon name="pin" size={11} style={{ color: '#F59E0B' }} />}
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 3 }}>{a.title}</div>
                    <div style={{ fontSize: 12, color: w.muted, lineHeight: 1.45 }}>{a.body.slice(0, 90)}…</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// =============================================================================
// C. PRODUTIVIDADE SaaS MODERNA
// ClickUp / Asana / Notion productivity hybrid. Sidebar w/ groupings, inbox-style
// today panel, dense data, command bar, recent activity feed, quick action chips.
// =============================================================================
function DashboardProductivity() {
  const p = { bg: '#F7F8FB', surface: '#FFFFFF', border: '#E3E6EE', text: '#0B1020', muted: '#6E7689', primary: '#4F46E5' };
  return (
    <div style={{ width: 1280, height: 860, display: 'flex', background: p.bg, color: p.text, fontFamily: 'Manrope, system-ui, sans-serif', overflow: 'hidden' }}>
      <aside style={{ width: 240, background: p.surface, borderRight: `1px solid ${p.border}`, padding: 12, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px', marginBottom: 6 }}>
          <svg width="22" height="22" viewBox="0 0 48 48"><rect x="2" y="2" width="44" height="44" rx="10" fill="#4F46E5"/><path d="M14 13.5h11.2c6.4 0 11.3 4.6 11.3 10.5S31.6 34.5 25.2 34.5H14V13.5z" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round"/><circle cx="35" cy="14" r="3" fill="#F59E0B"/></svg>
          <div style={{ fontSize: 13, fontWeight: 700 }}>Vida Nova</div>
          <Icon name="chevronD" size={12} style={{ marginLeft: 'auto', color: p.muted }} />
        </div>
        {/* Search */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 10px', background: '#F7F8FB', borderRadius: 8, marginBottom: 10 }}>
          <Icon name="search" size={13} style={{ color: p.muted }} />
          <span style={{ fontSize: 12, color: p.muted, flex: 1 }}>Pesquisar…</span>
          <span style={{ fontSize: 9.5, color: p.muted, fontFamily: 'JetBrains Mono', padding: '1px 4px', background: '#fff', borderRadius: 3, border: `1px solid ${p.border}` }}>⌘K</span>
        </div>
        <div style={{ fontSize: 10, fontWeight: 600, color: p.muted, textTransform: 'uppercase', letterSpacing: '0.06em', padding: '8px 8px 4px' }}>Workspace</div>
        {[
          { icon: 'dashboard', label: 'Hoje', active: true },
          { icon: 'bell',  label: 'Inbox', count: 5 },
          { icon: 'check', label: 'Minhas tarefas', count: 3 },
        ].map(it => (
          <div key={it.label} style={navProdStyle(it.active)}>
            <Icon name={it.icon} size={14} /><span style={{ flex: 1 }}>{it.label}</span>
            {it.count && <span style={{ fontSize: 10.5, color: p.muted }}>{it.count}</span>}
          </div>
        ))}
        <div style={{ fontSize: 10, fontWeight: 600, color: p.muted, textTransform: 'uppercase', letterSpacing: '0.06em', padding: '10px 8px 4px' }}>Espaços</div>
        {[
          { icon: 'music',     label: 'Louvor',   dot: '#7C3AED' },
          { icon: 'gift',      label: 'Kids',     dot: '#DB2777' },
          { icon: 'doc',       label: 'Mídia',    dot: '#4F46E5' },
          { icon: 'book',      label: 'Ensino',   dot: '#0891B2' },
          { icon: 'users',     label: 'Jovens',   dot: '#16A364' },
        ].map(it => (
          <div key={it.label} style={navProdStyle(false)}>
            <span style={{ width: 8, height: 8, borderRadius: 999, background: it.dot, marginLeft: 3 }} />
            <span style={{ flex: 1 }}>{it.label}</span>
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <button style={{ padding: 8, fontSize: 12, color: p.muted, background: 'transparent', border: 'none', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Icon name="plus" size={13} /> Novo espaço
        </button>
      </aside>

      <main style={{ flex: 1, padding: 24, overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Top */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: p.muted }}>Hoje</div>
          <span style={{ color: '#CBD0DD' }}>/</span>
          <div style={{ fontSize: 12, fontWeight: 600, color: p.text }}>Visão geral</div>
          <div style={{ flex: 1 }} />
          <button style={chip()}><Icon name="filter" size={12} /> Filtrar</button>
          <button style={chip()}><Icon name="calendar" size={12} /> Mai 14, qui</button>
          <button style={{ ...chip(), background: p.primary, color: '#fff', border: 'none' }}><Icon name="plus" size={12} /> Adicionar</button>
        </div>

        {/* Two-column main */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 14, flex: 1, minHeight: 0 }}>
          {/* Today inbox */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minHeight: 0, overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
              <h2 style={{ fontSize: 22, fontWeight: 700, margin: 0, letterSpacing: '-0.025em' }}>Sua quinta-feira</h2>
              <span style={{ fontSize: 11.5, color: p.muted }}>9 itens · 3 prioritários</span>
            </div>
            <div style={{ background: p.surface, border: `1px solid ${p.border}`, borderRadius: 12, overflow: 'hidden', display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
              {/* Inbox header */}
              <div style={{ display: 'flex', gap: 16, padding: '10px 16px', borderBottom: `1px solid ${p.border}`, fontSize: 12 }}>
                <span style={{ fontWeight: 600, color: p.text, borderBottom: `2px solid ${p.text}`, paddingBottom: 4, marginBottom: -10 }}>Tudo · 9</span>
                <span style={{ color: p.muted }}>Escalas · 3</span>
                <span style={{ color: p.muted }}>Eventos · 2</span>
                <span style={{ color: p.muted }}>Mensagens · 4</span>
              </div>
              {/* Inbox rows */}
              <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                {[
                  { p: '#DC2626', tag: 'Urgente',    icon: 'alert',    title: 'Confirme 3 escalas para domingo · Culto da família', who: 'Lucas, Rafael, Patricia', time: '8:42' },
                  { p: '#4F46E5', tag: 'Escala',     icon: 'calendar', title: 'Ensaio do louvor — 19:30',                   who: 'Lucas A. confirmou', time: '8:30' },
                  { p: '#16A364', tag: 'Mensagem',   icon: 'message',  title: 'André: vamos antecipar a reunião para sábado às 9h?', who: 'Líderes · Grupo', time: '8:15' },
                  { p: '#F59E0B', tag: 'Aniversário',icon: 'gift',     title: 'Felipe Souza faz aniversário hoje', who: '22 de mai · envie uma mensagem', time: 'auto' },
                  { p: '#D97706', tag: 'Pendência',  icon: 'clock',    title: 'Plano renova em 12/06 · R$ 89 · ajuste o cartão',  who: 'Sistema', time: 'há 1 d' },
                  { p: '#4F46E5', tag: 'Mídia',      icon: 'doc',      title: 'Camila enviou 12 fotos do encontro de jovens', who: '#mídia', time: 'há 2 d' },
                ].map((r, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 16px', borderBottom: i < 5 ? `1px solid ${p.border}` : 'none' }}>
                    <input type="checkbox" style={{ accentColor: p.primary, width: 14, height: 14 }} />
                    <span style={{ width: 24, height: 24, borderRadius: 6, background: r.p + '18', color: r.p, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon name={r.icon} size={12} />
                    </span>
                    <span style={{ padding: '1px 7px', fontSize: 10, fontWeight: 600, borderRadius: 4, background: r.p + '14', color: r.p, flexShrink: 0 }}>{r.tag}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12.5, fontWeight: 500, color: p.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.title}</div>
                      <div style={{ fontSize: 10.5, color: p.muted, marginTop: 2 }}>{r.who}</div>
                    </div>
                    <span style={{ fontSize: 10.5, color: p.muted, fontFamily: 'JetBrains Mono' }}>{r.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minHeight: 0 }}>
            {/* Mini metrics */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {[
                { lbl: 'Membros', v: '142', d: '+8', up: true },
                { lbl: 'Engaj.', v: '87%', d: '+4 pts', up: true },
                { lbl: 'Pendentes', v: '3', d: 'esta semana', up: false },
                { lbl: 'Receita', v: 'R$ 12k', d: '+18%', up: true },
              ].map(k => (
                <div key={k.lbl} style={{ background: p.surface, border: `1px solid ${p.border}`, borderRadius: 10, padding: 12 }}>
                  <div style={{ fontSize: 10.5, color: p.muted, fontWeight: 500 }}>{k.lbl}</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}>
                    <span style={{ fontSize: 19, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{k.v}</span>
                    <span style={{ fontSize: 10, color: k.up ? '#0A6940' : p.muted, fontWeight: 600 }}>{k.d}</span>
                  </div>
                </div>
              ))}
            </div>
            {/* Activity feed */}
            <div style={{ background: p.surface, border: `1px solid ${p.border}`, borderRadius: 12, padding: 14, flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                <h3 style={{ fontSize: 13, fontWeight: 600, margin: 0 }}>Atividade da equipe</h3>
                <Icon name="more" size={14} style={{ color: p.muted }} />
              </div>
              <div style={{ flex: 1, overflow: 'hidden' }}>
                {[
                  { who: 'm9',  what: 'criou o evento', target: 'Reunião de líderes', when: 'há 5 min' },
                  { who: 'm1',  what: 'confirmou escala em', target: 'Culto da família', when: 'há 20 min' },
                  { who: 'm12', what: 'publicou no mural', target: 'Encontro de jovens', when: 'há 1 h' },
                  { who: 'm2',  what: 'editou', target: 'Material kids',         when: 'há 2 h' },
                  { who: 'm7',  what: 'subiu mídia em',  target: '#mídia',       when: 'ontem' },
                ].map((a, i) => {
                  const m = MEMBERS.find(x => x.id === a.who);
                  return (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '7px 0', borderBottom: i < 4 ? `1px solid ${p.border}` : 'none' }}>
                      {vAvatar({ name: m.name, color: m.color, size: 22 })}
                      <div style={{ fontSize: 11.5, color: p.text, lineHeight: 1.45, flex: 1 }}>
                        <strong style={{ fontWeight: 600 }}>{m.name.split(' ')[0]}</strong>{' '}{a.what}{' '}<strong style={{ fontWeight: 600 }}>{a.target}</strong>
                        <div style={{ fontSize: 10, color: p.muted, marginTop: 1 }}>{a.when}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function navProdStyle(active) {
  return {
    display: 'flex', alignItems: 'center', gap: 9,
    padding: '6px 9px', borderRadius: 6,
    background: active ? '#EAF0FE' : 'transparent',
    color: active ? '#3730A3' : '#1F2433',
    fontSize: 12.5, fontWeight: active ? 600 : 500, marginBottom: 1,
  };
}

function chip() {
  return {
    height: 28, padding: '0 10px', borderRadius: 7,
    background: '#fff', border: '1px solid #E3E6EE',
    color: '#1F2433', fontFamily: 'inherit', fontSize: 12, fontWeight: 500,
    display: 'inline-flex', alignItems: 'center', gap: 5, cursor: 'pointer',
  };
}

Object.assign(window, { DashboardCorporate, DashboardWarm, DashboardProductivity });
