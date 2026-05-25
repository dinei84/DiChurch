/* global React, IOSDevice, Icon */

// =============================================================================
// Mobile primitives for DiChurch
// =============================================================================

// ────────────── Avatar ──────────────
function MAv({ name, color = '#4F46E5', size = 36, ring }) {
  const initials = (name || '').split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
  return (
    <span style={{
      width: size, height: size, borderRadius: 999, background: color,
      color: '#fff', fontWeight: 600, fontSize: size * 0.38,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0, boxShadow: ring ? `0 0 0 2px ${ring}` : 'none',
    }}>{initials}</span>
  );
}

// ────────────── Tag / Badge ──────────────
function MTag({ tone = 'info', children, dot, size = 'md' }) {
  const tones = {
    info:     { bg: '#EAF0FE', fg: '#3730A3', dot: '#4F46E5' },
    success:  { bg: '#E4F6EC', fg: '#0A6940', dot: '#16A364' },
    warning:  { bg: '#FDF1DD', fg: '#92450C', dot: '#D97706' },
    danger:   { bg: '#FBE5E5', fg: '#A11919', dot: '#DC2626' },
    gold:     { bg: '#FEF6E0', fg: '#78350F', dot: '#F59E0B' },
    louvor:   { bg: '#F1ECFE', fg: '#5B27B5', dot: '#7C3AED' },
    ensino:   { bg: '#E0F4F8', fg: '#066680', dot: '#0891B2' },
    kids:     { bg: '#FBE7F1', fg: '#9D1758', dot: '#DB2777' },
    jovens:   { bg: '#E4F6EC', fg: '#0A6940', dot: '#16A364' },
    midia:    { bg: '#ECEBFD', fg: '#352FAA', dot: '#4F46E5' },
    recepcao: { bg: '#FDF1DD', fg: '#92450C', dot: '#D97706' },
    neutral:  { bg: '#EFF1F6', fg: '#4F5668', dot: '#9BA2B5' },
  };
  const t = tones[tone] || tones.info;
  const h = size === 'sm' ? 18 : 22;
  const fs = size === 'sm' ? 10 : 11;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      height: h, padding: '0 8px', borderRadius: 999,
      background: t.bg, color: t.fg, fontSize: fs, fontWeight: 600,
      whiteSpace: 'nowrap',
    }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: 999, background: t.dot }} />}
      {children}
    </span>
  );
}

// ────────────── Button ──────────────
function MBtn({ children, variant = 'primary', icon, iconRight, onClick, size = 'md', style }) {
  const variants = {
    primary:    { bg: '#4F46E5', fg: '#fff', border: 'none' },
    secondary:  { bg: 'transparent', fg: '#1F2433', border: '1.5px solid #E3E6EE' },
    ghost:      { bg: 'transparent', fg: '#1F2433', border: 'none' },
    danger:     { bg: '#DC2626', fg: '#fff', border: 'none' },
    soft:       { bg: '#EAF0FE', fg: '#3730A3', border: 'none' },
    dangerSoft: { bg: '#FBE5E5', fg: '#A11919', border: 'none' },
  };
  const v = variants[variant];
  const sizes = { sm: { h: 32, fs: 12.5, px: 12 }, md: { h: 40, fs: 13.5, px: 14 }, lg: { h: 48, fs: 14, px: 18 } };
  const s = sizes[size];
  return (
    <button onClick={onClick} style={{
      height: s.h, padding: `0 ${s.px}px`,
      background: v.bg, color: v.fg, border: v.border,
      borderRadius: 12,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7,
      fontFamily: 'inherit', fontWeight: 600, fontSize: s.fs, cursor: 'pointer',
      transition: 'background 120ms cubic-bezier(0.2,0.8,0.2,1), transform 120ms cubic-bezier(0.2,0.8,0.2,1)',
      ...style,
    }}>
      {icon && <Icon name={icon} size={s.fs + 3} />}
      {children}
      {iconRight && <Icon name={iconRight} size={s.fs + 3} />}
    </button>
  );
}

// ────────────── Top bar ──────────────
function MTopBar({ title, subtitle, onBack, action, leftAction, style }) {
  return (
    <div style={{
      height: 52, padding: '0 8px', display: 'flex', alignItems: 'center', gap: 4,
      borderBottom: '1px solid #EFF1F6', background: '#fff',
      ...style,
    }}>
      {onBack ? (
        <button onClick={onBack} style={iconBtnStyle()}><Icon name="chevronL" size={20} /></button>
      ) : leftAction || <div style={{ width: 36 }} />}
      <div style={{ flex: 1, textAlign: title ? 'center' : 'left', minWidth: 0 }}>
        {title && <div style={{ fontSize: 15, fontWeight: 600, color: '#0B1020', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{title}</div>}
        {subtitle && <div style={{ fontSize: 11, color: '#6E7689', marginTop: 1 }}>{subtitle}</div>}
      </div>
      {action || <div style={{ width: 36 }} />}
    </div>
  );
}
function iconBtnStyle() {
  return {
    width: 36, height: 36, borderRadius: 10, border: 'none', background: 'transparent',
    color: '#1F2433', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
  };
}

// ────────────── Bottom nav ──────────────
function MBottomNav({ active, onChange, items }) {
  const isStandalone = window.isStandaloneMobile;
  const pb = isStandalone ? 'env(safe-area-inset-bottom, 16px)' : '16px';
  const h = isStandalone ? 'calc(64px + env(safe-area-inset-bottom, 16px))' : '80px';
  const pt = isStandalone ? '6px' : '10px';

  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      height: h, paddingBottom: pb,
      background: 'rgba(255,255,255,0.92)',
      backdropFilter: 'blur(14px) saturate(180%)',
      WebkitBackdropFilter: 'blur(14px) saturate(180%)',
      borderTop: '1px solid rgba(0,0,0,0.06)',
      display: 'flex', alignItems: 'center', zIndex: 5,
    }}>
      {items.map(it => (
        <button
          key={it.id} onClick={() => onChange(it.id)}
          style={{
            flex: 1, height: '100%', border: 'none', background: 'none',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: 3, paddingTop: pt, cursor: 'pointer',
            color: active === it.id ? '#4F46E5' : '#9BA2B5',
            fontFamily: 'inherit',
          }}
        >
          <span style={{ position: 'relative' }}>
            <Icon name={it.icon} size={22} stroke={active === it.id ? 2 : 1.6} />
            {it.badge != null && (
              <span style={{
                position: 'absolute', top: -4, right: -8, minWidth: 14, height: 14, padding: '0 4px',
                borderRadius: 999, background: '#DC2626', color: '#fff', fontSize: 9, fontWeight: 700,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 0 2px #fff',
              }}>{it.badge}</span>
            )}
          </span>
          <span style={{ fontSize: 10, fontWeight: 600 }}>{it.label}</span>
        </button>
      ))}
    </div>
  );
}

// ────────────── FAB ──────────────
function MFAB({ icon, onClick, label, color = '#4F46E5' }) {
  return (
    <button onClick={onClick} style={{
      position: 'absolute', right: 16, bottom: 96,
      width: 56, height: 56, borderRadius: 999, border: 'none',
      background: color, color: '#fff',
      boxShadow: '0 8px 20px -4px rgba(59,107,245,0.4), 0 4px 8px rgba(15,23,42,0.1)',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      cursor: 'pointer', zIndex: 4,
    }} aria-label={label}>
      <Icon name={icon} size={22} stroke={2} />
    </button>
  );
}

// ────────────── Bottom Sheet ──────────────
function MSheet({ open, onClose, title, children, footer }) {
  if (!open) return null;
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 30,
      animation: 'fadeIn 220ms cubic-bezier(0.2,0.8,0.2,1)',
    }} onClick={onClose}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,16,32,0.42)' }} />
      <div
        onClick={e => e.stopPropagation()}
        style={{
          position: 'absolute', left: 0, right: 0, bottom: 0,
          background: '#fff', borderRadius: '22px 22px 0 0',
          boxShadow: '0 -8px 32px rgba(15,23,42,0.12)',
          paddingBottom: 24,
          maxHeight: '85%', display: 'flex', flexDirection: 'column',
          animation: 'slideUp 280ms cubic-bezier(0.2,0.8,0.2,1)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 8 }}>
          <span style={{ width: 36, height: 4, borderRadius: 999, background: '#CBD0DD' }} />
        </div>
        {title && (
          <div style={{ padding: '12px 20px 6px', borderBottom: '1px solid #EFF1F6' }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#0B1020' }}>{title}</div>
          </div>
        )}
        <div style={{ flex: 1, overflow: 'auto', padding: 20 }}>{children}</div>
        {footer && <div style={{ padding: '12px 20px 0', borderTop: '1px solid #EFF1F6' }}>{footer}</div>}
      </div>
    </div>
  );
}

// ────────────── Toast ──────────────
function MToast({ kind = 'success', message, action }) {
  const tones = {
    success: { bg: '#0F1424', icon: 'check', iconColor: '#34D399' },
    danger:  { bg: '#0F1424', icon: 'alert', iconColor: '#FCA5A5' },
    info:    { bg: '#0F1424', icon: 'info',  iconColor: '#93B5FF' },
  };
  const t = tones[kind] || tones.success;
  return (
    <div style={{
      position: 'absolute', left: 16, right: 16, bottom: 100, zIndex: 40,
      background: t.bg, color: '#F4F6FB',
      borderRadius: 14, padding: '12px 14px',
      display: 'flex', alignItems: 'center', gap: 10,
      boxShadow: '0 12px 32px rgba(0,0,0,0.25)',
      fontSize: 13, fontWeight: 500,
      animation: 'slideUp 280ms cubic-bezier(0.2,0.8,0.2,1)',
    }}>
      <span style={{ color: t.iconColor, flexShrink: 0 }}><Icon name={t.icon} size={16} /></span>
      <span style={{ flex: 1 }}>{message}</span>
      {action && <button onClick={action.onClick} style={{ background: 'none', border: 'none', color: '#8AB4FF', fontWeight: 600, fontSize: 12.5, fontFamily: 'inherit', cursor: 'pointer' }}>{action.label}</button>}
    </div>
  );
}

// ────────────── Notification banner (top of screen) ──────────────
function MNotificationBanner({ avatar, app = 'DiChurch', title, body, onTap }) {
  return (
    <div onClick={onTap} style={{
      position: 'absolute', left: 8, right: 8, top: 60, zIndex: 30,
      padding: '10px 14px', borderRadius: 18,
      background: 'rgba(247,248,251,0.88)',
      backdropFilter: 'blur(18px) saturate(180%)',
      WebkitBackdropFilter: 'blur(18px) saturate(180%)',
      border: '0.5px solid rgba(0,0,0,0.06)',
      boxShadow: '0 8px 24px -4px rgba(15,23,42,0.18)',
      display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer',
      animation: 'slideDown 320ms cubic-bezier(0.2,0.8,0.2,1)',
    }}>
      <span style={{ width: 28, height: 28, borderRadius: 7, background: 'linear-gradient(135deg,#4F46E5,#818CF8)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <svg width="16" height="16" viewBox="0 0 48 48"><path d="M14 13.5h11.2c6.4 0 11.3 4.6 11.3 10.5S31.6 34.5 25.2 34.5H14V13.5z" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinejoin="round"/></svg>
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 1 }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: '#0B1020' }}>{app}</span>
          <span style={{ fontSize: 11, color: '#6E7689' }}>· agora</span>
        </div>
        <div style={{ fontSize: 13, fontWeight: 600, color: '#0B1020', lineHeight: 1.3 }}>{title}</div>
        <div style={{ fontSize: 12.5, color: '#1F2433', marginTop: 2, lineHeight: 1.4 }}>{body}</div>
      </div>
    </div>
  );
}

// ────────────── Section header ──────────────
function MSection({ title, action, style, children }) {
  return (
    <div style={{ padding: '0 16px', ...style }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 10 }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: '#0B1020', letterSpacing: '-0.01em', margin: 0 }}>{title}</h2>
        {action}
      </div>
      {children}
    </div>
  );
}

// ────────────── Card ──────────────
function MCard({ children, onClick, padded = true, style }) {
  return (
    <div onClick={onClick} style={{
      background: '#fff', borderRadius: 16,
      border: '1px solid rgba(15,23,42,0.05)',
      padding: padded ? 14 : 0,
      cursor: onClick ? 'pointer' : 'default',
      ...style,
    }}>{children}</div>
  );
}

// ────────────── Phone shell ──────────────
function MPhone({ children, label, withNav, navItems, navActive, onNavChange, fab, sheet, toast, notification }) {
  if (window.isStandaloneMobile) {
    const navH = withNav ? 'calc(64px + env(safe-area-inset-bottom, 16px))' : 'env(safe-area-inset-bottom, 0px)';
    return (
      <div style={{
        position: 'fixed', inset: 0,
        paddingTop: 'env(safe-area-inset-top, 24px)',
        paddingBottom: navH,
        overflow: 'hidden', background: '#F7F8FB',
        display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
          {children}
        </div>
        {notification}
        {fab && React.cloneElement(fab, {
          style: {
            ...fab.props.style,
            position: 'absolute',
            right: 16,
            bottom: withNav ? 'calc(80px + env(safe-area-inset-bottom, 16px) + 16px)' : 'calc(env(safe-area-inset-bottom, 0px) + 16px)',
          }
        })}
        {sheet}
        {toast && React.cloneElement(toast, {
          style: {
            ...toast.props.style,
            position: 'absolute',
            left: 16,
            right: 16,
            bottom: withNav ? 'calc(80px + env(safe-area-inset-bottom, 16px) + 20px)' : 'calc(env(safe-area-inset-bottom, 0px) + 20px)',
          }
        })}
        {withNav && navItems && <MBottomNav active={navActive} onChange={onNavChange} items={navItems} />}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
      <IOSDevice width={390} height={780} dark={false}>
        <div data-screen-label={`Mobile · ${label}`} style={{
          position: 'absolute', inset: 0, paddingTop: 54, paddingBottom: withNav ? 80 : 0,
          overflow: 'hidden', background: '#F7F8FB',
          display: 'flex', flexDirection: 'column',
        }}>
          {children}
        </div>
        {notification}
        {fab}
        {sheet}
        {toast}
        {withNav && navItems && <MBottomNav active={navActive} onChange={onNavChange} items={navItems} />}
      </IOSDevice>
      {label && <div style={{ fontSize: 12, fontWeight: 600, color: '#0B1020' }}>{label}</div>}
    </div>
  );
}

// Standard 5-item bottom nav for DiChurch member-facing app
const DEFAULT_NAV = [
  { id: 'home',         icon: 'home',     label: 'Início' },
  { id: 'schedules',    icon: 'calendar', label: 'Escalas', badge: 1 },
  { id: 'members',      icon: 'users',    label: 'Pessoas' },
  { id: 'communication',icon: 'message',  label: 'Mural',   badge: 3 },
  { id: 'profile',      icon: 'user',     label: 'Eu' },
];

Object.assign(window, {
  MAv, MTag, MBtn, MTopBar, MBottomNav, MFAB, MSheet, MToast,
  MNotificationBanner, MSection, MCard, MPhone, DEFAULT_NAV, iconBtnStyle,
});
