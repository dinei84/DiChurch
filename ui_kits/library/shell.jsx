/* global React, ReactDOM, Icon, cn, Input */
// =============================================================================
// DiChurch Library · Shell
// Layout chrome: sidebar nav + topbar + dark toggle + ⌘K + hash routing.
// =============================================================================

const NAV = [
  { section: 'Início', items: [
    { id: 'overview',    label: 'Overview',      icon: 'home' },
    { id: 'foundations', label: 'Foundations',   icon: 'book' },
  ]},
  { section: 'Controles', items: [
    { id: 'buttons',   label: 'Buttons',    icon: 'zap' },
    { id: 'inputs',    label: 'Inputs',     icon: 'edit' },
    { id: 'selection', label: 'Selection',  icon: 'check' },
  ]},
  { section: 'Display', items: [
    { id: 'display',     label: 'Badges & chips', icon: 'star' },
    { id: 'avatars',     label: 'Avatars',        icon: 'user' },
    { id: 'cards',       label: 'Cards',          icon: 'copy' },
  ]},
  { section: 'Navegação', items: [
    { id: 'navigation', label: 'Sidebar',    icon: 'home' },
    { id: 'tabs',       label: 'Tabs',       icon: 'chevronRight' },
    { id: 'command',    label: 'Command',    icon: 'command' },
  ]},
  { section: 'Feedback', items: [
    { id: 'feedback',  label: 'Toast & alert', icon: 'bell' },
    { id: 'loading',   label: 'Loading',       icon: 'loader' },
    { id: 'empty',     label: 'Empty states',  icon: 'info' },
  ]},
  { section: 'Overlay', items: [
    { id: 'modal',     label: 'Modal',    icon: 'externalLink' },
    { id: 'dropdown',  label: 'Dropdown', icon: 'chevronDown' },
    { id: 'tooltip',   label: 'Tooltip',  icon: 'message' },
  ]},
  { section: 'Dados', items: [
    { id: 'tables',    label: 'Tables',   icon: 'filter' },
    { id: 'kpi',       label: 'KPI',      icon: 'star' },
    { id: 'timeline',  label: 'Timeline', icon: 'clock' },
    { id: 'calendar',  label: 'Calendar', icon: 'calendar' },
  ]},
  { section: 'Comunicação', items: [
    { id: 'chat',          label: 'Chat',          icon: 'message' },
    { id: 'reactions',     label: 'Reactions',     icon: 'smile' },
    { id: 'notifications', label: 'Notifications', icon: 'bell' },
  ]},
];

const FLAT_NAV = NAV.flatMap(s => s.items);

function useHashRoute() {
  const [route, setRoute] = React.useState(() => window.location.hash.replace(/^#\/?/, '') || 'overview');
  React.useEffect(() => {
    const onHash = () => setRoute(window.location.hash.replace(/^#\/?/, '') || 'overview');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return [route, (id) => { window.location.hash = `#/${id}`; }];
}

function useDarkMode() {
  const [dark, setDark] = React.useState(() => {
    try { return localStorage.getItem('dichurch-lib-theme') === 'dark'; } catch (e) { return false; }
  });
  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    try { localStorage.setItem('dichurch-lib-theme', dark ? 'dark' : 'light'); } catch (e) {}
  }, [dark]);
  return [dark, setDark];
}

function Shell({ children }) {
  const [route, go] = useHashRoute();
  const [dark, setDark] = useDarkMode();
  const [search, setSearch] = React.useState('');
  const [paletteOpen, setPaletteOpen] = React.useState(false);

  // ⌘K toggles command palette
  React.useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen(p => !p);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const current = FLAT_NAV.find(i => i.id === route) || FLAT_NAV[0];

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--bg-canvas)' }}>
      {/* Sidebar */}
      <aside style={{ width: 240, background: 'var(--bg-surface)', borderRight: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg width="28" height="28" viewBox="0 0 48 48"><rect x="2" y="2" width="44" height="44" rx="10" fill="var(--brand-primary)" /><path d="M14 13.5h11.2c6.4 0 11.3 4.6 11.3 10.5S31.6 34.5 25.2 34.5H14V13.5z" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round" /><circle cx="35.5" cy="14" r="3" fill="var(--brand-mint)"/></svg>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)', letterSpacing: '-0.018em' }}>DiChurch</div>
            <div style={{ fontSize: 10.5, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)' }}>Library · v1.0</div>
          </div>
        </div>

        <div style={{ padding: '0 12px 8px' }}>
          <button
            onClick={() => setPaletteOpen(true)}
            className="input input-search input-sm"
            style={{ width: '100%', cursor: 'pointer' }}
          >
            <Icon name="search" size={14} color="var(--fg-muted)" />
            <span style={{ flex: 1, textAlign: 'left', color: 'var(--fg-muted)' }}>Buscar componente</span>
            <span className="kbd">⌘K</span>
          </button>
        </div>

        <nav style={{ flex: 1, overflowY: 'auto', padding: '4px 12px 20px' }}>
          {NAV.map(section => (
            <div key={section.section}>
              <div className="sidebar-section-label">{section.section}</div>
              {section.items.map(item => (
                <div
                  key={item.id}
                  className="sidebar-item"
                  data-active={route === item.id || undefined}
                  onClick={() => go(item.id)}
                >
                  <span className="sidebar-item-icon"><Icon name={item.icon} size={16} /></span>
                  <span>{item.label}</span>
                  {item.soon && <span style={{ marginLeft: 'auto', width: 5, height: 5, borderRadius: 999, background: 'var(--border-strong)', flexShrink: 0 }} aria-label="em breve" />}
                </div>
              ))}
            </div>
          ))}
        </nav>

        <div style={{ padding: 12, borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            onClick={() => setDark(d => !d)}
            className="btn btn-ghost btn-sm"
            style={{ flex: 1, justifyContent: 'flex-start' }}
          >
            <Icon name={dark ? 'sun' : 'moon'} size={14} />
            {dark ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        <div style={{
          position: 'sticky', top: 0, zIndex: 10,
          background: 'var(--bg-canvas)',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '14px 32px', display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div className="breadcrumbs">
            <span>Library</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-current">{current.label}</span>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)' }}>
            <span style={{ width: 6, height: 6, background: 'var(--brand-mint)', borderRadius: 999 }}></span>
            <span>Atualizado em 14 mai. 2026</span>
          </div>
        </div>

        <div style={{ padding: '40px 56px 80px', maxWidth: 1200, width: '100%' }}>
          {children(route)}
        </div>
      </main>

      {/* Command palette */}
      {paletteOpen && (
        <CommandPalette
          query={search}
          setQuery={setSearch}
          onSelect={(id) => { go(id); setPaletteOpen(false); setSearch(''); }}
          onClose={() => { setPaletteOpen(false); setSearch(''); }}
        />
      )}
    </div>
  );
}

function CommandPalette({ query, setQuery, onSelect, onClose }) {
  const inputRef = React.useRef(null);
  React.useEffect(() => { inputRef.current && inputRef.current.focus(); }, []);

  const q = query.toLowerCase().trim();
  const matches = FLAT_NAV.filter(i => i.label.toLowerCase().includes(q) || i.id.includes(q));
  const [active, setActive] = React.useState(0);
  React.useEffect(() => { setActive(0); }, [q]);

  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(a => Math.min(matches.length - 1, a + 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(a => Math.max(0, a - 1)); }
      else if (e.key === 'Enter' && matches[active]) { onSelect(matches[active].id); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [matches, active, onSelect]);

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'var(--scrim)', zIndex: 1000, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 120 }} onClick={onClose}>
      <div className="command" style={{ width: 560 }} onClick={(e) => e.stopPropagation()}>
        <div className="command-input">
          <Icon name="search" size={18} color="var(--fg-muted)" />
          <input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar componente..." />
          <span className="kbd">esc</span>
        </div>
        <div className="command-list">
          {matches.length === 0 ? (
            <div style={{ padding: 20, textAlign: 'center', color: 'var(--fg-muted)', fontSize: 'var(--fs-sm)' }}>Nada encontrado</div>
          ) : matches.map((m, i) => (
            <div key={m.id} className="command-item" data-active={i === active || undefined} onMouseEnter={() => setActive(i)} onClick={() => onSelect(m.id)}>
              <Icon name={m.icon} size={16} color="var(--fg-muted)" />
              <span>{m.label}</span>
              <span className="command-item-shortcut kbd">{i === active ? '↵' : '·'}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Shell, NAV, FLAT_NAV });
