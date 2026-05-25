/* global React, Icon, Card, Avatar, Badge, Button, IconButton, Input, MEMBERS */

function SettingsPage() {
  const [tab, setTab] = React.useState('church');
  const tabs = [
    { id: 'church',  label: 'Igreja',       icon: 'home' },
    { id: 'modules', label: 'Módulos',      icon: 'dashboard' },
    { id: 'team',    label: 'Equipe & permissões', icon: 'shield' },
    { id: 'plan',    label: 'Plano',        icon: 'money' },
    { id: 'social',  label: 'Redes sociais', icon: 'globe' },
    { id: 'integrations', label: 'Integrações', icon: 'doc' },
  ];

  return (
    <div style={{ display: 'flex', height: '100%', minHeight: 0 }}>
      <aside style={{
        width: 240, flexShrink: 0, padding: 20,
        borderRight: '1px solid var(--border-subtle)',
        background: 'var(--bg-surface)',
      }}>
        <div className="t-eyebrow" style={{ marginBottom: 10 }}>Configurações</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '8px 10px', borderRadius: 8, border: 'none',
              background: tab === t.id ? 'var(--brand-primary-soft)' : 'transparent',
              color: tab === t.id ? 'var(--brand-primary-press)' : 'var(--fg-default)',
              fontFamily: 'inherit', fontWeight: tab === t.id ? 600 : 500, fontSize: 13,
              cursor: 'pointer', textAlign: 'left',
            }}>
              <Icon name={t.icon} size={16} />
              {t.label}
            </button>
          ))}
        </div>
      </aside>

      <div style={{ flex: 1, overflow: 'auto', padding: '32px 40px' }}>
        <div style={{ maxWidth: 720 }}>
          {tab === 'church' && <ChurchSettings />}
          {tab === 'modules' && <ModulesSettings />}
          {tab === 'team' && <TeamSettings />}
          {tab === 'plan' && <PlanSettings />}
          {tab === 'social' && <SocialSettings />}
          {tab === 'integrations' && <IntegrationsSettings />}
        </div>
      </div>
    </div>
  );
}

function FormSection({ title, description, children }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, color: 'var(--fg-strong)', marginBottom: 4 }}>{title}</h2>
      {description && <p style={{ fontSize: 13, color: 'var(--fg-muted)', marginBottom: 16 }}>{description}</p>}
      <Card>{children}</Card>
    </div>
  );
}

function Field({ label, hint, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
      <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--fg-strong)' }}>{label}</label>
      {children}
      {hint && <span style={{ fontSize: 11.5, color: 'var(--fg-muted)' }}>{hint}</span>}
    </div>
  );
}

function ChurchSettings() {
  return (
    <>
      <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--fg-strong)', marginBottom: 4 }}>Igreja</h1>
      <p style={{ fontSize: 13, color: 'var(--fg-muted)', marginBottom: 24 }}>Estes dados aparecem para todos os membros e nos comunicados.</p>

      <FormSection title="Identidade visual">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 14, background: 'linear-gradient(135deg,#4F46E5,#818CF8)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 26 }}>VN</div>
          <div>
            <Button variant="secondary" size="sm" icon="upload">Trocar logo</Button>
            <div style={{ fontSize: 11, color: 'var(--fg-muted)', marginTop: 6 }}>PNG ou SVG, mín. 256 × 256 px</div>
          </div>
        </div>
        <Field label="Nome da igreja"><Input value="Igreja Vida Nova" onChange={() => {}} /></Field>
        <Field label="Slogan" hint="Aparece no rodapé dos comunicados."><Input value="Família, fé e proximidade." onChange={() => {}} /></Field>
      </FormSection>

      <FormSection title="Endereço">
        <Field label="Rua e número"><Input value="Av. das Acácias, 1280" onChange={() => {}} /></Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Field label="Cidade"><Input value="São Paulo" onChange={() => {}} /></Field>
          <Field label="Estado"><Input value="SP" onChange={() => {}} /></Field>
        </div>
        <Field label="CEP"><Input value="04500-000" onChange={() => {}} /></Field>
      </FormSection>
    </>
  );
}

function ModulesSettings() {
  const defaults = [
    { id: 'members', title: 'Gestão de membros', desc: 'Cadastro, perfis, histórico pastoral e filtros por ministério.', icon: 'users', active: true, plan: 'Essencial' },
    { id: 'schedules', title: 'Escalas e voluntários', desc: 'Convites, confirmações, conflitos de agenda e substituições.', icon: 'calendar', active: true, plan: 'Crescimento' },
    { id: 'communication', title: 'Comunicação', desc: 'Mural, canais por ministério, leitura confirmada e mensagens diretas.', icon: 'message', active: true, plan: 'Crescimento' },
    { id: 'finance', title: 'Financeiro', desc: 'Entradas, saídas, categorias, relatórios e visão de caixa.', icon: 'money', active: true, plan: 'Crescimento' },
    { id: 'events', title: 'Eventos', desc: 'Agenda da igreja, inscrições, presença e responsáveis.', icon: 'pin2', active: true, plan: 'Essencial' },
    { id: 'groups', title: 'Células e grupos', desc: 'Pequenos grupos, líderes, frequência e acompanhamento.', icon: 'home', active: false, plan: 'Ministério' },
    { id: 'courses', title: 'Cursos e trilhas', desc: 'Batismo, discipulado, integração e turmas com progresso.', icon: 'book', active: false, plan: 'Ministério' },
    { id: 'kids', title: 'Kids check-in', desc: 'Check-in infantil, responsáveis autorizados e etiquetas.', icon: 'shield', active: false, plan: 'Opcional' },
  ];
  const [modules, setModules] = React.useState(() => {
    try {
      const saved = localStorage.getItem('dichurch:modules');
      return saved ? JSON.parse(saved) : defaults;
    } catch (e) {
      return defaults;
    }
  });

  React.useEffect(() => {
    try { localStorage.setItem('dichurch:modules', JSON.stringify(modules)); } catch (e) {}
  }, [modules]);

  const toggle = (id) => setModules(list => list.map(item => item.id === id ? { ...item, active: !item.active } : item));
  const activeCount = modules.filter(m => m.active).length;

  return (
    <>
      <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--fg-strong)', marginBottom: 4 }}>Módulos da igreja</h1>
      <p style={{ fontSize: 13, color: 'var(--fg-muted)', marginBottom: 24 }}>
        Ative apenas os recursos que fazem sentido para a rotina da igreja. Este protótipo simula a configuração modular que será usada no produto final.
      </p>

      <Card style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--brand-primary-soft)', color: 'var(--brand-primary)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="dashboard" size={22} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>{activeCount} módulos ativos para Igreja Vida Nova</div>
          <div style={{ fontSize: 12.5, color: 'var(--fg-muted)', marginTop: 2 }}>A navegação e permissões podem se adaptar conforme os módulos contratados.</div>
        </div>
        <Badge tone="info">Demo modular</Badge>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {modules.map(module => (
          <Card key={module.id} style={{ padding: 16, border: module.active ? '1.5px solid var(--brand-primary)' : '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <span style={{ width: 36, height: 36, borderRadius: 10, background: module.active ? 'var(--brand-primary-soft)' : 'var(--bg-sunken)', color: module.active ? 'var(--brand-primary)' : 'var(--fg-muted)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon name={module.icon} size={18} />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>{module.title}</h3>
                  <Badge tone={module.active ? 'success' : 'neutral'}>{module.active ? 'Ativo' : 'Inativo'}</Badge>
                </div>
                <p style={{ fontSize: 12.5, color: 'var(--fg-muted)', lineHeight: 1.5 }}>{module.desc}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 }}>
                  <span style={{ fontSize: 11.5, color: 'var(--fg-muted)' }}>Plano: {module.plan}</span>
                  <button onClick={() => toggle(module.id)} style={{
                    width: 42, height: 24, borderRadius: 999, border: 'none',
                    background: module.active ? 'var(--brand-primary)' : 'var(--bg-active)',
                    padding: 3, cursor: 'pointer', display: 'flex',
                    justifyContent: module.active ? 'flex-end' : 'flex-start',
                    transition: 'all 160ms var(--ease-out)',
                  }} aria-label={module.active ? 'Desativar módulo' : 'Ativar módulo'}>
                    <span style={{ width: 18, height: 18, borderRadius: 999, background: '#fff', boxShadow: 'var(--shadow-sm)' }} />
                  </button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

function TeamSettings() {
  const team = MEMBERS.slice(0, 6).map((m, i) => ({ ...m, level: ['Administrador', 'Líder de ministério', 'Líder de ministério', 'Editor', 'Editor', 'Visualizador'][i] }));
  return (
    <>
      <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--fg-strong)', marginBottom: 4 }}>Equipe e permissões</h1>
      <p style={{ fontSize: 13, color: 'var(--fg-muted)', marginBottom: 24 }}>Defina quem pode acessar e editar cada parte do sistema.</p>

      <Card padded={false}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--fg-strong)' }}>Administradores e líderes</h3>
          <Button variant="primary" size="sm" icon="plus">Convidar</Button>
        </div>
        {team.map((m, i) => (
          <div key={m.id} style={{
            padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 12,
            borderBottom: i < team.length - 1 ? '1px solid var(--border-subtle)' : 'none',
          }}>
            <Avatar name={m.name} color={m.color} size="md" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-strong)' }}>{m.name}</div>
              <div style={{ fontSize: 12, color: 'var(--fg-muted)' }}>{m.email}</div>
            </div>
            <Badge tone={m.level === 'Administrador' ? 'info' : m.level === 'Editor' ? 'gold' : 'neutral'}>{m.level}</Badge>
            <IconButton icon="more" size="sm" />
          </div>
        ))}
      </Card>
    </>
  );
}

function PlanSettings() {
  return (
    <>
      <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--fg-strong)', marginBottom: 4 }}>Plano</h1>
      <p style={{ fontSize: 13, color: 'var(--fg-muted)', marginBottom: 24 }}>Você está no plano Crescimento. Renova em 12 de junho.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {[
          { name: 'Comunidade', price: 'Grátis', sub: 'até 50 membros', features: ['Dashboard básico', 'Membros', 'Mural'], cta: 'Atual', active: false },
          { name: 'Crescimento', price: 'R$ 89', sub: 'por mês · até 250 membros', features: ['Tudo do Comunidade', 'Escalas avançadas', 'Financeiro', 'Comunicação ilimitada'], cta: 'Seu plano', active: true },
          { name: 'Ministério',  price: 'R$ 189', sub: 'por mês · membros ilimitados', features: ['Tudo do Crescimento', 'Múltiplas filiais', 'Permissões avançadas', 'Suporte prioritário'], cta: 'Fazer upgrade', active: false },
        ].map(p => (
          <Card key={p.name} style={{
            padding: 20,
            border: p.active ? '1.5px solid var(--brand-primary)' : '1px solid var(--border-subtle)',
            boxShadow: p.active ? 'var(--shadow-md)' : 'var(--shadow-xs)',
            position: 'relative',
          }}>
            {p.active && <Badge tone="info" style={{ position: 'absolute', top: -10, left: 16 }}>Plano atual</Badge>}
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--fg-strong)' }}>{p.name}</h3>
            <div style={{ marginTop: 8, display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <span style={{ fontSize: 24, fontWeight: 700, color: 'var(--fg-strong)', letterSpacing: '-0.02em' }}>{p.price}</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2, marginBottom: 14 }}>{p.sub}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
              {p.features.map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--fg-default)' }}>
                  <Icon name="check" size={14} style={{ color: 'var(--success)' }} />
                  {f}
                </div>
              ))}
            </div>
            <Button variant={p.active ? 'secondary' : 'primary'} disabled={p.active} style={{ width: '100%', justifyContent: 'center' }}>{p.cta}</Button>
          </Card>
        ))}
      </div>
    </>
  );
}

function SocialSettings() {
  return (
    <>
      <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--fg-strong)', marginBottom: 4 }}>Redes sociais</h1>
      <p style={{ fontSize: 13, color: 'var(--fg-muted)', marginBottom: 24 }}>Links exibidos no perfil público da igreja.</p>
      <FormSection title="Perfis">
        <Field label="Instagram"><Input icon="globe" value="@igrejavidanova" onChange={() => {}} /></Field>
        <Field label="YouTube"><Input icon="globe" value="youtube.com/igrejavidanova" onChange={() => {}} /></Field>
        <Field label="WhatsApp da recepção"><Input icon="globe" value="+55 (11) 98765-4321" onChange={() => {}} /></Field>
      </FormSection>
    </>
  );
}

function IntegrationsSettings() {
  const integrations = [
    { name: 'Google Calendar', desc: 'Sincronize eventos automaticamente.', status: 'connected' },
    { name: 'WhatsApp Business', desc: 'Envie comunicados pelo WhatsApp.',  status: 'connected' },
    { name: 'Stripe',          desc: 'Receba dízimos e doações online.',   status: 'disconnected' },
    { name: 'Mailchimp',       desc: 'Newsletter mensal para a igreja.',   status: 'disconnected' },
  ];
  return (
    <>
      <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--fg-strong)', marginBottom: 4 }}>Integrações</h1>
      <p style={{ fontSize: 13, color: 'var(--fg-muted)', marginBottom: 24 }}>Conecte ferramentas que sua igreja já usa.</p>
      <Card padded={false}>
        {integrations.map((it, i) => (
          <div key={it.name} style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 14, borderBottom: i < integrations.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--bg-sunken)', color: 'var(--fg-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="doc" size={18} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-strong)' }}>{it.name}</div>
              <div style={{ fontSize: 12, color: 'var(--fg-muted)' }}>{it.desc}</div>
            </div>
            {it.status === 'connected' ? <Badge tone="success" dot>Conectado</Badge> : <Badge tone="neutral">Desconectado</Badge>}
            <Button variant={it.status === 'connected' ? 'secondary' : 'primary'} size="sm">
              {it.status === 'connected' ? 'Configurar' : 'Conectar'}
            </Button>
          </div>
        ))}
      </Card>
    </>
  );
}

Object.assign(window, { SettingsPage });
