/* global React, ReactDOM, Sidebar, TopBar, Dashboard, MembersPage, SchedulesPage, EventsPage, CommunicationPage, FinancePage, SettingsPage */

function App() {
  // Initial page from URL ?page=foo so the demo orchestrator can deep-link
  // to any module. Falls back to dashboard.
  const initialPage = (() => {
    const p = new URLSearchParams(location.search).get('page');
    const valid = ['dashboard', 'members', 'schedules', 'events', 'communication', 'finance', 'settings'];
    return valid.includes(p) ? p : 'dashboard';
  })();
  const [page, setPage] = React.useState(initialPage);
  const [theme, setTheme] = React.useState('light');
  const [collapsed, setCollapsed] = React.useState(false);
  const [notifOpen, setNotifOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [pageState, setPageState] = React.useState('normal'); // 'normal' | 'loading' | 'empty' | 'error'

  React.useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // reset state when changing pages + sync URL so deep links work
  React.useEffect(() => {
    setPageState('normal');
    const url = new URL(location.href);
    url.searchParams.set('page', page);
    history.replaceState(null, '', url.toString());
  }, [page]);

  // Forward keyboard arrows to the orchestrator (when embedded in iframe)
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (window.parent === window) return; // not embedded
      if (e.key === 'ArrowRight') window.parent.postMessage({ type: 'demo:next' }, '*');
      if (e.key === 'ArrowLeft')  window.parent.postMessage({ type: 'demo:prev' }, '*');
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // close notif panel on outside click
  React.useEffect(() => {
    if (!notifOpen) return;
    const handler = () => setNotifOpen(false);
    const t = setTimeout(() => document.addEventListener('click', handler), 0);
    return () => { clearTimeout(t); document.removeEventListener('click', handler); };
  }, [notifOpen]);

  const pageEl = {
    dashboard:     <Dashboard onNavigate={setPage} />,
    members:       <MembersPage     state={pageState} />,
    schedules:     <SchedulesPage   state={pageState} />,
    events:        <EventsPage />,
    communication: <CommunicationPage state={pageState} />,
    finance:       <FinancePage />,
    settings:      <SettingsPage />,
  }[page] || <Dashboard />;

  const supportsStates = ['members', 'schedules', 'communication'].includes(page);

  return (
    <div data-screen-label={`Web app · ${page}`} style={{
      display: 'flex', height: '100vh', minHeight: 0,
      background: 'var(--bg-canvas)',
      color: 'var(--fg-default)',
    }}>
      <Sidebar active={page} onNavigate={setPage} collapsed={collapsed} onToggleCollapse={() => setCollapsed(!collapsed)} />
      <main style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <TopBar
          theme={theme}
          onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          onSearchOpen={() => setSearchOpen(true)}
          notifOpen={notifOpen}
          onNotifOpen={(e) => { e.stopPropagation(); setNotifOpen(!notifOpen); }}
          notifCount={3}
        />
        {/* State preview bar — visible only for screens that support it */}
        {supportsStates && (
          <div style={{
            padding: '8px 20px', background: 'var(--bg-canvas)',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--fg-muted)' }}>Pré-visualizar estado:</span>
            {['normal', 'loading', 'empty', 'error'].map(s => (
              <button key={s} onClick={() => setPageState(s)} style={{
                padding: '4px 10px', borderRadius: 999, fontSize: 11.5, fontWeight: 600, fontFamily: 'inherit',
                background: pageState === s ? 'var(--brand-primary)' : 'transparent',
                color: pageState === s ? '#fff' : 'var(--fg-muted)',
                border: '1px solid ' + (pageState === s ? 'var(--brand-primary)' : 'var(--border-subtle)'),
                cursor: 'pointer', textTransform: 'capitalize',
              }}>{s === 'normal' ? 'Padrão' : s === 'loading' ? 'Carregando' : s === 'empty' ? 'Vazio' : 'Erro'}</button>
            ))}
          </div>
        )}
        <div style={{ flex: 1, minHeight: 0, overflow: 'auto' }}>
          {pageEl}
        </div>
      </main>
      {searchOpen && <GlobalSearchModal onClose={() => setSearchOpen(false)} onNavigate={setPage} />}
    </div>
  );
}

function GlobalSearchModal({ onClose, onNavigate }) {
  const [query, setQuery] = React.useState('');
  const items = [
    { label: 'Lucas Almeida', detail: 'Lider de louvor - perfil de membro', page: 'members', icon: 'user' },
    { label: 'Culto da familia', detail: 'Evento de domingo as 19:00', page: 'events', icon: 'calendar' },
    { label: 'Escalas de domingo', detail: '12 voluntarios, 2 pendencias', page: 'schedules', icon: 'calendar' },
    { label: 'Mural geral', detail: 'Comunicados para toda a igreja', page: 'communication', icon: 'message' },
    { label: 'Resumo financeiro', detail: 'Entradas, saidas e transacoes', page: 'finance', icon: 'money' },
    { label: 'Modulos da igreja', detail: 'Ative apenas o que sua igreja precisa', page: 'settings', icon: 'settings' },
  ];
  const filtered = items.filter(item => (item.label + item.detail).toLowerCase().includes(query.toLowerCase()));

  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const go = (page) => {
    onNavigate(page);
    onClose();
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 500, background: 'var(--scrim)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 80 }} onClick={onClose}>
      <div style={{ width: 620, maxWidth: 'calc(100vw - 32px)', background: 'var(--bg-raised)', border: '1px solid var(--border-subtle)', borderRadius: 16, boxShadow: 'var(--shadow-xl)', overflow: 'hidden' }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: 14, borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <Icon name="search" size={18} style={{ color: 'var(--fg-muted)' }} />
          <input
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Pesquisar membros, eventos, escalas ou modulos..."
            style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', color: 'var(--fg-default)', fontFamily: 'inherit', fontSize: 15 }}
          />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)', border: '1px solid var(--border-subtle)', borderRadius: 6, padding: '2px 6px' }}>Esc</span>
        </div>
        <div style={{ padding: 8, maxHeight: 420, overflow: 'auto' }}>
          {filtered.map(item => (
            <button key={item.label} onClick={() => go(item.page)} style={{ width: '100%', padding: 12, borderRadius: 10, border: 'none', background: 'transparent', display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left', cursor: 'pointer', color: 'var(--fg-default)' }}>
              <span style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--brand-primary-soft)', color: 'var(--brand-primary)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={item.icon} size={16} />
              </span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: 'block', fontSize: 13.5, fontWeight: 700, color: 'var(--fg-strong)' }}>{item.label}</span>
                <span style={{ display: 'block', fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>{item.detail}</span>
              </span>
              <Icon name="chevronR" size={15} style={{ color: 'var(--fg-muted)' }} />
            </button>
          ))}
          {filtered.length === 0 && (
            <div style={{ padding: 28, textAlign: 'center', color: 'var(--fg-muted)', fontSize: 13 }}>Nenhum resultado encontrado nos dados de demonstracao.</div>
          )}
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
