/* global React */
// =============================================================================
// DiChurch · Primitives
// Small React wrappers that map props → className.
// The actual styling lives in library.css — these components just enforce
// consistent prop shapes and inject the right tokens.
// =============================================================================

const cn = (...parts) => parts.filter(Boolean).join(' ');

// ---------------- Icon ----------------
// A tiny inline-SVG library for the Lucide glyphs we use. Stroke = 1.5.
const ICONS = {
  search:     'M11 4a7 7 0 1 0 4.95 11.95l4.05 4.05M11 4l0 0',
  chevronDown:'m6 9 6 6 6-6',
  chevronUp:  'm6 15 6-6 6 6',
  chevronRight:'m9 6 6 6-6 6',
  chevronLeft:'m15 6-6 6 6 6',
  check:      'M20 6 9 17l-5-5',
  close:      'M18 6 6 18 M6 6l12 12',
  plus:       'M12 5v14 M5 12h14',
  minus:      'M5 12h14',
  user:       'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
  users:      'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M22 21v-2a4 4 0 0 0-3-3.87 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M16 3.13a4 4 0 0 1 0 7.75',
  calendar:   'M3 4h18v18H3V4z M3 10h18 M8 2v4 M16 2v4',
  mail:       'M22 6 12 13 2 6 M2 6h20v12H2V6z',
  lock:       'M19 11H5v10h14V11z M8 11V7a4 4 0 1 1 8 0v4',
  eye:        'M2 12s4-8 10-8 10 8 10 8-4 8-10 8S2 12 2 12z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  eyeOff:     'M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94 M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24 M2 2l20 20',
  info:       'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 16v-4 M12 8h.01',
  warning:    'm21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z M12 9v4 M12 17h.01',
  danger:     'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M15 9l-6 6 M9 9l6 6',
  success:    'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z m-3-11 3 3 5-5',
  bell:       'M18 8A6 6 0 1 0 6 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 0 1-3.46 0',
  home:       'm3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z m6 13V12h6v10',
  settings:   'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  more:       'M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z M19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z M5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  filter:     'M22 3H2l8 9.46V19l4 2v-8.54L22 3z',
  arrowRight: 'M5 12h14 m-6-6 6 6-6 6',
  arrowLeft:  'M19 12H5 m6-6-6 6 6 6',
  externalLink:'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6 M15 3h6v6 M10 14 21 3',
  trash:      'M3 6h18 m-2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6 m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',
  edit:       'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z',
  upload:     'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M17 8l-5-5-5 5 m5-5v12',
  download:   'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 m4-5 5 5 5-5 m-5-7v12',
  copy:       'M20 9h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2z M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1',
  music:      'M9 18V5l12-2v13 m-12 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0z m12-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  book:       'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2V3z M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7V3z',
  message:    'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z',
  cake:       'M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8 M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1 m-7-9V4 m0 0c0-1 1-1 1-2s-1-1-1-2 c0 1 1 1 1 2s-1 1-1 2z',
  command:    'M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z',
  sun:        'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M12 1v2 M12 21v2 M4.22 4.22l1.42 1.42 M18.36 18.36l1.42 1.42 M1 12h2 M21 12h2 M4.22 19.78l1.42-1.42 M18.36 5.64l1.42-1.42',
  moon:       'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z',
  zap:        'M13 2 3 14h9l-1 8 10-12h-9l1-8z',
  gift:       'M20 12v10H4V12 m20-5H2v5h20V7z M12 22V7 M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z',
  loader:     'M12 2v4 M12 18v4 M4.93 4.93l2.83 2.83 M16.24 16.24l2.83 2.83 M2 12h4 M18 12h4 M4.93 19.07l2.83-2.83 M16.24 7.76l2.83-2.83',
  clock:      'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z m-10-6v6l4 2',
  pin:        'M12 17v5 M9 4a3 3 0 0 1 6 0v6h2v3H7v-3h2V4z',
  star:       'm12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  smile:      'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M8 14s1.5 2 4 2 4-2 4-2 M9 9h.01 M15 9h.01',
};

function Icon({ name, size = 16, strokeWidth = 1.5, color = 'currentColor', style }) {
  const path = ICONS[name];
  if (!path) return <span style={{ width: size, height: size, ...style }}>?</span>;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, ...style }}>
      <path d={path}></path>
    </svg>
  );
}

// ---------------- Button ----------------
function Button({ children, variant = 'primary', size = 'md', iconLeft, iconRight, loading, full, disabled, onClick, type = 'button', kbd, asChild, className, style }) {
  const iconSize = size === 'sm' ? 14 : size === 'lg' ? 18 : size === 'xl' ? 20 : 16;
  return (
    <button
      type={type}
      className={cn('btn', `btn-${variant}`, `btn-${size}`, full && 'btn-full', className)}
      data-loading={loading || undefined}
      disabled={disabled || loading}
      onClick={onClick}
      style={style}
    >
      {iconLeft && <Icon name={iconLeft} size={iconSize} />}
      {children}
      {iconRight && <Icon name={iconRight} size={iconSize} />}
      {kbd && <span className="kbd">{kbd}</span>}
    </button>
  );
}

function IconButton({ icon, size = 'md', variant = 'ghost', onClick, label, badge, className, style }) {
  const dim = size === 'sm' ? 28 : size === 'lg' ? 44 : 36;
  const iconSize = size === 'sm' ? 14 : size === 'lg' ? 20 : 18;
  return (
    <button
      aria-label={label}
      className={cn('btn', `btn-${variant}`, 'btn-icon-only', className)}
      onClick={onClick}
      style={{ width: dim, height: dim, position: 'relative', ...style }}
    >
      <Icon name={icon} size={iconSize} />
      {badge != null && (
        <span style={{ position: 'absolute', top: 3, right: 3, minWidth: 16, height: 16, padding: '0 4px', borderRadius: 999, background: 'var(--danger)', color: '#fff', fontSize: 10, fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 0 2px var(--bg-surface)' }}>{badge}</span>
      )}
    </button>
  );
}

// ---------------- Field ----------------
function Field({ label, required, helper, error, success, children }) {
  return (
    <div className="field">
      {label && (
        <label className="field-label">
          {label}{required && <span className="req">*</span>}
        </label>
      )}
      {children}
      {error && (
        <div className="field-error">
          <Icon name="warning" size={12} />
          <span>{error}</span>
        </div>
      )}
      {success && !error && (
        <div className="field-success">
          <Icon name="check" size={12} />
          <span>{success}</span>
        </div>
      )}
      {helper && !error && !success && (
        <div className="field-helper">{helper}</div>
      )}
    </div>
  );
}

function Input({ value, defaultValue, onChange, placeholder, type = 'text', size = 'md', leadingIcon, trailingIcon, prefix, suffix, kbd, disabled, error, success, autoFocus, name, style }) {
  return (
    <div
      className={cn('input', `input-${size}`, success && 'success')}
      aria-invalid={error || undefined}
      aria-disabled={disabled || undefined}
      style={style}
    >
      {leadingIcon && <span className="icon-leading"><Icon name={leadingIcon} size={16} /></span>}
      {prefix && <span className="affix">{prefix}</span>}
      <input type={type} value={value} defaultValue={defaultValue} onChange={onChange} placeholder={placeholder} disabled={disabled} name={name} autoFocus={autoFocus} />
      {suffix && <span className="affix">{suffix}</span>}
      {trailingIcon && <span className="icon-trailing"><Icon name={trailingIcon} size={16} /></span>}
      {kbd && <span className="kbd">{kbd}</span>}
    </div>
  );
}

function Textarea({ value, defaultValue, onChange, placeholder, rows = 3, disabled, error, autoFocus }) {
  return (
    <div className={cn('input', 'input-textarea')} aria-invalid={error || undefined} aria-disabled={disabled || undefined}>
      <textarea value={value} defaultValue={defaultValue} onChange={onChange} placeholder={placeholder} rows={rows} disabled={disabled} autoFocus={autoFocus} />
    </div>
  );
}

// ---------------- Selection ----------------
function Checkbox({ checked, indeterminate, defaultChecked, onChange, label, disabled, hint }) {
  return (
    <label className="checkbox-wrapper" aria-disabled={disabled || undefined}>
      <input type="checkbox" checked={checked} defaultChecked={defaultChecked} onChange={onChange} disabled={disabled} />
      <span className="checkbox" data-checked={checked || undefined} data-indeterminate={indeterminate || undefined}>
        {!indeterminate && <Icon name="check" size={12} strokeWidth={3} color="#fff" />}
      </span>
      {label && (
        <span>
          <div style={{ color: 'var(--fg-strong)', fontWeight: 500 }}>{label}</div>
          {hint && <div style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-xs)', marginTop: 2 }}>{hint}</div>}
        </span>
      )}
    </label>
  );
}

function Radio({ checked, defaultChecked, onChange, name, value, label, disabled, hint }) {
  return (
    <label className="radio-wrapper" aria-disabled={disabled || undefined}>
      <input type="radio" checked={checked} defaultChecked={defaultChecked} onChange={onChange} name={name} value={value} disabled={disabled} />
      <span className="radio" data-checked={checked || undefined} />
      {label && (
        <span>
          <div style={{ color: 'var(--fg-strong)', fontWeight: 500 }}>{label}</div>
          {hint && <div style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-xs)', marginTop: 2 }}>{hint}</div>}
        </span>
      )}
    </label>
  );
}

function Switch({ checked, defaultChecked, onChange, label, disabled, hint }) {
  return (
    <label className="switch-wrapper" aria-disabled={disabled || undefined}>
      <input type="checkbox" checked={checked} defaultChecked={defaultChecked} onChange={onChange} disabled={disabled} />
      <span className="switch" data-checked={checked || undefined} />
      {label && (
        <span>
          <div style={{ color: 'var(--fg-strong)', fontWeight: 500 }}>{label}</div>
          {hint && <div style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-xs)', marginTop: 2 }}>{hint}</div>}
        </span>
      )}
    </label>
  );
}

function Segmented({ options, value, onChange }) {
  return (
    <div className="segmented" role="tablist">
      {options.map(o => (
        <button key={o.value} role="tab" data-active={value === o.value || undefined} onClick={() => onChange && onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

// ---------------- Display ----------------
function Badge({ children, variant = 'neutral', dot, style }) {
  return (
    <span className={cn('badge', `badge-${variant}`)} style={style}>
      {dot && <span className="badge-dot" style={{ background: 'currentColor' }} />}
      {children}
    </span>
  );
}

function Tag({ ministry, children }) {
  return <span className={cn('badge', `tag-${ministry}`)}>{children || ministry}</span>;
}

function Chip({ children, active, removable, onRemove, onClick, leading }) {
  return (
    <span className={cn('chip', onClick && 'chip-interactive')} data-active={active || undefined} data-removable={removable || undefined} onClick={onClick}>
      {leading && <Icon name={leading} size={12} />}
      {children}
      {removable && <span className="chip-remove" onClick={(e) => { e.stopPropagation(); onRemove && onRemove(); }}><Icon name="close" size={11} /></span>}
    </span>
  );
}

// Deterministic gradient color for avatar without photo
function avatarColor(seed = '') {
  const palette = ['#4F46E5','#10B981','#F59E0B','#7C3AED','#0891B2','#DB2777','#D97706','#6366F1'];
  let h = 0; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return palette[h % palette.length];
}

function Avatar({ name = '', src, size = 'md', status, color, style }) {
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map(n => n[0]).join('').toUpperCase();
  const bg = color || avatarColor(name);
  return (
    <span className={cn('avatar', `avatar-${size}`)} style={{ background: src ? 'transparent' : bg, ...style }}>
      {src ? <img src={src} alt={name} /> : initials || '?'}
      {status && <span className={cn('avatar-status', `avatar-status-${status}`)} />}
    </span>
  );
}

function AvatarStack({ people, size = 'md', max = 4 }) {
  const list = people.slice(0, max);
  const extra = Math.max(0, people.length - max);
  return (
    <span className="avatar-stack">
      {list.map((p, i) => <Avatar key={i} name={p.name} src={p.src} color={p.color} size={size} />)}
      {extra > 0 && (
        <span className={cn('avatar', `avatar-${size}`)} style={{ background: 'var(--bg-sunken)', color: 'var(--fg-muted)' }}>+{extra}</span>
      )}
    </span>
  );
}

function Card({ children, interactive, elevated, flat, emphasis, style, onClick }) {
  return (
    <div
      className={cn('card', interactive && 'card-interactive', elevated && 'card-elevated', flat && 'card-flat', emphasis && 'card-emphasis')}
      onClick={onClick}
      style={style}
    >
      {children}
    </div>
  );
}

function Alert({ variant = 'info', title, children, action }) {
  const icons = { info: 'info', success: 'success', warning: 'warning', danger: 'danger' };
  return (
    <div className={cn('alert', `alert-${variant}`)}>
      <span className="alert-icon"><Icon name={icons[variant]} size={18} /></span>
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && <div className="alert-title">{title}</div>}
        <div>{children}</div>
      </div>
      {action}
    </div>
  );
}

function Skeleton({ w, h, circle, style }) {
  return <span className={cn('skeleton', circle && 'skeleton-circle')} style={{ width: w, height: h, ...style }} />;
}

function Spinner({ size = 'md' }) {
  return <span className={cn('spinner', `spinner-${size}`)} />;
}

function Progress({ value, variant = 'primary', max = 100 }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={cn('progress', variant !== 'primary' && `progress-${variant}`)}>
      <div className="progress-bar" style={{ width: `${pct}%` }} />
    </div>
  );
}

function EmptyState({ icon = 'search', title, body, actions }) {
  return (
    <div className="empty-state">
      <span className="empty-state-icon"><Icon name={icon} size={24} strokeWidth={1.5} /></span>
      <div className="empty-state-title">{title}</div>
      {body && <div className="empty-state-body">{body}</div>}
      {actions && <div className="empty-state-actions">{actions}</div>}
    </div>
  );
}

function Divider({ vertical, label }) {
  if (label) return <div className="divider-label">{label}</div>;
  return <div className={cn('divider', vertical && 'divider-vertical')} />;
}

function Kbd({ children }) { return <span className="kbd">{children}</span>; }

// ---------------- Doc helpers ----------------
// Anatomy / variant tables used across all doc pages.
function DocSection({ title, lead, children }) {
  return (
    <section style={{ paddingBlock: 'var(--space-10)', borderBottom: '1px solid var(--border-subtle)' }}>
      <h2 style={{ fontSize: 'var(--fs-2xl)', fontWeight: 700, letterSpacing: '-0.018em' }}>{title}</h2>
      {lead && <p style={{ marginTop: 6, color: 'var(--fg-muted)', maxWidth: 640, lineHeight: 1.55 }}>{lead}</p>}
      <div style={{ marginTop: 'var(--space-6)' }}>{children}</div>
    </section>
  );
}

function DocBlock({ title, subtitle, children, code, fullBleed }) {
  return (
    <div style={{
      background: 'var(--bg-surface)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-xl)',
      overflow: 'hidden',
      marginBottom: 'var(--space-4)',
    }}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-canvas)' }}>
        <div style={{ fontSize: 'var(--fs-xs)', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--fg-muted)' }}>{title}</div>
        {subtitle && <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)', marginTop: 4, fontFamily: 'var(--font-mono)' }}>{subtitle}</div>}
      </div>
      <div style={{ padding: fullBleed ? 0 : 'var(--space-6)' }}>{children}</div>
      {code && (
        <div style={{ borderTop: '1px solid var(--border-subtle)', padding: '10px 20px', background: 'var(--bg-canvas)', fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-2xs)', color: 'var(--fg-muted)', lineHeight: 1.7 }}>
          <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{code}</pre>
        </div>
      )}
    </div>
  );
}

function DocAnatomy({ items }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 'var(--space-3)' }}>
      {items.map((it, i) => (
        <React.Fragment key={i}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-xs)', color: 'var(--brand-primary)', fontWeight: 600 }}>{it.token}</div>
          <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--fg-default)' }}>{it.desc}</div>
        </React.Fragment>
      ))}
    </div>
  );
}

function DocDo({ children }) {
  return <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderRadius: 'var(--radius-md)', background: 'var(--brand-mint-soft)', color: 'var(--brand-mint-hover)', fontSize: 'var(--fs-sm)' }}><Icon name="check" size={14} strokeWidth={2.5} />{children}</div>;
}
function DocDont({ children }) {
  return <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderRadius: 'var(--radius-md)', background: 'var(--danger-soft)', color: '#7A1818', fontSize: 'var(--fs-sm)' }}><Icon name="close" size={14} strokeWidth={2.5} />{children}</div>;
}

Object.assign(window, {
  cn, Icon,
  Button, IconButton,
  Field, Input, Textarea,
  Checkbox, Radio, Switch, Segmented,
  Badge, Tag, Chip,
  Avatar, AvatarStack,
  Card, Alert, Skeleton, Spinner, Progress, EmptyState, Divider, Kbd,
  avatarColor,
  DocSection, DocBlock, DocAnatomy, DocDo, DocDont,
});
