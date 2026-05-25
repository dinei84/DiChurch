/* global React, Icon, MAv, MTag, MBtn, MTopBar, MSection, MCard, MFAB, MEMBERS, MINISTRY_TONE */

// =============================================================================
// Mobile · MEMBROS flow
// 1. List       — searchable list with grouping (active vs visitors)
// 2. Profile    — expanded profile w/ engagement & timeline
// 3. Onboarding — 3-step wizard for adding a new member
// =============================================================================

function MembersList({ onMemberTap, onAdd }) {
  const [search, setSearch] = React.useState('');
  const visible = MEMBERS.filter(m => m.name.toLowerCase().includes(search.toLowerCase()));
  const active = visible.filter(m => m.status === 'active');
  const visitors = visible.filter(m => m.status === 'pending');
  const inactive = visible.filter(m => m.status === 'inactive');

  return (
    <>
      <MTopBar
        title="Pessoas"
        leftAction={<button style={iconBtnStyle()}><Icon name="filter" size={18} /></button>}
        action={<button onClick={onAdd} style={iconBtnStyle()}><Icon name="plus" size={20} /></button>}
      />
      <div style={{ padding: '10px 16px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', background: '#fff', borderRadius: 12, border: '1px solid rgba(15,23,42,0.05)' }}>
          <Icon name="search" size={16} style={{ color: '#6E7689' }} />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Buscar por nome, e-mail, ministério…"
            style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'inherit', fontSize: 14, color: '#0B1020' }}
          />
        </div>
        {/* Filter chips */}
        <div style={{ display: 'flex', gap: 6, marginTop: 10, overflow: 'auto', scrollbarWidth: 'none' }}>
          {['Todos', 'Louvor', 'Kids', 'Mídia', 'Jovens', 'Ensino', 'Recepção'].map((t, i) => (
            <span key={t} style={{
              padding: '5px 11px', borderRadius: 999, fontSize: 12, fontWeight: 600,
              background: i === 0 ? '#4F46E5' : '#fff',
              color: i === 0 ? '#fff' : '#1F2433',
              border: i === 0 ? 'none' : '1px solid rgba(15,23,42,0.05)',
              whiteSpace: 'nowrap',
            }}>{t}</span>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '16px 0' }}>
        {/* Quick stats */}
        <div style={{ padding: '0 16px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 14 }}>
          <Stat label="Ativos" value={active.length} color="#16A364" />
          <Stat label="Visitantes" value={visitors.length} color="#D97706" />
          <Stat label="Aniversariantes" value="5" color="#F59E0B" />
        </div>

        <MSection title={`Ativos · ${active.length}`} />
        <div style={{ marginTop: 4 }}>
          {active.map(m => <MemberRow key={m.id} m={m} onClick={() => onMemberTap(m.id)} />)}
        </div>

        {visitors.length > 0 && (
          <>
            <MSection title={`Visitantes · ${visitors.length}`} style={{ marginTop: 18 }} />
            <div style={{ marginTop: 4 }}>
              {visitors.map(m => <MemberRow key={m.id} m={m} onClick={() => onMemberTap(m.id)} />)}
            </div>
          </>
        )}
        {inactive.length > 0 && (
          <>
            <MSection title={`Inativos · ${inactive.length}`} style={{ marginTop: 18 }} />
            <div style={{ marginTop: 4 }}>
              {inactive.map(m => <MemberRow key={m.id} m={m} onClick={() => onMemberTap(m.id)} />)}
            </div>
          </>
        )}
        <div style={{ height: 24 }} />
      </div>
    </>
  );
}

function Stat({ label, value, color }) {
  return (
    <div style={{ padding: 12, borderRadius: 12, background: '#fff', border: '1px solid rgba(15,23,42,0.05)' }}>
      <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#6E7689' }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 2 }}>
        <span style={{ fontSize: 22, fontWeight: 700, color: '#0B1020', letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>{value}</span>
      </div>
      <div style={{ width: 24, height: 3, borderRadius: 999, background: color, marginTop: 4 }} />
    </div>
  );
}

function MemberRow({ m, onClick }) {
  return (
    <button onClick={onClick} style={{ width: '100%', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 12, background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left' }}>
      <MAv name={m.name} color={m.color} size={40} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#0B1020' }}>{m.name}</div>
        <div style={{ fontSize: 11.5, color: '#6E7689', marginTop: 2 }}>{m.role} · {m.ministry}</div>
      </div>
      <MTag tone={MINISTRY_TONE[m.ministry] || 'info'} size="sm" dot>{m.ministry}</MTag>
    </button>
  );
}

// ────────────── PROFILE ──────────────
function MemberProfile({ onBack, memberId, initialTab = 'overview' }) {
  const m = MEMBERS.find(x => x.id === memberId) || MEMBERS[0];
  const [tab, setTab] = React.useState(initialTab);
  return (
    <>
      <div style={{ height: 200, background: `linear-gradient(135deg, ${m.color}, ${m.color}DD)`, position: 'relative', padding: '8px 12px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={onBack} style={{ ...iconBtnStyle(), background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', color: '#fff' }}><Icon name="chevronL" size={20} /></button>
          <div style={{ display: 'flex', gap: 6 }}>
            <button style={{ ...iconBtnStyle(), background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', color: '#fff' }}><Icon name="edit" size={18} /></button>
            <button style={{ ...iconBtnStyle(), background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', color: '#fff' }}><Icon name="more" size={18} /></button>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '0 16px 32px' }}>
        <div style={{ marginTop: -50, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, textAlign: 'center' }}>
          <MAv name={m.name} color={m.color} size={96} ring="#fff" />
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: '#0B1020', letterSpacing: '-0.02em' }}>{m.name}</h1>
            <p style={{ fontSize: 13, color: '#6E7689', marginTop: 2 }}>{m.role}</p>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
            <MTag tone={MINISTRY_TONE[m.ministry] || 'info'} dot>{m.ministry}</MTag>
            {m.status === 'active' && <MTag tone="success" dot>Ativo</MTag>}
            {tagsFor(m.id).map(t => (
              <span key={t} style={{ padding: '2px 8px', borderRadius: 999, background: '#EFF1F6', color: '#4F5668', fontSize: 11, fontWeight: 600 }}>{t}</span>
            ))}
          </div>
          {/* Action buttons row */}
          <div style={{ display: 'flex', gap: 8, width: '100%', marginTop: 8 }}>
            <ActionBtn icon="message" label="Mensagem" />
            <ActionBtn icon="bell"    label="Ligar" />
            <ActionBtn icon="calendar" label="Escalar" />
            <ActionBtn icon="more"    label="Mais" />
          </div>
        </div>

        {/* Tabs */}
        <div style={{ marginTop: 22, display: 'flex', gap: 4, padding: 4, background: '#EFF1F6', borderRadius: 12 }}>
          {['overview', 'timeline', 'groups'].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              flex: 1, padding: '7px 0', borderRadius: 9, border: 'none',
              background: tab === t ? '#fff' : 'transparent',
              color: tab === t ? '#0B1020' : '#6E7689',
              fontFamily: 'inherit', fontSize: 12.5, fontWeight: 600, cursor: 'pointer',
              boxShadow: tab === t ? '0 1px 2px rgba(15,23,42,0.06)' : 'none',
            }}>
              {t === 'overview' ? 'Visão' : t === 'timeline' ? 'Histórico' : 'Grupos'}
            </button>
          ))}
        </div>

        <div style={{ marginTop: 14 }}>
          {tab === 'overview' && <Overview m={m} />}
          {tab === 'timeline' && <Timeline />}
          {tab === 'groups'   && <Groups />}
        </div>
      </div>
    </>
  );
}

function ActionBtn({ icon, label }) {
  return (
    <button style={{
      flex: 1, padding: '10px 0', borderRadius: 12, border: 'none', background: '#fff',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
      cursor: 'pointer', fontFamily: 'inherit',
      border: '1px solid rgba(15,23,42,0.05)',
    }}>
      <Icon name={icon} size={16} style={{ color: '#4F46E5' }} />
      <span style={{ fontSize: 11, fontWeight: 600, color: '#0B1020' }}>{label}</span>
    </button>
  );
}

function Overview({ m }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Engagement */}
      <div>
        <div className="t-eyebrow" style={{ marginBottom: 8 }}>Engajamento · últ. 90 dias</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
          {[
            { lbl: 'Cultos',  v: '38', sub: '92% presença', color: '#16A364' },
            { lbl: 'Escalas', v: '12', sub: 'cumpridas',    color: '#4F46E5' },
            { lbl: 'Ofertas', v: 'R$ 940', sub: 'contribuído', color: '#F59E0B' },
            { lbl: 'Grupos',  v: '2', sub: 'ativo em',      color: '#7C3AED' },
          ].map(s => (
            <div key={s.lbl} style={{ padding: 12, borderRadius: 12, background: '#fff', border: '1px solid rgba(15,23,42,0.05)' }}>
              <div style={{ fontSize: 10, color: '#6E7689', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{s.lbl}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#0B1020', letterSpacing: '-0.02em', marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>{s.v}</div>
              <div style={{ fontSize: 11, color: '#6E7689' }}>{s.sub}</div>
              <div style={{ width: 20, height: 3, borderRadius: 999, background: s.color, marginTop: 6 }} />
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div>
        <div className="t-eyebrow" style={{ marginBottom: 8 }}>Contato</div>
        <MCard padded={false}>
          {[
            { icon: 'message', label: m.email },
            { icon: 'bell',    label: m.phone },
            { icon: 'cake',    label: `Aniversário · ${m.birthday}` },
            { icon: 'users',   label: `Membro desde ${new Date(m.joined).getFullYear()}` },
            { icon: 'pin2',    label: 'Vila Mariana · São Paulo' },
          ].map((r, i, arr) => (
            <div key={i} style={{ padding: '11px 14px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: i < arr.length - 1 ? '1px solid #EFF1F6' : 'none' }}>
              <span style={{ width: 30, height: 30, borderRadius: 8, background: '#F7F8FB', color: '#6E7689', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={r.icon} size={14} />
              </span>
              <span style={{ flex: 1, fontSize: 13, color: '#0B1020' }}>{r.label}</span>
              <Icon name="chevronR" size={14} style={{ color: '#CBD0DD' }} />
            </div>
          ))}
        </MCard>
      </div>
    </div>
  );
}

function Timeline() {
  const events = [
    { tone: 'success', icon: 'check',    title: 'Confirmou escala', detail: 'Culto da família · 17 de mai.', when: 'há 2 h' },
    { tone: 'info',    icon: 'edit',     title: 'Atualizou foto',   detail: 'Perfil',                         when: 'ontem' },
    { tone: 'gold',    icon: 'money',    title: 'Contribuiu',       detail: 'Oferta · R$ 120,00',             when: '8 de mai.' },
    { tone: 'info',    icon: 'users',    title: 'Entrou no grupo',  detail: 'Discipulado às terças',          when: '6 de mai.' },
    { tone: 'success', icon: 'calendar', title: 'Participou',       detail: 'Ensaio do louvor',               when: '5 de mai.' },
    { tone: 'gold',    icon: 'cake',     title: 'Aniversário',      detail: '14 de mai.',                     when: '30 de abr.' },
  ];
  const colors = { success: '#16A364', info: '#4F46E5', gold: '#F59E0B' };
  return (
    <div style={{ position: 'relative', paddingLeft: 14 }}>
      <div style={{ position: 'absolute', top: 6, bottom: 6, left: 6, width: 2, background: '#E3E6EE' }} />
      {events.map((e, i) => (
        <div key={i} style={{ position: 'relative', marginBottom: 14 }}>
          <span style={{
            position: 'absolute', left: -14, top: 0, width: 14, height: 14, borderRadius: 999,
            background: '#F7F8FB', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ width: 10, height: 10, borderRadius: 999, background: colors[e.tone] + '22', color: colors[e.tone], display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name={e.icon} size={7} />
            </span>
          </span>
          <div style={{ paddingLeft: 12, paddingBottom: 4 }}>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: '#0B1020' }}>{e.title} <span style={{ fontWeight: 400, color: '#6E7689' }}>· {e.when}</span></div>
            <div style={{ fontSize: 12, color: '#6E7689', marginTop: 2 }}>{e.detail}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Groups() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {[
        { name: 'Louvor', sub: 'Vocal principal · há 4 anos', icon: 'music', color: '#7C3AED' },
        { name: 'Discipulado às terças', sub: 'Líder · 12 participantes', icon: 'book', color: '#0891B2' },
        { name: 'Voluntários da limpeza', sub: 'Membro', icon: 'home', color: '#16A364' },
      ].map(g => (
        <div key={g.name} style={{ padding: 12, borderRadius: 12, background: '#fff', border: '1px solid rgba(15,23,42,0.05)', display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ width: 36, height: 36, borderRadius: 10, background: g.color + '18', color: g.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={g.icon} size={16} />
          </span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: '#0B1020' }}>{g.name}</div>
            <div style={{ fontSize: 11.5, color: '#6E7689' }}>{g.sub}</div>
          </div>
          <Icon name="chevronR" size={14} style={{ color: '#CBD0DD' }} />
        </div>
      ))}
    </div>
  );
}

function tagsFor(id) {
  const map = { m1: ['Líder', 'Batizado'], m2: ['Voluntária'], m3: ['Recepção'], m4: ['Diaconisa', 'Doadora'], m9: ['Pastor'] };
  return map[id] || ['Membro'];
}

// ────────────── ONBOARDING WIZARD ──────────────
function OnboardingWizard({ onBack, step: initialStep = 1, onFinish }) {
  const [step, setStep] = React.useState(initialStep);
  const [data, setData] = React.useState({ name: '', phone: '', ministry: 'Louvor', tags: ['Voluntário'], invite: true });
  const totalSteps = 3;

  return (
    <>
      <MTopBar
        onBack={step === 1 ? onBack : () => setStep(step - 1)}
        title={`Adicionar membro`}
        subtitle={`Passo ${step} de ${totalSteps}`}
      />
      {/* Progress */}
      <div style={{ padding: '12px 16px' }}>
        <div style={{ height: 6, background: '#EFF1F6', borderRadius: 999, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${(step / totalSteps) * 100}%`, background: '#4F46E5', borderRadius: 999, transition: 'width 280ms cubic-bezier(0.2,0.8,0.2,1)' }} />
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '8px 16px 100px' }}>
        {step === 1 && <Step1 data={data} setData={setData} />}
        {step === 2 && <Step2 data={data} setData={setData} />}
        {step === 3 && <Step3 data={data} setData={setData} />}
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '12px 16px 28px', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)', borderTop: '1px solid rgba(0,0,0,0.06)', zIndex: 5 }}>
        {step < totalSteps ? (
          <MBtn variant="primary" iconRight="chevronR" style={{ width: '100%' }} onClick={() => setStep(step + 1)}>Continuar</MBtn>
        ) : (
          <MBtn variant="primary" icon="check" style={{ width: '100%' }} onClick={() => onFinish(data)}>Adicionar à igreja</MBtn>
        )}
      </div>
    </>
  );
}

function Step1({ data, setData }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#0B1020', letterSpacing: '-0.02em', margin: 0 }}>Quem é a pessoa?</h2>
        <p style={{ fontSize: 13, color: '#6E7689', marginTop: 4 }}>Comece com o básico. Mais detalhes podem ser preenchidos depois.</p>
      </div>

      {/* Avatar uploader */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 96, height: 96, borderRadius: 999, background: 'linear-gradient(135deg, #EAF0FE, #FEF6E0)', border: '2px dashed #CBD0DD', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6E7689' }}>
          <Icon name="upload" size={28} />
        </div>
        <button style={{ fontSize: 12, fontWeight: 600, color: '#4F46E5', background: 'none', border: 'none', fontFamily: 'inherit' }}>Adicionar foto</button>
      </div>

      <Field label="Nome completo" placeholder="Ex.: Maria Eduarda Santos" value={data.name} onChange={v => setData({ ...data, name: v })} />
      <Field label="Telefone (WhatsApp)" placeholder="(11) 99876-5432" value={data.phone} onChange={v => setData({ ...data, phone: v })} icon="bell" />
      <Field label="E-mail (opcional)" placeholder="maria@email.com" icon="message" />
    </div>
  );
}

function Step2({ data, setData }) {
  const ministries = [
    { id: 'Louvor',   icon: 'music', color: '#7C3AED' },
    { id: 'Ensino',   icon: 'book',  color: '#0891B2' },
    { id: 'Kids',     icon: 'gift',  color: '#DB2777' },
    { id: 'Jovens',   icon: 'users', color: '#16A364' },
    { id: 'Recepção', icon: 'home',  color: '#D97706' },
    { id: 'Mídia',    icon: 'doc',   color: '#4F46E5' },
  ];
  const allTags = ['Voluntário', 'Líder', 'Visitante', 'Batizado', 'Discipulado', 'Doador', 'Idoso', 'Adolescente'];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#0B1020', letterSpacing: '-0.02em', margin: 0 }}>Em quais ministérios participa?</h2>
        <p style={{ fontSize: 13, color: '#6E7689', marginTop: 4 }}>Selecione um principal. Outros podem ser adicionados depois.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
        {ministries.map(m => (
          <button key={m.id} onClick={() => setData({ ...data, ministry: m.id })} style={{
            padding: 14, borderRadius: 14, cursor: 'pointer', fontFamily: 'inherit',
            background: data.ministry === m.id ? '#EAF0FE' : '#fff',
            border: data.ministry === m.id ? '1.5px solid #4F46E5' : '1.5px solid rgba(15,23,42,0.05)',
            display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10,
          }}>
            <span style={{ width: 32, height: 32, borderRadius: 8, background: m.color + '18', color: m.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name={m.icon} size={15} />
            </span>
            <span style={{ fontSize: 13.5, fontWeight: 600, color: '#0B1020' }}>{m.id}</span>
          </button>
        ))}
      </div>

      <div>
        <label style={{ fontSize: 12, fontWeight: 600, color: '#0B1020', marginBottom: 8, display: 'block' }}>Tags</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {allTags.map(t => {
            const active = data.tags.includes(t);
            return (
              <button key={t} onClick={() => setData({ ...data, tags: active ? data.tags.filter(x => x !== t) : [...data.tags, t] })} style={{
                padding: '5px 11px', borderRadius: 999, fontSize: 12, fontWeight: 600,
                background: active ? '#4F46E5' : '#fff',
                color: active ? '#fff' : '#1F2433',
                border: active ? 'none' : '1px solid rgba(15,23,42,0.05)',
                fontFamily: 'inherit', cursor: 'pointer',
              }}>{t}</button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Step3({ data, setData }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#0B1020', letterSpacing: '-0.02em', margin: 0 }}>Quase lá!</h2>
        <p style={{ fontSize: 13, color: '#6E7689', marginTop: 4 }}>Confira os dados e personalize as boas-vindas.</p>
      </div>

      <MCard style={{ padding: 16, background: '#F7F8FB', border: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <MAv name={data.name || 'Maria E. Santos'} color="#16A364" size={48} />
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#0B1020' }}>{data.name || 'Maria Eduarda Santos'}</div>
            <div style={{ fontSize: 12, color: '#6E7689' }}>{data.phone || '(11) 99876-5432'}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
          <MTag tone={MINISTRY_TONE[data.ministry] || 'info'} dot>{data.ministry}</MTag>
          {data.tags.map(t => (
            <span key={t} style={{ padding: '2px 8px', borderRadius: 999, background: '#fff', color: '#4F5668', fontSize: 11, fontWeight: 600 }}>{t}</span>
          ))}
        </div>
      </MCard>

      <div>
        <label style={{ fontSize: 12, fontWeight: 600, color: '#0B1020', marginBottom: 8, display: 'block' }}>Boas-vindas</label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 14, borderRadius: 12, background: '#fff', border: '1px solid rgba(15,23,42,0.05)', marginBottom: 8 }}>
          <input type="checkbox" checked={data.invite} onChange={() => setData({ ...data, invite: !data.invite })} style={{ accentColor: '#4F46E5', width: 18, height: 18 }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#0B1020' }}>Enviar convite para o app</div>
            <div style={{ fontSize: 11, color: '#6E7689' }}>Link via WhatsApp com instruções</div>
          </div>
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 14, borderRadius: 12, background: '#fff', border: '1px solid rgba(15,23,42,0.05)' }}>
          <input type="checkbox" defaultChecked style={{ accentColor: '#4F46E5', width: 18, height: 18 }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#0B1020' }}>Apresentar para o ministério</div>
            <div style={{ fontSize: 11, color: '#6E7689' }}>Avisa o líder de {data.ministry}</div>
          </div>
        </label>
      </div>
    </div>
  );
}

function Field({ label, placeholder, value, onChange, icon }) {
  return (
    <div>
      <label style={{ fontSize: 12, fontWeight: 600, color: '#0B1020', marginBottom: 6, display: 'block' }}>{label}</label>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', height: 44, background: '#fff', border: '1px solid rgba(15,23,42,0.08)', borderRadius: 12 }}>
        {icon && <Icon name={icon} size={16} style={{ color: '#6E7689' }} />}
        <input
          placeholder={placeholder} value={value || ''} onChange={e => onChange?.(e.target.value)}
          style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'inherit', fontSize: 14, color: '#0B1020' }}
        />
      </div>
    </div>
  );
}

Object.assign(window, { MembersList, MemberProfile, OnboardingWizard });
