/* global React, BrandSheet */

// =============================================================================
// Direction 4 · COMMUNITY + TECHNOLOGY
// Reference: Discord, Notion communities, Spotify, modern fintech
// Personality: vibrant, energetic, connected, gradient-rich, multicultural
// =============================================================================

const D4 = {
  palette: {
    canvas:  '#F6F7FB',
    surface: '#FFFFFF',
    sunken:  '#EEF1F8',
    border:  '#E2E6F0',
    text:    '#0F1535',
    muted:   '#6E748E',
    primary: '#2563EB',   // electric blue
    onPrimary: '#FFFFFF',
    accent:  '#FB7185',   // coral
    accentBg:'#FEE9EC',
    secondary:'#06B6D4',  // teal
    success: '#10B981',
    danger:  '#EF4444',
    warning: '#F59E0B',
    gradient: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 50%, #FB7185 100%)',
    swatches: [
      { name: 'ELECTRIC', hex: '#2563EB', onBg: '#FFFFFF' },
      { name: 'AZURE',    hex: '#06B6D4', onBg: '#FFFFFF' },
      { name: 'CORAL',    hex: '#FB7185', onBg: '#FFFFFF' },
      { name: 'PEACH',    hex: '#FFD6CC', onBg: '#0F1535' },
      { name: 'NAVY',     hex: '#0F1535', onBg: '#F6F7FB' },
      { name: 'IRIS',     hex: '#8B5CF6', onBg: '#FFFFFF' },
      { name: 'MINT',     hex: '#10B981', onBg: '#FFFFFF' },
      { name: 'MIST',     hex: '#E2E6F0', onBg: '#0F1535' },
      { name: 'SUN',      hex: '#F59E0B', onBg: '#0F1535' },
      { name: 'OBSIDIAN', hex: '#0A0E22', onBg: '#F6F7FB' },
    ],
  },
  type: {
    display:        '"Outfit", system-ui, sans-serif',
    body:           '"Sora", system-ui, sans-serif',
    mono:           '"JetBrains Mono", monospace',
    displayName:    'Outfit',
    bodyName:       'Sora · 500',
    monoName:       'JetBrains Mono',
    displayWeight:  700,
    displayTracking:'-0.025em',
    sample:        'Sua igreja, conectada.',
  },
  motion: {
    desc: 'Animações vibrantes com spring leve. Hover faz cards subirem 2px com sombra colorida. Gradientes que se movem sutilmente em hero sections. Toasts saltam.',
    ease: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    dur:  '180 / 280 / 420 ms',
  },
};

// ------------- Logo -------------
const D4Symbol = (color = null) => {
  const useGradient = color === null || color === '#GRAD';
  return (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none">
      <defs>
        <linearGradient id="d4grad" x1="0" y1="0" x2="48" y2="48">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="50%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#FB7185" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="12" fill={useGradient ? 'url(#d4grad)' : color} />
      {/* Three connected nodes — community/network */}
      <circle cx="17" cy="17" r="4" fill="#fff" />
      <circle cx="31" cy="17" r="4" fill="#fff" />
      <circle cx="24" cy="32" r="4" fill="#fff" />
      <path d="M17 17 L31 17 M17 17 L24 32 M31 17 L24 32" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};
const D4Favicon = (
  <svg width="11" height="11" viewBox="0 0 48 48">
    <circle cx="17" cy="17" r="6" fill="#fff" />
    <circle cx="31" cy="17" r="6" fill="#fff" />
    <circle cx="24" cy="32" r="6" fill="#fff" />
  </svg>
);

const D4Wordmark = (color = '#0F1535') => (
  <span style={{ fontFamily: D4.type.display, fontWeight: 700, fontSize: 26, color, letterSpacing: '-0.025em' }}>DiChurch</span>
);
const D4LogoLockup = (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>{D4Symbol()}{D4Wordmark('#0F1535')}</div>
);

// ------------- Components -------------
function D4Btn({ children, variant = 'primary' }) {
  const styles = {
    primary:   { bg: '#2563EB', fg: '#fff', shadow: '0 4px 12px -2px rgba(37,99,235,0.4)' },
    secondary: { bg: '#fff', fg: '#0F1535', shadow: '0 1px 3px rgba(15,21,53,0.06)', border: '1px solid #E2E6F0' },
    coral:     { bg: '#FB7185', fg: '#fff', shadow: '0 4px 12px -2px rgba(251,113,133,0.4)' },
    gradient:  { bg: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)', fg: '#fff', shadow: '0 4px 16px -2px rgba(37,99,235,0.35)' },
  }[variant];
  return (
    <button style={{
      height: 36, padding: '0 16px', borderRadius: 12,
      background: styles.bg, color: styles.fg, border: styles.border || 'none',
      fontFamily: D4.type.body, fontWeight: 600, fontSize: 13,
      display: 'inline-flex', alignItems: 'center', gap: 6,
      boxShadow: styles.shadow,
    }}>{children}</button>
  );
}
const D4Components = {
  buttons: (
    <>
      <D4Btn>Adicionar</D4Btn>
      <D4Btn variant="secondary">Cancelar</D4Btn>
      <D4Btn variant="coral">★ Destaque</D4Btn>
      <D4Btn variant="gradient">✨ Upgrade</D4Btn>
    </>
  ),
  input: (
    <div style={{ height: 40, padding: '0 14px', borderRadius: 14, background: '#fff', border: '1.5px solid #E2E6F0', display: 'flex', alignItems: 'center', gap: 8, fontFamily: D4.type.body, fontSize: 13, boxShadow: '0 1px 3px rgba(15,21,53,0.04)' }}>
      <span style={{ width: 8, height: 8, borderRadius: 999, background: 'linear-gradient(135deg, #2563EB, #06B6D4)' }} />
      <span style={{ color: '#6E748E' }}>Conectar com sua comunidade…</span>
    </div>
  ),
  badges: (
    <>
      {[
        { l: '● ao vivo', bg: '#FEE9EC', fg: '#9D1758' },
        { l: 'Premium',   bg: 'linear-gradient(135deg,#2563EB,#06B6D4)', fg: '#fff' },
        { l: 'Conectado', bg: '#D6F4FB', fg: '#066680' },
        { l: '+12 novos', bg: '#FEE9EC', fg: '#9D1758' },
      ].map(b => (
        <span key={b.l} style={{ padding: '4px 10px', borderRadius: 999, background: b.bg, color: b.fg, fontSize: 11.5, fontWeight: 600 }}>{b.l}</span>
      ))}
    </>
  ),
  card: (
    <div style={{ padding: 14, borderRadius: 16, background: '#fff', border: '1.5px solid #E2E6F0', boxShadow: '0 4px 12px -4px rgba(37,99,235,0.1)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <span style={{ width: 28, height: 28, borderRadius: 8, background: 'linear-gradient(135deg, #2563EB, #06B6D4)' }} />
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 600 }}># louvor</div>
          <div style={{ fontSize: 10.5, color: '#6E748E' }}>8 online · 3 digitando</div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {['#7C3AED', '#10B981', '#F59E0B'].map((c, i) => (
          <span key={i} style={{ width: 22, height: 22, borderRadius: 999, background: c, marginLeft: i ? -8 : 0, boxShadow: '0 0 0 2px #fff' }} />
        ))}
        <span style={{ fontSize: 11, color: '#6E748E', marginLeft: 4 }}>+5 ativos agora</span>
      </div>
    </div>
  ),
};

// ------------- Brand sheet -------------
function D4BrandSheet() {
  return (
    <BrandSheet
      name="04 · Comunidade + tecnologia"
      tagline="Marca vibrante, gradiente como hero. Pensada para igrejas grandes que precisam de presença digital forte — múltiplas filiais, eventos online, vida em rede."
      palette={D4.palette}
      type={D4.type}
      logo={{ full: D4LogoLockup, symbol: D4Symbol, favicon: D4Favicon, favicon32: D4Favicon }}
      components={D4Components}
      motion={D4.motion}
      dna={['Gradiente azul→teal→coral como assinatura', 'Mark de rede com 3 nós conectados', 'Sombras coloridas em botões', 'Avatars com presença "ao vivo"', 'Energia jovem mas com base sólida']}
    />
  );
}

// ------------- Login -------------
function D4Login() {
  return (
    <div style={{ width: 1120, height: 720, display: 'grid', gridTemplateColumns: '1fr 460px', background: D4.palette.surface, fontFamily: D4.type.body, color: D4.palette.text, overflow: 'hidden', borderRadius: 20, border: `1.5px solid ${D4.palette.border}`, boxShadow: '0 20px 60px -20px rgba(37,99,235,0.18)' }}>
      {/* Left — gradient hero */}
      <div style={{
        background: 'linear-gradient(135deg, #2563EB 0%, #4F46E5 50%, #FB7185 100%)',
        padding: 56, position: 'relative', overflow: 'hidden', color: '#fff',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      }}>
        {/* Mesh blobs */}
        <span style={{ position: 'absolute', top: -100, right: -80, width: 320, height: 320, borderRadius: 999, background: 'radial-gradient(circle, rgba(255,214,204,0.4) 0%, transparent 65%)' }} />
        <span style={{ position: 'absolute', bottom: -120, left: -80, width: 360, height: 360, borderRadius: 999, background: 'radial-gradient(circle, rgba(6,182,212,0.4) 0%, transparent 65%)' }} />

        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 12 }}>{D4Symbol('#fff')}<span style={{ fontFamily: D4.type.display, fontWeight: 700, fontSize: 26, color: '#fff' }}>DiChurch</span></div>

        <div style={{ position: 'relative', maxWidth: 420 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 999, background: 'rgba(255,255,255,0.18)', fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 14 }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: '#fff' }} />Conectado a 248 igrejas
          </div>
          <h1 style={{ fontFamily: D4.type.display, fontSize: 44, fontWeight: 700, letterSpacing: '-0.025em', color: '#fff', lineHeight: 1.05, margin: 0 }}>Sua comunidade <em style={{ fontStyle: 'italic', fontWeight: 400 }}>nunca</em> esteve tão perto.</h1>
          <p style={{ fontSize: 15, opacity: 0.85, marginTop: 14, lineHeight: 1.6, color: '#F6F7FB' }}>Conecte filiais, transmita ao vivo, organize voluntários e gere comunidade — tudo num só app.</p>
        </div>

        {/* Live activity card */}
        <div style={{ position: 'relative', padding: 16, borderRadius: 18, background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <span style={{ width: 8, height: 8, borderRadius: 999, background: '#FB7185' }} />
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Acontecendo agora</span>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {[{c:'#FB7185',i:'LA'},{c:'#10B981',i:'MS'},{c:'#F59E0B',i:'PR'}].map(a => (
              <span key={a.i} style={{ width: 32, height: 32, borderRadius: 999, background: a.c, color: '#fff', fontWeight: 700, fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff' }}>{a.i}</span>
            ))}
            <div style={{ flex: 1, marginLeft: 4 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Ensaio do louvor</div>
              <div style={{ fontSize: 11, opacity: 0.85 }}>5 pessoas conectadas · ao vivo</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right — form */}
      <div style={{ padding: '64px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
          {D4Symbol()}<span style={{ fontFamily: D4.type.display, fontSize: 22, fontWeight: 700, letterSpacing: '-0.025em' }}>DiChurch</span>
        </div>
        <h2 style={{ fontFamily: D4.type.display, fontSize: 28, fontWeight: 700, letterSpacing: '-0.025em', margin: 0 }}>Entrar.</h2>
        <p style={{ fontSize: 13.5, color: D4.palette.muted, marginTop: 4 }}>Boas-vindas. Comece pelo e-mail.</p>

        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <D4Field label="E-mail" value="renata@vidanova.org" />
          <D4Field label="Senha" value="••••••••" />
          <a style={{ fontSize: 12.5, color: D4.palette.primary, fontWeight: 600, alignSelf: 'flex-end' }}>Esqueci a senha</a>
          <D4Btn variant="gradient">Entrar →</D4Btn>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: D4.palette.muted, fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', margin: '6px 0' }}>
            <span style={{ flex: 1, height: 1, background: D4.palette.border }} />ou<span style={{ flex: 1, height: 1, background: D4.palette.border }} />
          </div>
          <D4Btn variant="secondary">Continuar com Google</D4Btn>
        </div>
      </div>
    </div>
  );
}
function D4Field({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: 11.5, fontWeight: 600, color: D4.palette.muted, marginBottom: 5 }}>{label}</div>
      <div style={{ height: 44, padding: '0 14px', border: '1.5px solid #E2E6F0', borderRadius: 12, background: '#fff', display: 'flex', alignItems: 'center', fontSize: 14, color: D4.palette.text }}>{value}</div>
    </div>
  );
}

// ------------- Dashboard -------------
function D4Dashboard() {
  return (
    <div style={{ width: 1280, height: 820, display: 'flex', background: D4.palette.canvas, color: D4.palette.text, fontFamily: D4.type.body, overflow: 'hidden', borderRadius: 20, border: `1.5px solid ${D4.palette.border}` }}>
      <aside style={{ width: 240, background: D4.palette.surface, borderRight: `1.5px solid ${D4.palette.border}`, padding: 16, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>{D4Symbol()}<span style={{ fontFamily: D4.type.display, fontWeight: 700, fontSize: 18, letterSpacing: '-0.025em' }}>DiChurch</span></div>
        {[
          { l: 'Início', icon: '🏠', active: true },
          { l: 'Comunidade', icon: '👥' },
          { l: 'Ao vivo', icon: '🔴', live: true },
          { l: 'Escalas', icon: '📅', count: 3 },
          { l: 'Eventos', icon: '✨' },
          { l: 'Mural', icon: '💬', count: 12 },
        ].map(it => (
          <div key={it.l} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '9px 12px', borderRadius: 12, background: it.active ? 'linear-gradient(135deg, rgba(37,99,235,0.1), rgba(6,182,212,0.1))' : 'transparent', color: it.active ? D4.palette.primary : D4.palette.text, fontSize: 13.5, fontWeight: it.active ? 700 : 500, marginBottom: 3, border: it.active ? '1px solid rgba(37,99,235,0.2)' : '1px solid transparent' }}>
            <span style={{ fontSize: 14 }}>{it.icon}</span>
            <span style={{ flex: 1 }}>{it.l}</span>
            {it.count && <span style={{ background: 'linear-gradient(135deg, #2563EB, #06B6D4)', color: '#fff', fontSize: 10.5, fontWeight: 700, padding: '1px 7px', borderRadius: 999 }}>{it.count}</span>}
            {it.live && <span style={{ width: 6, height: 6, borderRadius: 999, background: '#FB7185' }} />}
          </div>
        ))}
        <div style={{ flex: 1 }} />
        {/* Live status card */}
        <div style={{ padding: 12, borderRadius: 14, background: 'linear-gradient(135deg, #2563EB, #4F46E5)', color: '#fff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10.5, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: '#FB7185' }} />Ao vivo agora
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>Ensaio do louvor</div>
          <div style={{ fontSize: 11, opacity: 0.85, marginTop: 1 }}>5 conectados · sala de música</div>
        </div>
      </aside>

      <main style={{ flex: 1, padding: 28, overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{
          padding: 24, borderRadius: 20, color: '#fff',
          background: 'linear-gradient(135deg, #2563EB 0%, #4F46E5 50%, #FB7185 100%)',
          position: 'relative', overflow: 'hidden',
        }}>
          <span style={{ position: 'absolute', top: -50, right: -50, width: 180, height: 180, borderRadius: 999, background: 'radial-gradient(circle, rgba(255,255,255,0.18) 0%, transparent 60%)' }} />
          <div style={{ position: 'relative' }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.9 }}>Quinta · 14 de mai.</div>
            <h1 style={{ fontFamily: D4.type.display, fontSize: 30, fontWeight: 700, letterSpacing: '-0.025em', margin: '4px 0' }}>Olá, Renata. Sua comunidade está pulsando.</h1>
            <p style={{ fontSize: 14, opacity: 0.92, margin: 0 }}>248 pessoas conectadas em tempo real · 3 ministérios em ensaio · 12 novidades no mural.</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {[
            { lbl: 'Comunidade',  v: '248', sub: 'online agora', from: '#2563EB', to: '#06B6D4' },
            { lbl: 'Engajamento', v: '87%', sub: '+4 pts',       from: '#10B981', to: '#06B6D4' },
            { lbl: 'Encontros',   v: '6',   sub: 'esta semana',  from: '#FB7185', to: '#F59E0B' },
            { lbl: 'Filiais',     v: '3',   sub: 'sincronizadas',from: '#8B5CF6', to: '#FB7185' },
          ].map(k => (
            <div key={k.lbl} style={{ position: 'relative', padding: 16, borderRadius: 16, background: D4.palette.surface, border: `1.5px solid ${D4.palette.border}`, overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 12, right: 12, height: 3, borderRadius: '0 0 3px 3px', background: `linear-gradient(135deg, ${k.from}, ${k.to})` }} />
              <div style={{ fontSize: 11, color: D4.palette.muted, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{k.lbl}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 5, marginTop: 4 }}>
                <span style={{ fontFamily: D4.type.display, fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em' }}>{k.v}</span>
                <span style={{ fontSize: 11, color: D4.palette.muted }}>{k.sub}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14, flex: 1, minHeight: 0 }}>
          <div style={{ background: D4.palette.surface, border: `1.5px solid ${D4.palette.border}`, borderRadius: 18, padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 14 }}>
              <h3 style={{ fontFamily: D4.type.display, fontSize: 18, fontWeight: 700, margin: 0, letterSpacing: '-0.02em' }}>Acontecendo agora</h3>
              <span style={{ fontSize: 11.5, color: D4.palette.muted }}>·  atualizando</span>
            </div>
            {[
              { t: 'Ensaio do louvor', sub: '5 conectados', avs: ['#7C3AED','#10B981','#F59E0B'], live: true },
              { t: 'Reunião de líderes', sub: 'em 30 min', avs: ['#0891B2','#16A364'], live: false },
              { t: 'Encontro de jovens', sub: 'sexta · 20h', avs: ['#16A364','#FB7185','#8B5CF6'], live: false },
            ].map((r, i, arr) => (
              <div key={i} style={{ padding: '12px 0', display: 'flex', alignItems: 'center', gap: 12, borderBottom: i < arr.length - 1 ? `1px solid ${D4.palette.border}` : 'none' }}>
                <span style={{ width: 40, height: 40, borderRadius: 12, background: r.live ? 'linear-gradient(135deg, #FB7185, #F59E0B)' : 'linear-gradient(135deg, #2563EB, #06B6D4)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                  {r.live ? '🔴' : '✨'}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{r.t}</span>
                    {r.live && <span style={{ padding: '1px 6px', borderRadius: 4, background: '#FEE9EC', color: '#9D1758', fontSize: 9.5, fontWeight: 700, letterSpacing: '0.04em' }}>AO VIVO</span>}
                  </div>
                  <div style={{ fontSize: 11.5, color: D4.palette.muted, marginTop: 2 }}>{r.sub}</div>
                </div>
                <div style={{ display: 'flex' }}>
                  {r.avs.map((c, j) => (
                    <span key={j} style={{ width: 22, height: 22, borderRadius: 999, background: c, marginLeft: j ? -7 : 0, boxShadow: '0 0 0 2px #fff' }} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: D4.palette.surface, border: `1.5px solid ${D4.palette.border}`, borderRadius: 18, padding: 20 }}>
            <h3 style={{ fontFamily: D4.type.display, fontSize: 18, fontWeight: 700, margin: 0, letterSpacing: '-0.02em' }}>Suas filiais</h3>
            <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { n: 'Vida Nova · SP',    m: 142, live: 248, c: '#2563EB' },
                { n: 'Vida Nova · Campinas', m: 64, live: 42, c: '#06B6D4' },
                { n: 'Vida Nova · São Bernardo', m: 38, live: 18, c: '#FB7185' },
              ].map(f => (
                <div key={f.n} style={{ padding: 12, borderRadius: 14, background: D4.palette.canvas, display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 36, height: 36, borderRadius: 10, background: f.c, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13 }}>{f.n.split(' ').slice(-1)[0].slice(0, 1)}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 600 }}>{f.n}</div>
                    <div style={{ fontSize: 11, color: D4.palette.muted }}>{f.m} membros</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: f.c }}>{f.live}</div>
                    <div style={{ fontSize: 9.5, color: D4.palette.muted, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>online</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// ------------- Mobile -------------
function D4Mobile() {
  return (
    <div style={{ width: 360, height: 720, background: D4.palette.canvas, color: D4.palette.text, fontFamily: D4.type.body, overflow: 'hidden', borderRadius: 36, border: '8px solid #0F1535', padding: '24px 16px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: D4.palette.muted }}>Quinta · 14 mai.</div>
          <div style={{ fontFamily: D4.type.display, fontSize: 22, fontWeight: 700, letterSpacing: '-0.025em' }}>Olá, Renata ✨</div>
        </div>
        <span style={{ width: 36, height: 36, borderRadius: 999, background: 'linear-gradient(135deg, #2563EB, #FB7185)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>RF</span>
      </div>

      <div style={{
        padding: 18, borderRadius: 22, color: '#fff',
        background: 'linear-gradient(135deg, #2563EB 0%, #4F46E5 50%, #FB7185 100%)',
        position: 'relative', overflow: 'hidden',
      }}>
        <span style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, borderRadius: 999, background: 'radial-gradient(circle, rgba(255,255,255,0.25) 0%, transparent 60%)' }} />
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '3px 8px', borderRadius: 999, background: 'rgba(255,255,255,0.18)', fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>
            <span style={{ width: 5, height: 5, borderRadius: 999, background: '#FB7185' }} />Acontecendo agora
          </div>
          <div style={{ fontFamily: D4.type.display, fontSize: 20, fontWeight: 700, letterSpacing: '-0.025em' }}>Ensaio do louvor</div>
          <div style={{ fontSize: 12, opacity: 0.85, marginTop: 2 }}>5 pessoas conectadas · sala de música</div>
          <div style={{ display: 'flex', gap: 6, marginTop: 14 }}>
            <button style={{ flex: 1, height: 38, borderRadius: 12, background: '#fff', color: D4.palette.primary, border: 'none', fontFamily: D4.type.body, fontWeight: 600, fontSize: 13 }}>Entrar ao vivo</button>
            <button style={{ width: 38, height: 38, borderRadius: 12, background: 'rgba(255,255,255,0.2)', color: '#fff', border: 'none', fontSize: 16 }}>✦</button>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {[
          { lbl: 'Online agora', v: '248', from: '#2563EB', to: '#06B6D4' },
          { lbl: 'Notificações', v: '12',  from: '#FB7185', to: '#F59E0B' },
        ].map(k => (
          <div key={k.lbl} style={{ padding: 14, borderRadius: 16, background: D4.palette.surface, border: `1.5px solid ${D4.palette.border}`, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 14, right: 14, height: 3, borderRadius: '0 0 3px 3px', background: `linear-gradient(135deg, ${k.from}, ${k.to})` }} />
            <div style={{ fontSize: 11, color: D4.palette.muted, fontWeight: 600 }}>{k.lbl}</div>
            <div style={{ fontFamily: D4.type.display, fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', marginTop: 2 }}>{k.v}</div>
          </div>
        ))}
      </div>

      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: D4.palette.muted, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>Sua família</div>
        <div style={{ padding: 14, borderRadius: 16, background: '#fff', border: `1.5px solid ${D4.palette.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex' }}>
              {['#7C3AED','#10B981','#F59E0B','#FB7185'].map((c, i) => (
                <span key={i} style={{ width: 32, height: 32, borderRadius: 999, background: c, marginLeft: i ? -10 : 0, boxShadow: '0 0 0 2px #fff', position: 'relative' }}>
                  {i === 0 && <span style={{ position: 'absolute', right: -1, bottom: -1, width: 9, height: 9, borderRadius: 999, background: '#10B981', boxShadow: '0 0 0 2px #fff' }} />}
                </span>
              ))}
            </div>
            <div style={{ flex: 1, marginLeft: 6 }}>
              <div style={{ fontSize: 12.5, fontWeight: 600 }}>248 online</div>
              <div style={{ fontSize: 11, color: D4.palette.muted }}>3 filiais sincronizadas</div>
            </div>
            <span style={{ fontSize: 14 }}>›</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-around', borderTop: `1.5px solid ${D4.palette.border}`, paddingTop: 12 }}>
        {[
          { l: 'Início', e: '🏠', active: true },
          { l: 'Ao vivo', e: '🔴' },
          { l: 'Mural',  e: '💬' },
          { l: 'Eu',     e: '✨' },
        ].map(it => (
          <div key={it.l} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
            <span style={{ fontSize: 18 }}>{it.e}</span>
            <span style={{ fontSize: 10, fontWeight: 600, color: it.active ? D4.palette.primary : D4.palette.muted }}>{it.l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { D4, D4BrandSheet, D4Login, D4Dashboard, D4Mobile });
