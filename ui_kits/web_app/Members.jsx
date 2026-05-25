/* global React, Icon, Card, Avatar, AvatarStack, Badge, Button, IconButton, Input, SegmentedTabs, UnderlineTabs, MEMBERS, MINISTRY_TONE */

function MembersPage({ state = 'normal' }) {
  const [tab, setTab] = React.useState('all');
  const [selected, setSelected] = React.useState('m1');
  const [search, setSearch] = React.useState('');
  const [filtersOpen, setFiltersOpen] = React.useState(false);
  const [filters, setFilters] = React.useState({ ministries: [], tags: [], birthMonth: null });
  const [viewMode, setViewMode] = React.useState('list');
  const [extraMembers, setExtraMembers] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem('dichurch:members:extra') || '[]'); }
    catch (e) { return []; }
  });
  const [adding, setAdding] = React.useState(false);

  if (state === 'loading') return <MembersLoading />;
  if (state === 'empty')   return <MembersEmpty />;

  const allMembers = [...MEMBERS, ...extraMembers];
  let members = allMembers;
  if (tab === 'active') members = members.filter(m => m.status === 'active');
  if (tab === 'pending') members = members.filter(m => m.status === 'pending');
  if (tab === 'inactive') members = members.filter(m => m.status === 'inactive');
  if (search) members = members.filter(m => m.name.toLowerCase().includes(search.toLowerCase()) || m.email.toLowerCase().includes(search.toLowerCase()));
  if (filters.ministries.length) members = members.filter(m => filters.ministries.includes(m.ministry));

  const selectedMember = allMembers.find(m => m.id === selected);
  const addMember = (member) => {
    const next = [...extraMembers, member];
    setExtraMembers(next);
    try { localStorage.setItem('dichurch:members:extra', JSON.stringify(next)); } catch (e) {}
    setSelected(member.id);
    setAdding(false);
  };

  return (
    <div style={{ display: 'flex', height: '100%', minHeight: 0 }}>
      {/* Filters sidebar */}
      {filtersOpen && (
        <FiltersSidebar filters={filters} setFilters={setFilters} onClose={() => setFiltersOpen(false)} />
      )}

      {/* List pane */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', padding: 24, gap: 16, overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div className="t-eyebrow" style={{ marginBottom: 6 }}>Pessoas</div>
            <h1 style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--fg-strong)' }}>Membros</h1>
            <p style={{ fontSize: 13, color: 'var(--fg-muted)', marginTop: 4 }}>{allMembers.length} pessoas no total · {allMembers.filter(m => m.status === 'active').length} ativas</p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button variant="secondary" icon="upload">Importar CSV</Button>
            <Button variant="primary" icon="plus" onClick={() => setAdding(true)}>Adicionar membro</Button>
          </div>
        </div>

        <UnderlineTabs
          value={tab}
          onChange={setTab}
          tabs={[
            { value: 'all',      label: 'Todos',     count: allMembers.length },
            { value: 'active',   label: 'Ativos',    count: allMembers.filter(m => m.status === 'active').length },
            { value: 'pending',  label: 'Pendentes', count: allMembers.filter(m => m.status === 'pending').length },
            { value: 'inactive', label: 'Inativos',  count: allMembers.filter(m => m.status === 'inactive').length },
          ]}
        />

        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Input icon="search" placeholder="Pesquisar por nome, e-mail ou telefone…" value={search} onChange={e => setSearch(e.target.value)} style={{ flex: 1 }} />
          <Button variant={filtersOpen ? 'primary-soft' : 'secondary'} icon="filter" onClick={() => setFiltersOpen(!filtersOpen)}>
            Filtros{filters.ministries.length > 0 && ` · ${filters.ministries.length}`}
          </Button>
          <SegmentedTabs value={viewMode} onChange={setViewMode} tabs={[
            { value: 'list', label: 'Lista' },
            { value: 'grid', label: 'Cards' },
          ]} />
        </div>

        {/* Active filter chips */}
        {filters.ministries.length > 0 && (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {filters.ministries.map(m => (
              <span key={m} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 999, background: 'var(--brand-primary-soft)', color: 'var(--brand-primary-press)', fontSize: 12, fontWeight: 600 }}>
                Ministério: {m}
                <button onClick={() => setFilters({ ...filters, ministries: filters.ministries.filter(x => x !== m) })} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0, display: 'inline-flex' }}>
                  <Icon name="x" size={11} />
                </button>
              </span>
            ))}
          </div>
        )}

        {state === 'error' && (
          <div style={{ padding: 14, borderRadius: 10, background: 'var(--danger-soft)', color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
            <Icon name="alert" size={16} />
            <span style={{ flex: 1, color: 'var(--fg-default)' }}>Não foi possível sincronizar com o servidor. Mostrando dados em cache.</span>
            <button style={{ fontFamily: 'inherit', fontWeight: 600, fontSize: 12, color: 'var(--danger)', background: 'none', border: 'none', cursor: 'pointer' }}>Tentar novamente</button>
          </div>
        )}

        <div style={{ flex: 1, minHeight: 0, overflow: 'auto' }}>
          {viewMode === 'list' ? <MembersTable members={members} selected={selected} onSelect={setSelected} /> : <MembersGrid members={members} selected={selected} onSelect={setSelected} />}
        </div>
      </div>

      {adding && <AddMemberModal onClose={() => setAdding(false)} onAdd={addMember} />}

      {/* Profile pane — hide when filters open at constrained widths */}
      {selectedMember && !filtersOpen && (
        <div style={{
          width: 380, flexShrink: 0,
          borderLeft: '1px solid var(--border-subtle)',
          background: 'var(--bg-surface)',
          overflow: 'auto',
        }}>
          <MemberProfile member={selectedMember} />
        </div>
      )}
    </div>
  );
}

function AddMemberModal({ onClose, onAdd }) {
  const [form, setForm] = React.useState({ name: 'Ana Paula Martins', email: 'ana.paula@email.com', phone: '(11) 98888-2200', ministry: 'Recepção', role: 'Voluntária' });
  const update = (key, value) => setForm(current => ({ ...current, [key]: value }));
  const submit = () => {
    onAdd({
      id: 'new-' + Date.now(),
      name: form.name,
      role: form.role,
      ministry: form.ministry,
      phone: form.phone,
      email: form.email,
      status: 'active',
      birthday: '18 de jun.',
      joined: '2026-05-25',
      color: '#A64B2A',
    });
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'var(--scrim)', zIndex: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={onClose}>
      <div style={{ width: 520, background: 'var(--bg-surface)', borderRadius: 16, boxShadow: 'var(--shadow-xl)', border: '1px solid var(--border-subtle)', overflow: 'hidden' }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div className="t-eyebrow">Novo cadastro</div>
            <h3 style={{ fontSize: 17, fontWeight: 700, color: 'var(--fg-strong)', marginTop: 2 }}>Adicionar membro</h3>
          </div>
          <IconButton icon="x" onClick={onClose} />
        </div>
        <div style={{ padding: 20, display: 'grid', gap: 12 }}>
          <FieldLine label="Nome completo"><Input value={form.name} onChange={e => update('name', e.target.value)} /></FieldLine>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <FieldLine label="E-mail"><Input value={form.email} onChange={e => update('email', e.target.value)} /></FieldLine>
            <FieldLine label="Telefone"><Input value={form.phone} onChange={e => update('phone', e.target.value)} /></FieldLine>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <FieldLine label="Ministério">
              <select value={form.ministry} onChange={e => update('ministry', e.target.value)} style={selectInputStyle}>
                {['Louvor','Mídia','Kids','Recepção','Ensino','Jovens'].map(m => <option key={m}>{m}</option>)}
              </select>
            </FieldLine>
            <FieldLine label="Função"><Input value={form.role} onChange={e => update('role', e.target.value)} /></FieldLine>
          </div>
          <div style={{ padding: 12, borderRadius: 12, background: 'var(--brand-primary-soft)', color: 'var(--brand-primary-press)', fontSize: 12.5, lineHeight: 1.5 }}>
            Nesta demo, o cadastro é salvo no navegador e aparece imediatamente na lista.
          </div>
        </div>
        <div style={{ padding: '14px 20px', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <Button variant="ghost" onClick={onClose}>Cancelar</Button>
          <Button variant="primary" icon="check" onClick={submit}>Adicionar</Button>
        </div>
      </div>
    </div>
  );
}

function FieldLine({ label, children }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, fontWeight: 700, color: 'var(--fg-strong)' }}>
      {label}
      {children}
    </label>
  );
}

const selectInputStyle = {
  height: 38,
  padding: '0 12px',
  borderRadius: 10,
  border: '1px solid var(--border-default)',
  background: 'var(--bg-surface)',
  color: 'var(--fg-default)',
  fontFamily: 'inherit',
  fontSize: 14,
};

// ---------------- Filters sidebar ----------------
function FiltersSidebar({ filters, setFilters, onClose }) {
  const allMinistries = ['Louvor', 'Ensino', 'Kids', 'Jovens', 'Recepção', 'Mídia'];
  const allTags = ['Líder', 'Voluntário', 'Visitante', 'Batizado', 'Discipulado', 'Doador'];
  const months = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
  return (
    <aside style={{
      width: 240, flexShrink: 0, padding: 18,
      borderRight: '1px solid var(--border-subtle)',
      background: 'var(--bg-surface)',
      display: 'flex', flexDirection: 'column', gap: 16,
      overflow: 'auto',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, color: 'var(--fg-strong)' }}>Filtros avançados</h2>
        <IconButton icon="x" size="sm" onClick={onClose} />
      </div>
      <div>
        <div className="t-eyebrow" style={{ marginBottom: 8 }}>Ministério</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {allMinistries.map(m => (
            <label key={m} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13 }}>
              <input
                type="checkbox" checked={filters.ministries.includes(m)}
                onChange={() => setFilters({ ...filters, ministries: filters.ministries.includes(m) ? filters.ministries.filter(x => x !== m) : [...filters.ministries, m] })}
                style={{ accentColor: 'var(--brand-primary)', width: 14, height: 14 }}
              />
              <span style={{ width: 8, height: 8, borderRadius: 999, background: dotForMinistry(m) }} />
              <span style={{ flex: 1, color: 'var(--fg-default)' }}>{m}</span>
              <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{MEMBERS.filter(x => x.ministry === m).length}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <div className="t-eyebrow" style={{ marginBottom: 8 }}>Tags</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {allTags.map(t => (
            <button key={t} onClick={() => setFilters({ ...filters, tags: filters.tags.includes(t) ? filters.tags.filter(x => x !== t) : [...filters.tags, t] })} style={{
              padding: '4px 10px', borderRadius: 999, fontSize: 11.5, fontWeight: 500,
              background: filters.tags.includes(t) ? 'var(--brand-primary)' : 'var(--bg-sunken)',
              color: filters.tags.includes(t) ? '#fff' : 'var(--fg-default)',
              border: 'none', cursor: 'pointer', fontFamily: 'inherit',
            }}>{t}</button>
          ))}
        </div>
      </div>
      <div>
        <div className="t-eyebrow" style={{ marginBottom: 8 }}>Mês de aniversário</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }}>
          {months.map((mo, i) => (
            <button key={mo} onClick={() => setFilters({ ...filters, birthMonth: filters.birthMonth === i ? null : i })} style={{
              padding: '6px 0', borderRadius: 7, fontSize: 11.5, fontWeight: 600,
              background: filters.birthMonth === i ? 'var(--brand-primary)' : 'var(--bg-sunken)',
              color: filters.birthMonth === i ? '#fff' : 'var(--fg-default)',
              border: 'none', cursor: 'pointer', fontFamily: 'inherit',
            }}>{mo}</button>
          ))}
        </div>
      </div>
      <div>
        <div className="t-eyebrow" style={{ marginBottom: 8 }}>Idade do cadastro</div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <Input size="sm" placeholder="2018" style={{ flex: 1 }} />
          <span style={{ color: 'var(--fg-muted)', fontSize: 12 }}>até</span>
          <Input size="sm" placeholder="2026" style={{ flex: 1 }} />
        </div>
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ display: 'flex', gap: 8 }}>
        <Button variant="ghost" size="sm" style={{ flex: 1 }} onClick={() => setFilters({ ministries: [], tags: [], birthMonth: null })}>Limpar</Button>
        <Button variant="primary" size="sm" style={{ flex: 1 }}>Aplicar</Button>
      </div>
    </aside>
  );
}
function dotForMinistry(m) { return { Louvor: '#7C3AED', Mídia: '#4F46E5', Kids: '#DB2777', Ensino: '#0891B2', 'Recepção': '#D97706', Jovens: '#16A364' }[m] || '#4F46E5'; }

// ---------------- Table view ----------------
function MembersTable({ members, selected, onSelect }) {
  return (
    <Card padded={false} style={{ overflow: 'hidden' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ background: 'var(--bg-canvas)' }}>
            {['Nome', 'Ministério', 'Função', 'Tags', 'Contato', 'Status', ''].map(h => (
              <th key={h} style={{
                textAlign: 'left', padding: '10px 14px',
                fontSize: 11, fontWeight: 600, letterSpacing: '0.04em',
                textTransform: 'uppercase', color: 'var(--fg-muted)',
                borderBottom: '1px solid var(--border-subtle)',
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {members.map(m => (
            <tr key={m.id} onClick={() => onSelect(m.id)} style={{
              cursor: 'pointer',
              background: m.id === selected ? 'var(--brand-primary-soft)' : 'transparent',
              borderBottom: '1px solid var(--border-subtle)',
            }}>
              <td style={{ padding: '10px 14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Avatar name={m.name} color={m.color} size="sm" status={m.status === 'active' ? 'online' : undefined} />
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--fg-strong)' }}>{m.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>desde {new Date(m.joined).getFullYear()}</div>
                  </div>
                </div>
              </td>
              <td style={{ padding: '10px 14px' }}>
                <Badge tone={MINISTRY_TONE[m.ministry] || 'neutral'} dot>{m.ministry}</Badge>
              </td>
              <td style={{ padding: '10px 14px', color: 'var(--fg-default)' }}>{m.role}</td>
              <td style={{ padding: '10px 14px' }}>
                <div style={{ display: 'flex', gap: 4 }}>
                  {tagsFor(m).slice(0, 2).map(t => (
                    <span key={t} style={{ padding: '2px 7px', borderRadius: 999, background: 'var(--bg-sunken)', color: 'var(--fg-muted)', fontSize: 10.5, fontWeight: 600 }}>{t}</span>
                  ))}
                </div>
              </td>
              <td style={{ padding: '10px 14px', color: 'var(--fg-muted)', fontFamily: 'JetBrains Mono', fontSize: 12 }}>{m.phone}</td>
              <td style={{ padding: '10px 14px' }}>
                {m.status === 'active' && <Badge tone="success" dot>Ativo</Badge>}
                {m.status === 'pending' && <Badge tone="warning" dot>Pendente</Badge>}
                {m.status === 'inactive' && <Badge tone="neutral">Inativo</Badge>}
              </td>
              <td style={{ padding: '10px 14px', textAlign: 'right' }}>
                <IconButton icon="more" size="sm" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
function tagsFor(m) {
  const map = { m1: ['Líder', 'Batizado'], m2: ['Voluntária'], m3: ['Recepção'], m4: ['Diaconisa', 'Doadora'], m5: ['Voluntário'], m6: ['Mídia'], m7: ['Líder'], m8: ['Voluntária'], m9: ['Pastor', 'Líder'], m10: ['Vocal'], m11: ['Visitante'], m12: ['Líder', 'Discipulado'] };
  return map[m.id] || [];
}

// ---------------- Grid view ----------------
function MembersGrid({ members, selected, onSelect }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12 }}>
      {members.map(m => (
        <div key={m.id} onClick={() => onSelect(m.id)} style={{
          padding: 16, borderRadius: 14, cursor: 'pointer',
          background: 'var(--bg-surface)',
          border: '1.5px solid ' + (m.id === selected ? 'var(--brand-primary)' : 'var(--border-subtle)'),
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, textAlign: 'center',
        }}>
          <Avatar name={m.name} color={m.color} size="lg" />
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--fg-strong)' }}>{m.name}</div>
            <div style={{ fontSize: 11.5, color: 'var(--fg-muted)', marginTop: 1 }}>{m.role}</div>
          </div>
          <Badge tone={MINISTRY_TONE[m.ministry] || 'neutral'} dot>{m.ministry}</Badge>
          <div style={{ marginTop: 4, fontSize: 11, color: 'var(--fg-muted)' }}>
            {m.status === 'active' ? 'Ativo' : m.status === 'pending' ? 'Pendente' : 'Inativo'} · desde {new Date(m.joined).getFullYear()}
          </div>
        </div>
      ))}
    </div>
  );
}

// ---------------- Profile pane (CRM-style) ----------------
function MemberProfile({ member }) {
  const [tab, setTab] = React.useState('overview');
  return (
    <div>
      {/* Header gradient */}
      <div style={{
        height: 100, background: `linear-gradient(135deg, ${member.color}, ${member.color}CC)`,
        position: 'relative',
      }}>
        <div style={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 4 }}>
          <IconButton icon="edit" />
          <IconButton icon="more" />
        </div>
      </div>

      {/* Avatar + identity */}
      <div style={{ padding: '0 24px', marginTop: -32, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, textAlign: 'center' }}>
        <div style={{ boxShadow: '0 0 0 4px var(--bg-surface)', borderRadius: 999 }}>
          <Avatar name={member.name} color={member.color} size="xl" />
        </div>
        <div style={{ marginTop: 6 }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, color: 'var(--fg-strong)' }}>{member.name}</h2>
          <p style={{ fontSize: 13, color: 'var(--fg-muted)', marginTop: 2 }}>{member.role}</p>
        </div>
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Badge tone={MINISTRY_TONE[member.ministry] || 'neutral'} dot>{member.ministry}</Badge>
          {member.status === 'active' && <Badge tone="success" dot>Ativo</Badge>}
          {member.status === 'pending' && <Badge tone="warning" dot>Pendente</Badge>}
          {member.status === 'inactive' && <Badge tone="neutral">Inativo</Badge>}
          {tagsFor(member).map(t => (
            <span key={t} style={{ padding: '2px 8px', borderRadius: 999, background: 'var(--bg-sunken)', color: 'var(--fg-muted)', fontSize: 11, fontWeight: 600 }}>{t}</span>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8, width: '100%', marginTop: 6 }}>
          <Button variant="primary" size="sm" icon="message" style={{ flex: 1, justifyContent: 'center' }}>Mensagem</Button>
          <Button variant="secondary" size="sm" icon="calendar" style={{ flex: 1, justifyContent: 'center' }}>Escalar</Button>
          <IconButton icon="more" size="md" variant="outline" />
        </div>
      </div>

      <div style={{ padding: '20px 24px 0' }}>
        <UnderlineTabs value={tab} onChange={setTab} tabs={[
          { value: 'overview', label: 'Visão geral' },
          { value: 'timeline', label: 'Histórico' },
          { value: 'notes',    label: 'Notas' },
        ]} />
      </div>

      <div style={{ padding: '16px 24px 24px' }}>
        {tab === 'overview' && <OverviewTab member={member} />}
        {tab === 'timeline' && <TimelineTab />}
        {tab === 'notes'    && <NotesTab member={member} />}
      </div>
    </div>
  );
}

function OverviewTab({ member }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="t-eyebrow">Contato</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <InfoRow icon="message" label="E-mail" value={member.email} />
        <InfoRow icon="bell"    label="Telefone" value={member.phone} />
        <InfoRow icon="cake"    label="Aniversário" value={member.birthday} />
        <InfoRow icon="users"   label="Membro desde" value={new Date(member.joined).toLocaleDateString('pt-BR')} />
        <InfoRow icon="pin2"    label="Endereço" value="Vila Mariana · São Paulo" />
      </div>

      <div className="t-eyebrow">Engajamento</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {[
          { lbl: 'Cultos presentes', v: '38', sub: 'últ. 90 dias', tone: 'success' },
          { lbl: 'Escalas', v: '12', sub: 'no ano',       tone: 'info' },
          { lbl: 'Ofertas', v: 'R$ 940', sub: 'no ano',   tone: 'gold' },
          { lbl: 'Grupos', v: '2', sub: 'ativo em',       tone: 'neutral' },
        ].map(s => (
          <div key={s.lbl} style={{ padding: 12, borderRadius: 10, background: 'var(--bg-sunken)' }}>
            <div style={{ fontSize: 10.5, color: 'var(--fg-muted)', fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{s.lbl}</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--fg-strong)', letterSpacing: '-0.02em', marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>{s.v}</div>
            <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="t-eyebrow">Grupos</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {['Louvor · vocal principal', 'Discipulado às terças'].map(g => (
          <div key={g} style={{ padding: '10px 12px', borderRadius: 10, background: 'var(--bg-sunken)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="users" size={14} style={{ color: 'var(--fg-muted)' }} />
            <span style={{ flex: 1, fontSize: 13 }}>{g}</span>
            <Icon name="chevronR" size={14} style={{ color: 'var(--fg-muted)' }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function TimelineTab() {
  const events = [
    { tone: 'success', icon: 'check',    title: 'Confirmou escala',  detail: 'Culto da família · 17 de mai.', when: 'há 2 horas' },
    { tone: 'info',    icon: 'edit',     title: 'Atualizou foto',    detail: 'Perfil',                         when: 'ontem' },
    { tone: 'gold',    icon: 'money',    title: 'Contribuiu',        detail: 'Oferta dominical · R$ 120,00',   when: '8 de mai.' },
    { tone: 'info',    icon: 'users',    title: 'Adicionado ao grupo', detail: 'Discipulado às terças',         when: '6 de mai.' },
    { tone: 'success', icon: 'calendar', title: 'Participou',         detail: 'Ensaio do louvor',               when: '5 de mai.' },
    { tone: 'gold',    icon: 'cake',     title: 'Aniversário',        detail: '14 de mai.',                     when: '30 de abr.' },
    { tone: 'info',    icon: 'message',  title: 'Comentou no mural',  detail: '"Vou levar o som novo no…"',     when: '28 de abr.' },
    { tone: 'success', icon: 'check',    title: 'Confirmou presença', detail: 'Reunião de líderes',             when: '21 de abr.' },
  ];
  const toneToColor = { success: '#16A364', info: '#4F46E5', gold: '#F59E0B', neutral: '#9BA2B5' };
  return (
    <div style={{ position: 'relative', paddingLeft: 16 }}>
      <div style={{ position: 'absolute', top: 4, bottom: 4, left: 7, width: 2, background: 'var(--border-subtle)' }} />
      {events.map((e, i) => (
        <div key={i} style={{ position: 'relative', marginBottom: 14 }}>
          <span style={{
            position: 'absolute', left: -16, top: 2, width: 16, height: 16, borderRadius: 999,
            background: 'var(--bg-surface)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            color: toneToColor[e.tone],
          }}>
            <span style={{ width: 12, height: 12, borderRadius: 999, background: toneToColor[e.tone] + '22', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name={e.icon} size={8} />
            </span>
          </span>
          <div style={{ paddingLeft: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--fg-strong)' }}>{e.title}</span>
              <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>· {e.when}</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>{e.detail}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function NotesTab({ member }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <textarea placeholder={`Adicionar nota sobre ${member.name.split(' ')[0]}…`} style={{
        width: '100%', minHeight: 70, padding: 12, fontFamily: 'inherit', fontSize: 13,
        background: 'var(--bg-sunken)', color: 'var(--fg-default)',
        border: '1px solid var(--border-default)', borderRadius: 10, outline: 'none', resize: 'vertical',
      }} />
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
        <Button variant="ghost" size="sm">Cancelar</Button>
        <Button variant="primary" size="sm" icon="check">Salvar</Button>
      </div>
      <div style={{ marginTop: 6 }}>
        {[
          { author: 'André Oliveira', date: '8 de mai.', text: 'Demonstrou interesse em liderar grupo de adolescentes. Conversar na próxima reunião.' },
          { author: 'Renata Ferreira', date: '15 de abr.', text: 'Fez curso de discipulado.' },
        ].map((n, i) => (
          <div key={i} style={{ padding: 12, borderRadius: 10, background: 'var(--bg-sunken)', marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--fg-strong)' }}>{n.author}</span>
              <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>· {n.date}</span>
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--fg-default)', lineHeight: 1.5 }}>{n.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <span style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--bg-sunken)', color: 'var(--fg-muted)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon name={icon} size={14} />
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{label}</div>
        <div style={{ fontSize: 13, color: 'var(--fg-strong)', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{value}</div>
      </div>
    </div>
  );
}

// ---------------- States ----------------
function MembersLoading() {
  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 1440 }}>
      <Skeleton h={32} w={180} />
      <Skeleton h={14} w={240} />
      <div style={{ marginTop: 8 }}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid var(--border-subtle)' }}>
            <Skeleton h={32} w={32} />
            <div style={{ flex: 1 }}><Skeleton h={12} w="40%" /><div style={{ height: 4 }} /><Skeleton h={10} w="20%" /></div>
            <Skeleton h={20} w={70} />
            <Skeleton h={20} w={60} />
          </div>
        ))}
      </div>
    </div>
  );
}
function Skeleton({ h = 12, w = '100%' }) {
  return <div style={{
    display: 'inline-block', height: h, width: w, borderRadius: 6,
    background: 'linear-gradient(90deg, var(--bg-sunken) 0%, var(--bg-hover) 50%, var(--bg-sunken) 100%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.4s infinite',
  }} />;
}

function MembersEmpty() {
  return (
    <div style={{ padding: 40, maxWidth: 720, margin: '40px auto' }}>
      <Card style={{ padding: '40px 32px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 72, height: 72, borderRadius: 18, background: 'var(--brand-primary-soft)', color: 'var(--brand-primary)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="users" size={36} />
        </div>
        <h2 style={{ fontSize: 20, fontWeight: 600, color: 'var(--fg-strong)' }}>Comece adicionando os membros da sua igreja</h2>
        <p style={{ fontSize: 14, color: 'var(--fg-muted)', maxWidth: 420, lineHeight: 1.55 }}>
          Cadastre um por um ou importe uma planilha com nomes, contatos e ministérios.
          Depois você poderá criar escalas e enviar comunicados.
        </p>
        <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
          <Button variant="secondary" icon="upload">Importar CSV</Button>
          <Button variant="primary" icon="plus">Adicionar primeiro membro</Button>
        </div>
        <a style={{ marginTop: 4, fontSize: 12, color: 'var(--fg-muted)' }} href="#">Como adicionar minha igreja inteira em 5 minutos →</a>
      </Card>
    </div>
  );
}

Object.assign(window, { MembersPage });
