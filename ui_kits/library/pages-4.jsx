/* global React, Icon, Button, IconButton, Field, Input, Badge, Tag, Chip, Avatar, AvatarStack, Card, Alert, Skeleton, Spinner, Progress, EmptyState, Divider, Kbd, DocSection, DocBlock, DocAnatomy, DocDo, DocDont */

// =============================================================================
// PAGE · NAVIGATION (sidebar, topbar, bottom nav)
// =============================================================================
function PageNavigation() {
  const [active, setActive] = React.useState('escalas');
  const items = [
    { id: 'home',      label: 'Início',       icon: 'home' },
    { id: 'membros',   label: 'Membros',      icon: 'users', count: 142 },
    { id: 'escalas',   label: 'Escalas',      icon: 'calendar', count: 8 },
    { id: 'eventos',   label: 'Eventos',      icon: 'calendar' },
    { id: 'comunicacao', label: 'Comunicação', icon: 'message', dot: true },
    { id: 'financeiro', label: 'Financeiro',  icon: 'star' },
  ];

  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>07 · Navegação</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Sidebar, topbar & bottom nav</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        Os componentes de chrome. Eles enquadram o produto inteiro — então têm que sumir
        depois dos primeiros 5 segundos de uso e nunca distrair.
      </p>

      <DocSection title="Sidebar · expandida" lead="Padrão em desktop ≥ 1024 px. 256 px de largura. Logo no topo, navegação no meio, perfil no fim.">
        <DocBlock title="Anatomia">
          <div style={{ display: 'flex', gap: 24, alignItems: 'stretch', minHeight: 460 }}>
            <div className="sidebar" style={{ height: 460, borderRight: '1px solid var(--border-subtle)' }}>
              <div className="sidebar-logo">
                <span style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--brand-primary)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14 }}>D</span>
                <span style={{ fontWeight: 700, letterSpacing: '-0.012em' }}>DiChurch</span>
                <span style={{ marginLeft: 'auto' }}><IconButton icon="chevronDown" size="sm" /></span>
              </div>
              <div className="sidebar-section-label">Sua igreja</div>
              {items.slice(0, 3).map((it) => (
                <div key={it.id} className="sidebar-item" data-active={active === it.id || undefined} onClick={() => setActive(it.id)}>
                  <span className="sidebar-item-icon"><Icon name={it.icon} size={18} /></span>
                  <span>{it.label}</span>
                  {it.count != null && <span className="sidebar-item-count">{it.count}</span>}
                </div>
              ))}
              <div className="sidebar-section-label">Operação</div>
              {items.slice(3).map((it) => (
                <div key={it.id} className="sidebar-item" data-active={active === it.id || undefined} onClick={() => setActive(it.id)}>
                  <span className="sidebar-item-icon"><Icon name={it.icon} size={18} /></span>
                  <span>{it.label}</span>
                  {it.dot && <span className="badge-dot" style={{ marginLeft: 'auto', background: 'var(--brand-primary)' }}></span>}
                  {it.count != null && <span className="sidebar-item-count">{it.count}</span>}
                </div>
              ))}
              <div style={{ marginTop: 'auto', padding: '12px 8px 8px', borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 10 }}>
                <Avatar name="Renata Ferreira" size="sm" />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 'var(--fs-xs)', fontWeight: 600, color: 'var(--fg-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Renata Ferreira</div>
                  <div style={{ fontSize: 10.5, color: 'var(--fg-muted)' }}>Pastora titular</div>
                </div>
                <IconButton icon="more" size="sm" />
              </div>
            </div>
            <DocAnatomy items={[
              { token: '--sidebar-w',   desc: '256 px expandida. --sidebar-w-collapsed = 64 px (modo ícone).' },
              { token: '--bg-surface',  desc: 'Background. Hairline 1px à direita (border-subtle) separa do canvas.' },
              { token: '--space-2',     desc: 'Padding interno horizontal (8px) — os itens respiram nas bordas.' },
              { token: 'Active item',   desc: '--brand-primary-soft no fundo, --brand-primary-press no texto, ícone vira --brand-primary.' },
              { token: 'Count badge',   desc: 'mono, --fs-2xs, --fg-muted. Quando há tarefas, aparece à direita do item.' },
              { token: 'Section label', desc: 'ALL CAPS, --fs-2xs, --ls-eyebrow. Agrupa por área funcional, máx 2-3 seções.' },
              { token: 'Perfil footer', desc: 'Fixo no final. Avatar sm + nome + role + menu de conta.' },
            ]} />
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Sidebar · colapsada (64 px)" lead="Modo ícone. Tooltip ao hover revela o label. Persiste a escolha em localStorage.">
        <DocBlock title="Apenas ícones, mantendo destaque do ativo">
          <div style={{ display: 'flex', height: 380, gap: 0 }}>
            <div className="sidebar" style={{ width: 64, alignItems: 'center', padding: '12px 6px', borderRight: '1px solid var(--border-subtle)' }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--brand-primary)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, marginBottom: 12 }}>D</div>
              {items.map((it) => (
                <div key={it.id} className="sidebar-item" data-active={active === it.id || undefined} onClick={() => setActive(it.id)} style={{ width: 40, height: 40, padding: 0, justifyContent: 'center', position: 'relative' }} title={it.label}>
                  <span className="sidebar-item-icon"><Icon name={it.icon} size={18} /></span>
                  {it.dot && <span className="badge-dot" style={{ position: 'absolute', top: 8, right: 8, background: 'var(--brand-primary)' }}></span>}
                </div>
              ))}
              <div style={{ marginTop: 'auto' }}><Avatar name="Renata Ferreira" size="sm" /></div>
            </div>
            <div style={{ flex: 1, background: 'var(--bg-canvas)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--fg-muted)', fontSize: 'var(--fs-sm)' }}>
              <div style={{ textAlign: 'center', maxWidth: 320 }}>
                <div style={{ fontWeight: 600, color: 'var(--fg-strong)', marginBottom: 4 }}>Modo compacto</div>
                Toggle salva a preferência. Em telas &lt; 1024 px, a sidebar vira sheet (gaveta lateral overlay).
              </div>
            </div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Topbar" lead="56 px sticky. Busca global ⌘K + ações rápidas + perfil. Sem título de página — o título mora na content area.">
        <DocBlock title="Composição padrão" fullBleed>
          <div className="topbar" style={{ padding: '0 24px', gap: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, maxWidth: 460 }}>
              <Input size="sm" placeholder="Buscar pessoas, escalas, eventos…" leadingIcon="search" kbd="⌘K" />
            </div>
            <div className="row row-tight">
              <Button variant="ghost" size="sm" iconLeft="plus">Novo</Button>
              <IconButton icon="bell" badge={3} />
              <IconButton icon="settings" />
              <Avatar name="Renata Ferreira" size="sm" status="online" />
            </div>
          </div>
        </DocBlock>

        <DocBlock title="Com contexto · breadcrumbs à esquerda" subtitle="Quando o usuário está num detalhe profundo, breadcrumbs ajudam a voltar.">
          <div className="topbar" style={{ padding: '0 24px', gap: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <nav className="breadcrumbs">
              <a href="#">Escalas</a>
              <span className="crumb-sep"><Icon name="chevronRight" size={12} /></span>
              <a href="#">Domingo 18/05</a>
              <span className="crumb-sep"><Icon name="chevronRight" size={12} /></span>
              <span className="crumb-current">Louvor — culto manhã</span>
            </nav>
            <div className="row row-tight">
              <Button variant="ghost" size="sm">Compartilhar</Button>
              <Button size="sm" iconLeft="check">Publicar escala</Button>
            </div>
          </div>
        </DocBlock>

        <DocBlock title="Sticky com scroll · backdrop blur ativo" subtitle="Quando o conteúdo passa por baixo, ativa o blur. Caso contrário, mantenha sólida.">
          <div style={{ position: 'relative', height: 180, borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
            <div className="topbar" style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '0 18px', backdropFilter: 'blur(10px) saturate(120%)', background: 'color-mix(in srgb, var(--bg-surface) 72%, transparent)', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--fg-strong)' }}>Membros</span>
              <span className="spacer" />
              <Input size="sm" placeholder="Buscar…" leadingIcon="search" style={{ width: 220 }} />
            </div>
            <div style={{ padding: '72px 18px 18px', display: 'grid', gap: 8 }}>
              {[1,2,3,4,5,6,7,8].map((i) => <div key={i} style={{ height: 18, borderRadius: 6, background: 'var(--bg-sunken)' }} />)}
            </div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Bottom nav · mobile" lead="64 px (+ safe area). Máximo 5 itens. Label compacto sempre visível, mesmo no item inativo.">
        <DocBlock title="Padrão de 5 itens">
          <div style={{ width: 360, margin: '0 auto', border: '1px solid var(--border-subtle)', borderRadius: 18, overflow: 'hidden', background: 'var(--bg-canvas)' }}>
            <div style={{ height: 360, background: 'var(--bg-canvas)', position: 'relative' }}>
              <div style={{ position: 'absolute', inset: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--fg-muted)', fontSize: 'var(--fs-sm)' }}>
                Conteúdo da tela
              </div>
            </div>
            <div className="bottomnav">
              {[
                { id: 'home',     icon: 'home',     label: 'Início' },
                { id: 'escalas',  icon: 'calendar', label: 'Escalas', badge: 3 },
                { id: 'comunica', icon: 'message',  label: 'Comunic.', dot: true },
                { id: 'pessoas',  icon: 'users',    label: 'Pessoas' },
                { id: 'eu',       icon: 'user',     label: 'Eu' },
              ].map((it) => (
                <div key={it.id} className="bottomnav-item" data-active={it.id === 'escalas' || undefined} style={{ position: 'relative' }}>
                  <Icon name={it.icon} size={20} />
                  <span>{it.label}</span>
                  {it.badge && <span className="badge badge-solid-primary" style={{ position: 'absolute', top: 0, right: 22, fontSize: 9, padding: '0 5px', height: 14, lineHeight: '14px' }}>{it.badge}</span>}
                  {it.dot && <span className="badge-dot" style={{ position: 'absolute', top: 6, right: 28, background: 'var(--brand-primary)' }}></span>}
                </div>
              ))}
            </div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Comportamento responsivo">
        <DocBlock title="Breakpoints" subtitle="A sidebar é o único elemento que muda de modo entre tamanhos.">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {[
              { range: '≥ 1024 px', mode: 'Sidebar fixa, expandida (256 px)' },
              { range: '768–1023 px', mode: 'Sidebar colapsada (64 px). Topbar idem.' },
              { range: '< 768 px', mode: 'Sidebar vira sheet (overlay). Topbar reduz para 52 px. Bottom nav aparece.' },
            ].map((r) => (
              <Card key={r.range} flat>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-xs)', color: 'var(--brand-primary)', fontWeight: 600 }}>{r.range}</div>
                <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--fg-strong)', marginTop: 4, lineHeight: 1.5 }}>{r.mode}</div>
              </Card>
            ))}
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Máximo 6 itens na sidebar — agrupe se passar.</DocDo>
          <DocDont>Sub-níveis de navegação (accordion) na sidebar.</DocDont>
          <DocDo>Contador só quando indica tarefa acionável ("3 pendentes").</DocDo>
          <DocDont>Contador permanente do total de registros ("142 membros").</DocDont>
          <DocDo>Dot na sidebar = mensagem nova não lida.</DocDo>
          <DocDont>Dot vermelho para tudo. Reserve pra atenção real.</DocDont>
          <DocDo>Topbar sticky com blur só quando rola conteúdo embaixo.</DocDo>
          <DocDont>Topbar com título da página (o título mora no conteúdo).</DocDont>
        </div>
      </DocSection>

      <DocSection title="Acessibilidade">
        <Card flat>
          <div className="stack-sm" style={{ fontSize: 'var(--fs-sm)', color: 'var(--fg-default)', lineHeight: 1.6 }}>
            <div><strong>Sidebar:</strong> wrapped em <code>&lt;nav aria-label="Principal"&gt;</code>. Item ativo recebe <code>aria-current="page"</code>.</div>
            <div><strong>Topbar:</strong> <code>&lt;header role="banner"&gt;</code>. Busca tem <code>aria-label="Buscar"</code> com placeholder visível.</div>
            <div><strong>Bottom nav:</strong> <code>&lt;nav aria-label="Principal"&gt;</code>. Cada item é <code>&lt;button aria-current&gt;</code> — não <code>&lt;a&gt;</code>, porque a navegação é client-side.</div>
            <div><strong>Teclado:</strong> Tab percorre na ordem visual. Setas <Kbd>↑</Kbd><Kbd>↓</Kbd> dentro da sidebar pulam de item em item.</div>
            <div><strong>Atalho global:</strong> <Kbd>g</Kbd>+<Kbd>e</Kbd> = ir para Escalas, <Kbd>g</Kbd>+<Kbd>p</Kbd> = Pessoas. Sequência tipo Gmail/Linear.</div>
          </div>
        </Card>
      </DocSection>
    </div>
  );
}

// =============================================================================
// PAGE · TABS & BREADCRUMBS
// =============================================================================
function PageTabs() {
  const [active, setActive] = React.useState('proximas');
  const [pill, setPill] = React.useState('todos');

  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>07 · Navegação</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Tabs &amp; breadcrumbs</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        Navegação dentro de uma página. Tabs particionam o mesmo conteúdo em vistas. Breadcrumbs mostram onde você está.
      </p>

      <DocSection title="Tabs · underline (padrão)" lead="Linha azul sob o item ativo. Contagem opcional à direita do label.">
        <DocBlock title="3 abas, contagem por aba">
          <div className="tabs">
            {[
              { id: 'proximas', label: 'Próximas',   count: 8 },
              { id: 'passadas', label: 'Passadas',   count: 142 },
              { id: 'rascunhos', label: 'Rascunhos', count: 2 },
            ].map((t) => (
              <button key={t.id} className="tab" data-active={t.id === active || undefined} onClick={() => setActive(t.id)}>
                {t.label}
                <span className="tab-count">{t.count}</span>
              </button>
            ))}
          </div>
          <div style={{ marginTop: 18, padding: 18, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: 'var(--bg-canvas)', color: 'var(--fg-muted)', fontSize: 'var(--fs-sm)' }}>
            Conteúdo da aba "{[
              { id: 'proximas', label: 'Próximas' },
              { id: 'passadas', label: 'Passadas' },
              { id: 'rascunhos', label: 'Rascunhos' },
            ].find((t) => t.id === active)?.label}".
          </div>
        </DocBlock>

        <DocBlock title="Com ícones · contexto rápido">
          <div className="tabs">
            <button className="tab" data-active><Icon name="calendar" size={14} />Esta semana<span className="tab-count">8</span></button>
            <button className="tab"><Icon name="users" size={14} />Voluntários</button>
            <button className="tab"><Icon name="message" size={14} />Comunicação</button>
            <button className="tab"><Icon name="star" size={14} />Estatísticas</button>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Tabs · pill (filtros densos)" lead="Para 2-5 opções curtas mutuamente exclusivas. Mais leve visualmente.">
        <DocBlock title="Filtro de período">
          <div className="tabs tabs-pills">
            {['todos','hoje','semana','mes','ano'].map((p) => (
              <button key={p} className="tab" data-active={p === pill || undefined} onClick={() => setPill(p)}>
                {p === 'todos' ? 'Todos' : p === 'hoje' ? 'Hoje' : p === 'semana' ? 'Esta semana' : p === 'mes' ? 'Mês' : 'Ano'}
              </button>
            ))}
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Breadcrumbs" lead="Mostra hierarquia. Aparece em telas de detalhe, NÃO em listas raiz.">
        <DocBlock title="Caminho de 3 níveis">
          <nav className="breadcrumbs">
            <a href="#">Escalas</a>
            <span className="crumb-sep"><Icon name="chevronRight" size={12} /></span>
            <a href="#">Domingo 18/05</a>
            <span className="crumb-sep"><Icon name="chevronRight" size={12} /></span>
            <span className="crumb-current">Louvor — culto manhã</span>
          </nav>
        </DocBlock>
        <DocBlock title="Com ícone raiz · primeira casa">
          <nav className="breadcrumbs">
            <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon name="home" size={13} />Início</a>
            <span className="crumb-sep"><Icon name="chevronRight" size={12} /></span>
            <a href="#">Membros</a>
            <span className="crumb-sep"><Icon name="chevronRight" size={12} /></span>
            <span className="crumb-current">Lucas Almeida</span>
          </nav>
        </DocBlock>
        <DocBlock title="Caminho longo · 2 níveis colapsados">
          <nav className="breadcrumbs">
            <a href="#">Configurações</a>
            <span className="crumb-sep"><Icon name="chevronRight" size={12} /></span>
            <a href="#" title="2 níveis ocultos">…</a>
            <span className="crumb-sep"><Icon name="chevronRight" size={12} /></span>
            <a href="#">Ministérios</a>
            <span className="crumb-sep"><Icon name="chevronRight" size={12} /></span>
            <span className="crumb-current">Louvor · permissões</span>
          </nav>
        </DocBlock>
      </DocSection>

      <DocSection title="Composição · página inteira" lead="Como tabs e breadcrumbs convivem numa tela real.">
        <DocBlock title="Detalhe de membro" fullBleed>
          <div style={{ padding: 24, background: 'var(--bg-canvas)', borderRadius: 'var(--radius-md)' }}>
            <nav className="breadcrumbs" style={{ marginBottom: 12 }}>
              <a href="#">Pessoas</a>
              <span className="crumb-sep"><Icon name="chevronRight" size={12} /></span>
              <span className="crumb-current">Lucas Almeida</span>
            </nav>
            <div className="row" style={{ alignItems: 'flex-start', gap: 16, marginBottom: 18 }}>
              <Avatar name="Lucas Almeida" size="lg" />
              <div style={{ flex: 1 }}>
                <h2 style={{ fontSize: 'var(--fs-2xl)', fontWeight: 700, letterSpacing: '-0.018em' }}>Lucas Almeida</h2>
                <div className="row row-tight" style={{ marginTop: 6 }}>
                  <Tag ministry="louvor">Louvor</Tag>
                  <Tag ministry="midia">Mídia</Tag>
                  <span className="muted" style={{ fontSize: 'var(--fs-xs)' }}>Membro desde 2021</span>
                </div>
              </div>
              <Button variant="secondary" iconLeft="edit">Editar</Button>
              <Button iconLeft="message">Mensagem</Button>
            </div>
            <div className="tabs">
              <button className="tab" data-active>Visão geral</button>
              <button className="tab">Escalas<span className="tab-count">12</span></button>
              <button className="tab">Histórico</button>
              <button className="tab">Anotações<span className="tab-count">3</span></button>
            </div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Estados">
        <DocBlock title="Hover · foco · disabled · overflow">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
            <div>
              <div className="muted" style={{ fontSize: 'var(--fs-xs)', marginBottom: 6 }}>Hover</div>
              <div className="tabs"><button className="tab">Próximas</button></div>
            </div>
            <div>
              <div className="muted" style={{ fontSize: 'var(--fs-xs)', marginBottom: 6 }}>Ativo</div>
              <div className="tabs"><button className="tab" data-active>Próximas</button></div>
            </div>
            <div>
              <div className="muted" style={{ fontSize: 'var(--fs-xs)', marginBottom: 6 }}>Disabled</div>
              <div className="tabs"><button className="tab" disabled style={{ opacity: 0.45 }}>Avançado</button></div>
            </div>
            <div>
              <div className="muted" style={{ fontSize: 'var(--fs-xs)', marginBottom: 6 }}>Overflow · scroll horizontal</div>
              <div className="tabs" style={{ overflowX: 'auto', maxWidth: 220 }}>
                <button className="tab">Geral</button>
                <button className="tab">Escalas</button>
                <button className="tab">Histórico</button>
                <button className="tab">Notas</button>
              </div>
            </div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Tabs particionam o MESMO objeto em vistas.</DocDo>
          <DocDont>Tabs como menu de navegação para páginas diferentes.</DocDont>
          <DocDo>Underline para 3-6 abas; pill para 2-5 filtros curtos.</DocDo>
          <DocDont>Misturar os dois estilos na mesma tela.</DocDont>
          <DocDo>Breadcrumb em detalhes profundos (≥ 2 níveis).</DocDo>
          <DocDont>Breadcrumb na home ou em listas raiz.</DocDont>
          <DocDo>Colapsar níveis intermediários com "…" se passar de 4.</DocDo>
          <DocDont>Linhas de breadcrumb que quebram em 2.</DocDont>
        </div>
      </DocSection>

      <DocSection title="Acessibilidade">
        <Card flat>
          <div className="stack-sm" style={{ fontSize: 'var(--fs-sm)', color: 'var(--fg-default)', lineHeight: 1.6 }}>
            <div><strong>Tabs:</strong> wrapper <code>role="tablist"</code>, cada botão <code>role="tab" aria-selected</code>; painel correspondente <code>role="tabpanel"</code>.</div>
            <div><strong>Teclado:</strong> <Kbd>←</Kbd> <Kbd>→</Kbd> circulam entre tabs. <Kbd>Home</Kbd>/<Kbd>End</Kbd> vão pra primeira/última. <Kbd>↵</Kbd> ativa.</div>
            <div><strong>Breadcrumbs:</strong> <code>&lt;nav aria-label="Caminho"&gt;</code>. O item atual recebe <code>aria-current="page"</code> e não é link.</div>
          </div>
        </Card>
      </DocSection>
    </div>
  );
}

// =============================================================================
// PAGE · COMMAND PALETTE
// =============================================================================
function PageCommand() {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('luc');

  const allResults = [
    { group: 'Pessoas', icon: 'user', items: [
      { name: 'Lucas Almeida', meta: 'Louvor · Mídia', kbd: '↵' },
      { name: 'Luciana Rocha', meta: 'Recepção', kbd: null },
    ]},
    { group: 'Escalas', icon: 'calendar', items: [
      { name: 'Louvor — culto manhã (18/05)', meta: 'Escala', kbd: null },
    ]},
    { group: 'Ações', icon: 'zap', items: [
      { name: 'Adicionar membro', meta: 'Ir para Pessoas › novo', kbd: '⌘N' },
      { name: 'Criar escala', meta: 'Nova escala em branco', kbd: '⌘E' },
    ]},
  ];

  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>07 · Navegação</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Command palette</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        <Kbd>⌘K</Kbd> abre a paleta global. Pessoas, escalas, eventos, configurações, ações — tudo num input só. É o atalho do power-user.
      </p>

      <DocSection title="Anatomia" lead="Largura fixa 560 px, top: 120 px, scrim leve. Foco entra direto no input.">
        <DocBlock title="Paleta aberta com resultados agrupados">
          <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
            <div className="command" style={{ width: 480, position: 'relative' }}>
              <div className="command-input">
                <Icon name="search" size={18} color="var(--fg-muted)" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar pessoas, escalas, ações…" />
                <span className="kbd">esc</span>
              </div>
              <div className="command-list" style={{ maxHeight: 360 }}>
                {allResults.map((g) => (
                  <div key={g.group}>
                    <div className="command-group-label">{g.group}</div>
                    {g.items.map((it, i) => (
                      <div key={it.name} className="command-item" data-active={g.group === 'Pessoas' && i === 0 || undefined}>
                        <Icon name={g.icon} size={16} color="var(--fg-muted)" />
                        <span style={{ fontWeight: 500 }}>{it.name}</span>
                        <span style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-xs)', marginLeft: 6 }}>{it.meta}</span>
                        {it.kbd && <span className="command-item-shortcut kbd">{it.kbd}</span>}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div style={{ padding: '8px 14px', borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 12, fontSize: 'var(--fs-2xs)', color: 'var(--fg-muted)' }}>
                <span className="row row-tight"><Kbd>↑</Kbd><Kbd>↓</Kbd> navegar</span>
                <span className="row row-tight"><Kbd>↵</Kbd> abrir</span>
                <span className="row row-tight"><Kbd>esc</Kbd> fechar</span>
                <span className="spacer" />
                <span>5 resultados</span>
              </div>
            </div>
            <DocAnatomy items={[
              { token: 'Trigger',         desc: '⌘K (Mac) / Ctrl+K (Win). Listener global em window.' },
              { token: '--shadow-xl',     desc: 'Elevação alta. Scrim --scrim por trás.' },
              { token: 'Input height',    desc: '52 px. Sem borda; o frame inteiro é o container.' },
              { token: 'Group label',     desc: 'ALL CAPS, --fs-2xs, --ls-eyebrow. Agrupa por tipo.' },
              { token: 'Active item',     desc: '--brand-primary-soft no fundo. Sempre 1 item ativo (default = primeiro resultado).' },
              { token: 'Footer hints',    desc: 'Atalhos visíveis: ↑↓ navega, ↵ abre, esc fecha.' },
            ]} />
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Estados" lead="Cada estado tem desenho próprio — vazio, busca sem match, loading.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          <Card flat>
            <div style={{ fontSize: 'var(--fs-xs)', fontWeight: 700, color: 'var(--fg-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>Vazia · recém-aberta</div>
            <div className="command" style={{ width: '100%' }}>
              <div className="command-input">
                <Icon name="search" size={16} color="var(--fg-muted)" />
                <input placeholder="O que você procura?" />
                <span className="kbd">esc</span>
              </div>
              <div className="command-list" style={{ maxHeight: 200 }}>
                <div className="command-group-label">Recentes</div>
                <div className="command-item"><Icon name="user" size={14} color="var(--fg-muted)" /><span>Mariana Costa</span></div>
                <div className="command-item"><Icon name="calendar" size={14} color="var(--fg-muted)" /><span>Escala de domingo</span></div>
                <div className="command-group-label">Sugestões</div>
                <div className="command-item"><Icon name="plus" size={14} color="var(--fg-muted)" /><span>Adicionar membro</span><span className="command-item-shortcut kbd">⌘N</span></div>
              </div>
            </div>
          </Card>

          <Card flat>
            <div style={{ fontSize: 'var(--fs-xs)', fontWeight: 700, color: 'var(--fg-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>Sem resultados</div>
            <div className="command" style={{ width: '100%' }}>
              <div className="command-input">
                <Icon name="search" size={16} color="var(--fg-muted)" />
                <input defaultValue="xzcvbnm" />
                <span className="kbd">esc</span>
              </div>
              <div style={{ padding: 24, textAlign: 'center', color: 'var(--fg-muted)' }}>
                <Icon name="search" size={20} color="var(--fg-subtle)" />
                <div style={{ marginTop: 8, fontSize: 'var(--fs-sm)' }}>Nada encontrado para "xzcvbnm".</div>
                <div style={{ marginTop: 4, fontSize: 'var(--fs-xs)' }}>Tente outra palavra ou <a href="#">crie um membro</a>.</div>
              </div>
            </div>
          </Card>

          <Card flat>
            <div style={{ fontSize: 'var(--fs-xs)', fontWeight: 700, color: 'var(--fg-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>Loading · debounce 200ms</div>
            <div className="command" style={{ width: '100%' }}>
              <div className="command-input">
                <Spinner size="sm" />
                <input defaultValue="luc" />
                <span className="kbd">esc</span>
              </div>
              <div className="command-list" style={{ maxHeight: 200 }}>
                <div style={{ padding: 10 }}>
                  <Skeleton w="60%" h={12} />
                  <Skeleton w="40%" h={11} style={{ marginTop: 6 }} />
                  <Skeleton w="70%" h={12} style={{ marginTop: 10 }} />
                  <Skeleton w="50%" h={11} style={{ marginTop: 6 }} />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </DocSection>

      <DocSection title="Trigger ao vivo" lead="Aperte ⌘K (ou Ctrl+K) agora — a paleta abre por cima do shell.">
        <Card flat>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--fg-strong)' }}>Teste o trigger global</div>
              <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)', marginTop: 4 }}>
                Pressione <Kbd>⌘K</Kbd> em qualquer página da library. Ou clique aqui.
              </div>
            </div>
            <Button variant="secondary" iconLeft="command" onClick={() => setOpen(true)}>Abrir paleta</Button>
          </div>
        </Card>
        {open && (
          <div style={{ position: 'fixed', inset: 0, background: 'var(--scrim)', zIndex: 1000, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 120 }} onClick={() => setOpen(false)}>
            <div className="command" style={{ width: 560 }} onClick={(e) => e.stopPropagation()}>
              <div className="command-input">
                <Icon name="search" size={18} color="var(--fg-muted)" />
                <input autoFocus defaultValue="" placeholder="Buscar componente, página, ação…" />
                <span className="kbd">esc</span>
              </div>
              <div className="command-list" style={{ maxHeight: 300 }}>
                <div className="command-group-label">Demo</div>
                <div className="command-item" data-active onClick={() => setOpen(false)}><Icon name="check" size={14} color="var(--fg-muted)" /><span>Fechar paleta</span><span className="command-item-shortcut kbd">↵</span></div>
              </div>
            </div>
          </div>
        )}
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Agrupar resultados por tipo (Pessoas, Escalas, Ações).</DocDo>
          <DocDont>Lista única com 30 itens sem hierarquia.</DocDont>
          <DocDo>1º resultado sempre pré-selecionado — ↵ resolve em 1 tecla.</DocDo>
          <DocDont>Nenhum item ativo. Obriga 2 cliques.</DocDont>
          <DocDo>Mostrar atalhos (⌘N, ↵) à direita do item.</DocDo>
          <DocDont>Atalhos escondidos só descobertos no help.</DocDont>
          <DocDo>Debounce de 150-200ms entre keystrokes e fetch.</DocDo>
          <DocDont>Fetch a cada caractere — vai te derrubar.</DocDont>
        </div>
      </DocSection>

      <DocSection title="Acessibilidade">
        <Card flat>
          <div className="stack-sm" style={{ fontSize: 'var(--fs-sm)', color: 'var(--fg-default)', lineHeight: 1.6 }}>
            <div><strong>Roles:</strong> <code>role="dialog" aria-modal="true" aria-label="Buscar"</code>. Input com <code>role="combobox"</code>, lista com <code>role="listbox"</code>, itens com <code>role="option"</code>.</div>
            <div><strong>Foco:</strong> entra no input ao abrir. <code>esc</code> fecha e retorna foco ao trigger. Focus trap até fechar.</div>
            <div><strong>Setas:</strong> <Kbd>↑</Kbd> <Kbd>↓</Kbd> movem o highlight. <Kbd>↵</Kbd> ativa. <Kbd>esc</Kbd> fecha.</div>
            <div><strong>Live region:</strong> "12 resultados" anunciado por <code>aria-live="polite"</code> a cada nova busca.</div>
          </div>
        </Card>
      </DocSection>
    </div>
  );
}

window.Pages = window.Pages || {};
Object.assign(window.Pages, {
  navigation: PageNavigation,
  tabs: PageTabs,
  command: PageCommand,
});
