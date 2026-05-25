/* global React, Icon, IconButton, Avatar, Badge, NOTIFICATIONS, MEMBERS */
// App shell: Sidebar + TopBar

function Sidebar({ active, onNavigate, collapsed, onToggleCollapse }) {
  const nav = [
    { id: 'dashboard',     label: 'Dashboard',     icon: 'dashboard' },
    { id: 'members',       label: 'Membros',       icon: 'users',     badge: '142' },
    { id: 'schedules',     label: 'Escalas',       icon: 'calendar',  badge: '3' },
    { id: 'events',        label: 'Eventos',       icon: 'pin2' },
    { id: 'communication', label: 'Comunicação',   icon: 'message',   badge: '12' },
    { id: 'finance',       label: 'Financeiro',    icon: 'money' },
  ];
  const secondary = [
    { id: 'settings', label: 'Configurações', icon: 'settings' },
  ];

  return (
    <aside style={{
      width: collapsed ? 64 : 256,
      background: 'var(--bg-surface)',
      borderRight: '1px solid var(--border-subtle)',
      display: 'flex', flexDirection: 'column',
      flexShrink: 0, transition: 'width 200ms cubic-bezier(0.2,0.8,0.2,1)',
    }}>
      {/* Brand */}
      <div style={{
        height: 56, display: 'flex', alignItems: 'center',
        padding: collapsed ? '0 12px' : '0 16px', gap: 10,
        borderBottom: '1px solid var(--border-subtle)',
      }}>
        <svg width="32" height="32" viewBox="0 0 48 48" fill="none" style={{ flexShrink: 0 }}>
          <rect x="2" y="2" width="44" height="44" rx="12" fill="var(--brand-primary)"/>
          <path d="M14 13.5h11.2c6.4 0 11.3 4.6 11.3 10.5S31.6 34.5 25.2 34.5H14V13.5z" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round"/>
          <circle cx="35" cy="14" r="3" fill="var(--brand-mint)"/>
        </svg>
        {!collapsed && (
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--fg-strong)', lineHeight: 1.1 }}>DiChurch</div>
            <div style={{ fontSize: 11, color: 'var(--fg-muted)', marginTop: 2 }}>Igreja Vida Nova</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: 12, display: 'flex', flexDirection: 'column', gap: 2, overflow: 'auto' }}>
        {!collapsed && <div className="t-eyebrow" style={{ padding: '8px 8px 4px' }}>Geral</div>}
        {nav.map(item => (
          <NavItem key={item.id} item={item} active={active === item.id} collapsed={collapsed} onClick={() => onNavigate(item.id)} />
        ))}

        <div style={{ flex: 1 }} />

        {!collapsed && <div className="t-eyebrow" style={{ padding: '8px 8px 4px' }}>Conta</div>}
        {secondary.map(item => (
          <NavItem key={item.id} item={item} active={active === item.id} collapsed={collapsed} onClick={() => onNavigate(item.id)} />
        ))}
      </nav>

      {/* User card */}
      <div style={{
        padding: 12, borderTop: '1px solid var(--border-subtle)',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <Avatar name="Renata Ferreira" color="#A64B2A" size="md" status="online" />
        {!collapsed && (
          <>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-strong)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Renata Ferreira</div>
              <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>Administradora</div>
            </div>
            <button onClick={onToggleCollapse} style={{ background: 'none', border: 'none', color: 'var(--fg-muted)', cursor: 'pointer', padding: 4 }}>
              <Icon name="chevronL" size={16} />
            </button>
          </>
        )}
      </div>
    </aside>
  );
}

function NavItem({ item, active, collapsed, onClick }) {
  const [hover, setHover] = React.useState(false);
  const bg = active ? 'var(--brand-primary-soft)' : (hover ? 'var(--bg-hover)' : 'transparent');
  const color = active ? 'var(--brand-primary-press)' : 'var(--fg-default)';
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      title={collapsed ? item.label : undefined}
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: collapsed ? '8px 0' : '8px 10px',
        justifyContent: collapsed ? 'center' : 'flex-start',
        background: bg, color, border: 'none',
        borderRadius: 10, cursor: 'pointer',
        fontFamily: 'inherit', fontSize: 13, fontWeight: active ? 600 : 500,
        transition: 'all 120ms cubic-bezier(0.2,0.8,0.2,1)',
        textAlign: 'left', width: '100%',
      }}
    >
      <Icon name={item.icon} size={18} stroke={active ? 1.8 : 1.6} />
      {!collapsed && (
        <>
          <span style={{ flex: 1 }}>{item.label}</span>
          {item.badge && (
            <span style={{
              fontSize: 10.5, fontWeight: 600,
              padding: '1px 6px', borderRadius: 999,
              background: active ? 'rgba(59,107,245,0.15)' : 'var(--bg-sunken)',
              color: active ? 'var(--brand-primary-press)' : 'var(--fg-muted)',
            }}>{item.badge}</span>
          )}
        </>
      )}
    </button>
  );
}

function TopBar({ onSearchOpen, onToggleTheme, theme, onNotifOpen, notifOpen, notifCount }) {
  return (
    <header style={{
      height: 56, flexShrink: 0,
      background: 'var(--bg-surface)',
      borderBottom: '1px solid var(--border-subtle)',
      display: 'flex', alignItems: 'center',
      padding: '0 20px', gap: 12, zIndex: 10,
    }}>
      {/* Search */}
      <button onClick={onSearchOpen} style={{
        flex: 1, maxWidth: 480, height: 36, padding: '0 12px',
        background: 'var(--bg-sunken)', border: '1px solid transparent',
        borderRadius: 10, display: 'flex', alignItems: 'center', gap: 10,
        cursor: 'pointer', color: 'var(--fg-muted)',
        fontFamily: 'inherit', fontSize: 13, textAlign: 'left',
      }}>
        <Icon name="search" size={16} />
        <span style={{ flex: 1 }}>Pesquisar membros, eventos, escalas…</span>
        <span style={{
          fontFamily: 'JetBrains Mono', fontSize: 11,
          padding: '1px 6px', borderRadius: 5,
          background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)',
        }}>⌘K</span>
      </button>

      <div style={{ flex: 1 }} />

      <IconButton icon={theme === 'dark' ? 'sun' : 'moon'} onClick={onToggleTheme} label="Alternar tema" />
      <div style={{ position: 'relative' }}>
        <IconButton icon="bell" onClick={onNotifOpen} label="Notificações" badge={notifCount} />
        {notifOpen && <NotificationsPanel />}
      </div>
      <Avatar name="Renata Ferreira" color="#A64B2A" size="md" />
    </header>
  );
}

function NotificationsPanel() {
  const memberById = (id) => MEMBERS.find(m => m.id === id);
  return (
    <div style={{
      position: 'absolute', top: 'calc(100% + 8px)', right: 0,
      width: 360, background: 'var(--bg-raised)',
      borderRadius: 14, boxShadow: 'var(--shadow-lg)',
      border: '1px solid var(--border-subtle)',
      zIndex: 200, overflow: 'hidden',
    }}>
      <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg-strong)' }}>Notificações</div>
        <button style={{ background: 'none', border: 'none', color: 'var(--brand-primary)', fontFamily: 'inherit', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Marcar tudo como lido</button>
      </div>
      <div style={{ maxHeight: 380, overflow: 'auto' }}>
        {NOTIFICATIONS.map(n => {
          const m = memberById(n.who);
          const kindIcon = { schedule: 'calendar', conflict: 'alert', message: 'message', birthday: 'gift', payment: 'money' }[n.kind];
          const kindColor = { schedule: '#16A364', conflict: '#DC2626', message: '#4F46E5', birthday: '#F59E0B', payment: '#7C3AED' }[n.kind];
          return (
            <div key={n.id} style={{
              padding: '12px 16px', display: 'flex', gap: 10,
              background: n.read ? 'transparent' : 'rgba(59,107,245,0.04)',
              borderBottom: '1px solid var(--border-subtle)',
              cursor: 'pointer',
            }}>
              {m ? (
                <Avatar name={m.name} color={m.color} size="sm" />
              ) : (
                <span style={{ width: 28, height: 28, borderRadius: 999, background: kindColor + '22', color: kindColor, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon name={kindIcon} size={14} />
                </span>
              )}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12.5, color: 'var(--fg-default)', lineHeight: 1.4 }}>{n.text}</div>
                <div style={{ fontSize: 11, color: 'var(--fg-muted)', marginTop: 3 }}>{n.time}</div>
              </div>
              {!n.read && <span style={{ width: 8, height: 8, borderRadius: 999, background: 'var(--brand-primary)', marginTop: 6, flexShrink: 0 }} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

Object.assign(window, { Sidebar, TopBar });
