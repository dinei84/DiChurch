/* global React, Icon */
// Shared UI primitives — DiChurch web app

// ---------------- Button ----------------
function Button({ variant = 'primary', size = 'md', icon, iconRight, children, onClick, type = 'button', disabled, style }) {
  const sizes = {
    sm: { h: 28, px: 10, fs: 12, gap: 6 },
    md: { h: 36, px: 14, fs: 13, gap: 6 },
    lg: { h: 44, px: 18, fs: 14, gap: 8 },
  };
  const variants = {
    primary:   { bg: 'var(--brand-primary)',    color: '#fff',              border: 'none', hover: 'var(--brand-primary-hover)' },
    secondary: { bg: 'var(--bg-surface)',        color: 'var(--fg-strong)',  border: '1px solid var(--border-default)', hover: 'var(--bg-hover)' },
    ghost:     { bg: 'transparent',             color: 'var(--fg-default)', border: 'none', hover: 'var(--bg-hover)' },
    danger:    { bg: 'var(--danger)',           color: '#fff',              border: 'none', hover: '#B91C1C' },
    gold:      { bg: 'var(--brand-accent)',     color: '#2A1F00',           border: 'none', hover: 'var(--brand-accent-hover)' },
    'primary-soft': { bg: 'var(--brand-primary-soft)', color: 'var(--brand-primary-press)', border: 'none', hover: 'rgba(166,75,42,0.18)' },
  };
  const s = sizes[size];
  const v = variants[variant];
  const [hover, setHover] = React.useState(false);
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        height: s.h, padding: `0 ${s.px}px`,
        background: disabled ? 'var(--bg-hover)' : (hover ? v.hover : v.bg),
        color: disabled ? 'var(--fg-subtle)' : v.color,
        border: v.border,
        borderRadius: 10,
        fontFamily: 'inherit', fontWeight: 600, fontSize: s.fs,
        display: 'inline-flex', alignItems: 'center', gap: s.gap,
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 120ms cubic-bezier(0.2,0.8,0.2,1)',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {icon && <Icon name={icon} size={s.fs + 2} />}
      {children}
      {iconRight && <Icon name={iconRight} size={s.fs + 2} />}
    </button>
  );
}

// ---------------- IconButton ----------------
function IconButton({ icon, size = 'md', variant = 'ghost', onClick, label, badge }) {
  const dim = size === 'sm' ? 28 : size === 'lg' ? 40 : 34;
  const [hover, setHover] = React.useState(false);
  const bg = variant === 'ghost' ? (hover ? 'var(--bg-hover)' : 'transparent')
            : variant === 'solid' ? (hover ? 'var(--bg-active)' : 'var(--bg-sunken)')
            : (hover ? 'var(--bg-hover)' : 'var(--bg-surface)');
  return (
    <button
      aria-label={label}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: dim, height: dim, borderRadius: 10,
        background: bg, border: variant === 'outline' ? '1px solid var(--border-default)' : 'none',
        color: 'var(--fg-default)', cursor: 'pointer',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', flexShrink: 0,
      }}
    >
      <Icon name={icon} size={dim === 28 ? 15 : 18} />
      {badge != null && (
        <span style={{
          position: 'absolute', top: 4, right: 4, minWidth: 16, height: 16,
          padding: '0 4px', borderRadius: 999, background: 'var(--danger)',
          color: '#fff', fontSize: 10, fontWeight: 700,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 0 2px var(--bg-surface)'
        }}>{badge}</span>
      )}
    </button>
  );
}

// ---------------- Avatar ----------------
function Avatar({ name, color = '#A64B2A', size = 'md', status }) {
  const dims = { xs: 20, sm: 28, md: 36, lg: 48, xl: 80 };
  const fonts = { xs: 9, sm: 11, md: 13, lg: 16, xl: 26 };
  const d = dims[size], f = fonts[size];
  const initials = (name || '').split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
  const statusColor = { online: '#16A364', busy: '#D97706', offline: '#9BA2B5' }[status];
  return (
    <span style={{ position: 'relative', display: 'inline-block', flexShrink: 0 }}>
      <span style={{
        width: d, height: d, borderRadius: 999, background: color,
        color: '#fff', fontWeight: 600, fontSize: f,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        letterSpacing: 0,
      }}>{initials}</span>
      {statusColor && (
        <span style={{
          position: 'absolute', right: -1, bottom: -1,
          width: Math.max(8, d * 0.28), height: Math.max(8, d * 0.28),
          borderRadius: 999, background: statusColor,
          boxShadow: '0 0 0 2px var(--bg-surface)',
        }} />
      )}
    </span>
  );
}

// AvatarStack
function AvatarStack({ members, max = 4, size = 'md' }) {
  const visible = members.slice(0, max);
  const rest = members.length - visible.length;
  const offset = size === 'sm' ? 8 : 10;
  return (
    <span style={{ display: 'inline-flex' }}>
      {visible.map((m, i) => (
        <span key={m.id} style={{ marginLeft: i === 0 ? 0 : -offset, boxShadow: '0 0 0 2px var(--bg-surface)', borderRadius: 999 }}>
          <Avatar name={m.name} color={m.color} size={size} />
        </span>
      ))}
      {rest > 0 && (
        <span style={{
          marginLeft: -offset, boxShadow: '0 0 0 2px var(--bg-surface)',
          background: 'var(--bg-sunken)', color: 'var(--fg-muted)',
          width: size === 'sm' ? 28 : 36, height: size === 'sm' ? 28 : 36,
          borderRadius: 999, display: 'inline-flex',
          alignItems: 'center', justifyContent: 'center',
          fontWeight: 600, fontSize: size === 'sm' ? 11 : 12,
        }}>+{rest}</span>
      )}
    </span>
  );
}

// ---------------- Badge ----------------
function Badge({ tone = 'neutral', children, dot, icon, square }) {
  const tones = {
    neutral: { bg: 'var(--bg-sunken)',    fg: 'var(--fg-muted)',   dot: '#9BA2B5' },
    success: { bg: 'var(--success-soft)', fg: '#0A6940',           dot: '#16A364' },
    warning: { bg: 'var(--warning-soft)', fg: '#92450C',           dot: '#D97706' },
    danger:  { bg: 'var(--danger-soft)',  fg: '#A11919',           dot: '#DC2626' },
    info:    { bg: 'var(--brand-primary-soft)', fg: 'var(--brand-primary-press)', dot: 'var(--brand-primary)' },
    gold:    { bg: 'var(--brand-accent-soft)', fg: '#78350F', dot: 'var(--brand-accent)' },
    louvor:  { bg: '#F1ECFE', fg: '#5B27B5', dot: '#7C3AED' },
    ensino:  { bg: '#E0F4F8', fg: '#066680', dot: '#0891B2' },
    kids:    { bg: '#FBE7F1', fg: '#9D1758', dot: '#DB2777' },
    jovens:  { bg: '#E4F6EC', fg: '#0A6940', dot: '#16A364' },
    recepcao:{ bg: '#FDF1DD', fg: '#92450C', dot: '#D97706' },
    midia:   { bg: 'var(--tag-midia-soft)', fg: '#494D74', dot: 'var(--tag-midia)' },
  };
  const t = tones[tone] || tones.neutral;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      height: 22, padding: '0 8px',
      borderRadius: square ? 6 : 999,
      background: t.bg, color: t.fg,
      fontSize: 11.5, fontWeight: 600, whiteSpace: 'nowrap',
    }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: 999, background: t.dot }} />}
      {icon && <Icon name={icon} size={12} />}
      {children}
    </span>
  );
}

// Ministry → tone mapping helper (defined in data.jsx; re-exported via window)
// const MINISTRY_TONE = window.MINISTRY_TONE;

// ---------------- Card ----------------
function Card({ children, padded = true, style, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: 'var(--bg-surface)',
      borderRadius: 14,
      boxShadow: 'var(--shadow-xs)',
      border: '1px solid var(--border-subtle)',
      padding: padded ? 20 : 0,
      cursor: onClick ? 'pointer' : 'default',
      ...style,
    }}>{children}</div>
  );
}

// ---------------- Input ----------------
function Input({ placeholder, icon, value, onChange, type = 'text', size = 'md', style }) {
  const h = size === 'sm' ? 32 : 38;
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      height: h, padding: '0 12px',
      background: 'var(--bg-surface)',
      border: '1px solid var(--border-default)',
      borderRadius: 10,
      ...style,
    }}>
      {icon && <Icon name={icon} size={16} style={{ color: 'var(--fg-muted)' }} />}
      <input
        type={type} placeholder={placeholder} value={value} onChange={onChange}
        style={{
          flex: 1, border: 'none', outline: 'none', background: 'transparent',
          fontFamily: 'inherit', fontSize: 14, fontWeight: 500,
          color: 'var(--fg-default)',
        }}
      />
    </div>
  );
}

// ---------------- StatCard ----------------
function StatCard({ label, value, delta, deltaTone = 'success', icon, iconColor = 'var(--brand-primary)', iconBg = 'var(--brand-primary-soft)' }) {
  return (
    <Card>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <div className="t-eyebrow" style={{ marginBottom: 6 }}>{label}</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--fg-strong)', fontVariantNumeric: 'tabular-nums' }}>{value}</span>
            {delta && (
              <span style={{ fontSize: 12, fontWeight: 600, color: deltaTone === 'success' ? 'var(--success)' : deltaTone === 'danger' ? 'var(--danger)' : 'var(--fg-muted)' }}>
                {delta}
              </span>
            )}
          </div>
        </div>
        {icon && (
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: iconBg, color: iconColor,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name={icon} size={18} />
          </div>
        )}
      </div>
    </Card>
  );
}

// ---------------- SegmentedTabs ----------------
function SegmentedTabs({ tabs, value, onChange }) {
  return (
    <div style={{
      display: 'inline-flex', gap: 2, padding: 4,
      background: 'var(--bg-sunken)', borderRadius: 12,
    }}>
      {tabs.map(t => (
        <button key={t.value} onClick={() => onChange?.(t.value)} style={{
          padding: '7px 14px', borderRadius: 9,
          background: value === t.value ? 'var(--bg-surface)' : 'transparent',
          color: value === t.value ? 'var(--fg-strong)' : 'var(--fg-muted)',
          border: 'none', cursor: 'pointer',
          fontFamily: 'inherit', fontSize: 12.5, fontWeight: 600,
          boxShadow: value === t.value ? '0 1px 2px rgba(15,23,42,0.06)' : 'none',
          transition: 'all 120ms cubic-bezier(0.2,0.8,0.2,1)',
        }}>{t.label}</button>
      ))}
    </div>
  );
}

// ---------------- UnderlineTabs ----------------
function UnderlineTabs({ tabs, value, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 24, borderBottom: '1px solid var(--border-subtle)' }}>
      {tabs.map(t => (
        <button key={t.value} onClick={() => onChange?.(t.value)} style={{
          padding: '10px 0', background: 'none', border: 'none', cursor: 'pointer',
          color: value === t.value ? 'var(--fg-strong)' : 'var(--fg-muted)',
          fontFamily: 'inherit', fontSize: 13, fontWeight: 600,
          position: 'relative',
        }}>
          {t.label}
          {t.count != null && (
            <span style={{
              marginLeft: 6, padding: '1px 6px', borderRadius: 999,
              background: value === t.value ? 'var(--brand-primary-soft)' : 'var(--bg-sunken)',
              color: value === t.value ? 'var(--brand-primary-press)' : 'var(--fg-muted)',
              fontSize: 11,
            }}>{t.count}</span>
          )}
          {value === t.value && (
            <span style={{
              position: 'absolute', left: 0, right: 0, bottom: -1, height: 2,
              background: 'var(--brand-primary)', borderRadius: '2px 2px 0 0',
            }} />
          )}
        </button>
      ))}
    </div>
  );
}

// ---------------- SectionHeader ----------------
function SectionHeader({ eyebrow, title, action }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 14 }}>
      <div>
        {eyebrow && <div className="t-eyebrow" style={{ marginBottom: 4 }}>{eyebrow}</div>}
        <h2 style={{ fontSize: 17, fontWeight: 600, color: 'var(--fg-strong)' }}>{title}</h2>
      </div>
      {action}
    </div>
  );
}

Object.assign(window, {
  Button, IconButton, Avatar, AvatarStack, Badge,
  Card, Input, StatCard, SegmentedTabs, UnderlineTabs, SectionHeader,
});
