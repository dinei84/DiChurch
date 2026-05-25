/* global React, BrandSheet, SheetBlock */

// =============================================================================
// Direction 1 · MINIMAL PREMIUM
// Reference: Linear, Vercel, Stripe, Arc browser
// Personality: serious, executive, expensive, restrained, precise
// =============================================================================

const D1 = {
  palette: {
    canvas:  '#FAFAFB',
    surface: '#FFFFFF',
    sunken:  '#F4F4F6',
    border:  '#E8E8EC',
    text:    '#08090A',
    muted:   '#5C5F66',
    primary: '#08090A',
    accent:  '#B79965',   // bronze / champagne
    onPrimary: '#FFFFFF',
    accentBg: '#F5EFE2',
    success: '#0E8E55',
    danger:  '#C72E2E',
    warning: '#9A6700',
    swatches: [
      { name: 'INK',      hex: '#08090A', onBg: '#FAFAFB' },
      { name: 'GRAPHITE', hex: '#3A3D44', onBg: '#FAFAFB' },
      { name: 'STONE',    hex: '#7A7E87', onBg: '#FAFAFB' },
      { name: 'FOG',      hex: '#E8E8EC', onBg: '#08090A' },
      { name: 'PAPER',    hex: '#FAFAFB', onBg: '#08090A' },
      { name: 'BRONZE',   hex: '#B79965', onBg: '#08090A' },
      { name: 'SUCCESS',  hex: '#0E8E55', onBg: '#FAFAFB' },
      { name: 'DANGER',   hex: '#C72E2E', onBg: '#FAFAFB' },
      { name: 'ROYAL',    hex: '#1B2A4A', onBg: '#FAFAFB' },
      { name: 'STEEL',    hex: '#5C5F66', onBg: '#FAFAFB' },
    ],
  },
  type: {
    display:        '"Geist", "Inter Tight", system-ui, sans-serif',
    body:           '"Geist", system-ui, sans-serif',
    mono:           '"Geist Mono", "JetBrains Mono", monospace',
    displayName:    'Geist',
    bodyName:       'Geist · 500',
    monoName:       'Geist Mono',
    displayWeight:  700,
    displayTracking:'-0.028em',
  },
  motion: {
    desc: 'Snap. Sem inércia, sem bounce. Aparições com fade rápido + leve translate. O sistema responde antes do clique terminar.',
    ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
    dur:  '80 / 120 / 200 ms',
  },
  radius: { sm: 6, md: 8, lg: 10, xl: 12 },
  shadow: '0 1px 0 rgba(8,9,10,0.04), 0 1px 3px rgba(8,9,10,0.06)',
};

// ------------- Logo -------------
const D1Symbol = (color = '#08090A') => (
  <svg width="36" height="36" viewBox="0 0 48 48" fill="none">
    <rect x="4" y="4" width="40" height="40" rx="9" fill={color} />
    <path d="M16 14h10.5c5.8 0 10.5 4.5 10.5 10s-4.7 10-10.5 10H16V14z" fill="none" stroke={color === '#FFFFFF' ? '#08090A' : '#FFFFFF'} strokeWidth="3" strokeLinejoin="round" />
  </svg>
);
const D1Favicon = <span style={{ fontFamily: D1.type.body, fontWeight: 800, fontSize: 11, color: '#fff', letterSpacing: '-0.04em' }}>D</span>;
const D1Wordmark = (color = '#08090A') => (
  <span style={{ fontFamily: D1.type.body, fontWeight: 700, fontSize: 24, color, letterSpacing: '-0.028em' }}>DiChurch</span>
);
const D1LogoLockup = (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>{D1Symbol('#08090A')}{D1Wordmark('#08090A')}</div>
);

// ------------- Components -------------
function D1Btn({ children, variant = 'primary', size = 'md' }) {
  const h = size === 'sm' ? 26 : 32;
  const styles = {
    primary:   { bg: '#08090A', fg: '#fff', border: 'none' },
    secondary: { bg: '#fff', fg: '#08090A', border: '1px solid #E8E8EC' },
    ghost:     { bg: 'transparent', fg: '#08090A', border: 'none' },
    bronze:    { bg: '#B79965', fg: '#08090A', border: 'none' },
  }[variant];
  return (
    <button style={{
      height: h, padding: `0 ${size === 'sm' ? 10 : 12}px`, borderRadius: 8,
      background: styles.bg, color: styles.fg, border: styles.border,
      fontFamily: D1.type.body, fontWeight: 500, fontSize: size === 'sm' ? 12 : 13,
      letterSpacing: '-0.01em',
      display: 'inline-flex', alignItems: 'center', gap: 5,
      boxShadow: variant === 'primary' ? '0 1px 0 rgba(255,255,255,0.08) inset, 0 1px 2px rgba(8,9,10,0.4)' : 'none',
    }}>{children}</button>
  );
}
const D1Components = {
  buttons: (
    <>
      <D1Btn>Adicionar</D1Btn>
      <D1Btn variant="secondary">Cancelar</D1Btn>
      <D1Btn variant="bronze">Premium</D1Btn>
      <D1Btn variant="ghost" size="sm">Voltar</D1Btn>
    </>
  ),
  input: (
    <div style={{ height: 32, padding: '0 10px', borderRadius: 8, border: '1px solid #E8E8EC', display: 'flex', alignItems: 'center', gap: 6, background: '#fff', fontFamily: D1.type.body, fontSize: 12 }}>
      <span style={{ color: '#7A7E87', fontFamily: D1.type.mono, fontSize: 10 }}>⌘K</span>
      <span style={{ color: '#7A7E87' }}>Pesquisar…</span>
    </div>
  ),
  badges: (
    <>
      {[
        { l: 'Ativo',    bg: '#F4F4F6', fg: '#08090A' },
        { l: 'Em revisão', bg: '#F4F4F6', fg: '#5C5F66' },
        { l: 'Premium',  bg: '#F5EFE2', fg: '#7A5D24' },
        { l: 'Confirmado', bg: '#E4F4EB', fg: '#0E5234' },
      ].map(b => (
        <span key={b.l} style={{ padding: '2px 8px', borderRadius: 4, background: b.bg, color: b.fg, fontSize: 11, fontWeight: 500, fontFamily: D1.type.body, border: '1px solid rgba(8,9,10,0.06)' }}>{b.l}</span>
      ))}
    </>
  ),
  card: (
    <div style={{ padding: 12, borderRadius: 10, border: '1px solid #E8E8EC', background: '#fff' }}>
      <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#7A7E87' }}>Membros ativos</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
        <span style={{ fontFamily: D1.type.body, fontSize: 24, fontWeight: 700, color: '#08090A', letterSpacing: '-0.028em' }}>142</span>
        <span style={{ fontSize: 11, color: '#0E8E55', fontWeight: 500 }}>↑ 8</span>
      </div>
      <div style={{ marginTop: 8, height: 24, display: 'flex', alignItems: 'flex-end', gap: 2 }}>
        {[40, 55, 50, 70, 62, 78, 85, 92, 88, 100].map((h, i) => (
          <div key={i} style={{ flex: 1, height: `${h}%`, background: i === 9 ? '#08090A' : '#E8E8EC', borderRadius: 1 }} />
        ))}
      </div>
    </div>
  ),
};

// ------------- Brand sheet -------------
function D1BrandSheet() {
  return (
    <BrandSheet
      name="01 · Minimalista premium"
      tagline="Estética editorial, monocromática, executiva. Software que parece um produto da Linear/Vercel — feito para igrejas que querem transmitir maturidade e seriedade."
      palette={D1.palette}
      type={D1.type}
      logo={{ full: D1LogoLockup, symbol: D1Symbol, favicon: D1Favicon }}
      components={D1Components}
      motion={D1.motion}
      dna={['Tipografia editorial', 'Hairline borders', 'Bronze como único toque de cor', 'Atalhos de teclado visíveis', 'Densidade alta, mas calma']}
    />
  );
}

// ------------- Application: Login -------------
function D1Login() {
  return (
    <div style={{ width: 1120, height: 720, display: 'grid', gridTemplateColumns: '1fr 1fr', background: D1.palette.surface, fontFamily: D1.type.body, color: D1.palette.text, overflow: 'hidden', borderRadius: 14, border: `1px solid ${D1.palette.border}` }}>
      <div style={{ padding: '64px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>{D1Symbol('#08090A')}{D1Wordmark('#08090A')}</div>
        <div style={{ maxWidth: 380 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: D1.palette.muted, marginBottom: 14 }}>Acessar painel</div>
          <h1 style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.028em', color: D1.palette.text, lineHeight: 1.05, margin: 0 }}>Entre na sua igreja.</h1>
          <p style={{ fontSize: 14, color: D1.palette.muted, marginTop: 12, lineHeight: 1.5 }}>Acesso unificado para todos os ministérios. Use seu e-mail corporativo.</p>
          <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <D1Field label="E-mail" value="renata@vidanova.org" />
            <D1Field label="Senha" value="••••••••" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
              <label style={{ fontSize: 12, color: D1.palette.text }}><input type="checkbox" defaultChecked style={{ accentColor: D1.palette.primary, marginRight: 6 }} />Lembrar dispositivo</label>
              <a style={{ fontSize: 12, color: D1.palette.text, fontWeight: 500, textDecoration: 'underline' }}>Esqueci a senha</a>
            </div>
            <button style={{ height: 40, padding: '0 14px', borderRadius: 8, background: D1.palette.primary, color: '#fff', border: 'none', fontFamily: D1.type.body, fontWeight: 600, fontSize: 13.5, marginTop: 8, letterSpacing: '-0.01em', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              Entrar <span style={{ fontFamily: D1.type.mono, fontSize: 11, opacity: 0.7 }}>↵</span>
            </button>
          </div>
        </div>
        <div style={{ fontSize: 11, color: D1.palette.muted, fontFamily: D1.type.mono }}>v 2.4.1 · LGPD compliant</div>
      </div>

      {/* Right pane — dark canvas with quote */}
      <div style={{ background: D1.palette.text, color: '#fff', padding: '64px 64px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 70% 30%, rgba(183,153,101,0.18) 0%, transparent 60%)' }} />
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 600, color: D1.palette.accent, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: D1.palette.accent }} />A plataforma da sua igreja
        </div>
        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.025em', lineHeight: 1.2, color: '#fff' }}>
            "Reduzimos em 70% o tempo de organização das escalas. A DiChurch tornou a nossa equipe mais leve."
          </div>
          <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 999, background: '#B79965', color: '#08090A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13 }}>JO</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Joaquim Oliveira</div>
              <div style={{ fontSize: 11, color: '#9B9EA6' }}>Pastor · Comunidade Aliança · Campinas</div>
            </div>
          </div>
        </div>
        <div style={{ position: 'relative', display: 'flex', gap: 16, fontSize: 11, color: '#9B9EA6', fontFamily: D1.type.mono }}>
          <span>SOC 2</span><span>·</span><span>LGPD</span><span>·</span><span>Hospedado no Brasil</span>
        </div>
      </div>
    </div>
  );
}
function D1Field({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: 11, fontWeight: 600, color: D1.palette.muted, marginBottom: 4 }}>{label}</div>
      <div style={{ height: 38, padding: '0 12px', border: '1px solid #E8E8EC', borderRadius: 8, background: '#fff', display: 'flex', alignItems: 'center', fontSize: 13.5, color: D1.palette.text, fontFamily: D1.type.body }}>{value}</div>
    </div>
  );
}

// ------------- Application: Dashboard -------------
function D1Dashboard() {
  return (
    <div style={{ width: 1280, height: 820, display: 'flex', background: D1.palette.canvas, color: D1.palette.text, fontFamily: D1.type.body, overflow: 'hidden', borderRadius: 14, border: `1px solid ${D1.palette.border}` }}>
      {/* Sidebar */}
      <aside style={{ width: 220, background: D1.palette.surface, borderRight: `1px solid ${D1.palette.border}`, padding: 16, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 22 }}>{D1Symbol('#08090A')}<div style={{ fontWeight: 700, fontSize: 14, letterSpacing: '-0.028em' }}>DiChurch</div></div>
        <div style={{ height: 28, padding: '0 10px', borderRadius: 7, border: '1px solid #E8E8EC', display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: D1.palette.muted, marginBottom: 14 }}>
          <span style={{ flex: 1 }}>Pesquisar</span><span style={{ fontFamily: D1.type.mono, fontSize: 10 }}>⌘K</span>
        </div>
        {[
          { l: 'Overview', active: true },
          { l: 'Membros', count: 142 },
          { l: 'Escalas', count: 3, badge: true },
          { l: 'Eventos' },
          { l: 'Comunicação', count: 12 },
          { l: 'Financeiro' },
        ].map(it => (
          <div key={it.l} style={{ display: 'flex', alignItems: 'center', padding: '6px 10px', borderRadius: 6, fontSize: 12.5, color: it.active ? D1.palette.text : D1.palette.muted, fontWeight: it.active ? 600 : 500, background: it.active ? D1.palette.sunken : 'transparent' }}>
            <span style={{ flex: 1 }}>{it.l}</span>
            {it.count && <span style={{ fontFamily: D1.type.mono, fontSize: 10, color: it.badge ? D1.palette.accent : D1.palette.muted }}>{it.count}</span>}
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{ padding: '10px 0', borderTop: `1px solid ${D1.palette.border}`, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 24, height: 24, borderRadius: 999, background: D1.palette.text, color: '#fff', fontSize: 10, fontWeight: 600, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>RF</span>
          <div>
            <div style={{ fontSize: 11.5, fontWeight: 600 }}>Renata Ferreira</div>
            <div style={{ fontSize: 10, color: D1.palette.muted }}>Admin</div>
          </div>
        </div>
      </aside>

      <main style={{ flex: 1, padding: 28, overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: D1.palette.muted }}>Overview · Q2 · 2026</span>
          <div style={{ flex: 1 }} />
          <span style={{ fontFamily: D1.type.mono, fontSize: 11, color: D1.palette.muted }}>Atualizado às 09:42</span>
        </div>
        <h1 style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.03em', margin: 0 }}>Visão executiva</h1>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {[
            { l: 'Membros ativos', v: '142', d: '↑ 8 vs. abr', acc: false },
            { l: 'Engajamento',    v: '87%', d: '↑ 4 pts',     acc: false },
            { l: 'Receita mensal', v: 'R$ 12.480', d: '↑ 18%', acc: true },
            { l: 'Custos op.',     v: 'R$ 4.215',  d: '↓ 4%',  acc: false },
          ].map((k, i) => (
            <div key={i} style={{ background: D1.palette.surface, border: `1px solid ${D1.palette.border}`, borderTop: `2px solid ${k.acc ? D1.palette.accent : D1.palette.text}`, borderRadius: 8, padding: 14 }}>
              <div style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: D1.palette.muted, marginBottom: 6 }}>{k.l}</div>
              <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.028em', fontVariantNumeric: 'tabular-nums' }}>{k.v}</div>
              <div style={{ fontSize: 11, color: D1.palette.success, marginTop: 4, fontFamily: D1.type.mono }}>{k.d}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr', gap: 12, flex: 1, minHeight: 0 }}>
          <div style={{ background: D1.palette.surface, border: `1px solid ${D1.palette.border}`, borderRadius: 8, padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>Crescimento</div>
                <div style={{ fontSize: 11, color: D1.palette.muted, marginTop: 2 }}>Membros e ofertas · últimos 6 meses</div>
              </div>
              <div style={{ display: 'flex', gap: 12, fontSize: 10.5, color: D1.palette.muted, fontFamily: D1.type.mono }}>
                <span>━ MEMBROS</span><span style={{ color: D1.palette.accent }}>┄ OFERTAS</span>
              </div>
            </div>
            <svg viewBox="0 0 100 50" preserveAspectRatio="none" style={{ width: '100%', height: 180, marginTop: 16 }}>
              {[10, 20, 30, 40].map(y => <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#E8E8EC" strokeWidth="0.1" />)}
              <polyline points="0,40 20,35 40,28 60,22 80,15 100,8" stroke="#08090A" strokeWidth="0.5" fill="none" vectorEffect="non-scaling-stroke" />
              <polyline points="0,38 20,30 40,32 60,16 80,12 100,4" stroke="#B79965" strokeWidth="0.5" fill="none" strokeDasharray="2 1" vectorEffect="non-scaling-stroke" />
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: D1.palette.muted, fontFamily: D1.type.mono, marginTop: 6 }}>
              <span>Dez</span><span>Jan</span><span>Fev</span><span>Mar</span><span>Abr</span><span>Mai</span>
            </div>
          </div>
          <div style={{ background: D1.palette.surface, border: `1px solid ${D1.palette.border}`, borderRadius: 8, padding: 18 }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Prioridades</div>
            {[
              { s: 'alta',  t: '3 escalas sem confirmação · domingo' },
              { s: 'média', t: 'Conflito de agenda · Rafael · 19h' },
              { s: 'baixa', t: 'Plano renova em 12/06' },
            ].map((p, i) => (
              <div key={i} style={{ padding: '10px 0', display: 'flex', gap: 10, alignItems: 'flex-start', borderBottom: i < 2 ? `1px solid ${D1.palette.border}` : 'none' }}>
                <span style={{ marginTop: 5, width: 6, height: 6, borderRadius: 999, background: p.s === 'alta' ? D1.palette.danger : p.s === 'média' ? D1.palette.warning : D1.palette.muted }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12.5, lineHeight: 1.4 }}>{p.t}</div>
                  <div style={{ fontSize: 9.5, color: D1.palette.muted, marginTop: 3, textTransform: 'uppercase', letterSpacing: '0.06em', fontFamily: D1.type.mono }}>{p.s}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

// ------------- Application: Mobile -------------
function D1Mobile() {
  return (
    <div style={{ width: 360, height: 720, background: D1.palette.canvas, color: D1.palette.text, fontFamily: D1.type.body, overflow: 'hidden', borderRadius: 36, border: '8px solid #08090A', padding: '24px 16px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Status faux */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontFamily: D1.type.mono, color: D1.palette.text, fontWeight: 600 }}>
        <span>9:41</span><span>● ● ●</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: D1.palette.muted }}>Quinta · 14 mai.</div>
          <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.028em', marginTop: 2 }}>Boa tarde.</div>
        </div>
        <div style={{ width: 32, height: 32, borderRadius: 999, background: D1.palette.text, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600 }}>RF</div>
      </div>

      {/* Featured */}
      <div style={{ padding: 16, borderRadius: 10, background: D1.palette.text, color: '#fff', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 120, height: 120, borderRadius: 999, background: 'radial-gradient(circle, rgba(183,153,101,0.25) 0%, transparent 60%)' }} />
        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: D1.palette.accent }}>Próxima escala</div>
          <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.025em', marginTop: 4 }}>Culto da família</div>
          <div style={{ fontSize: 12, color: '#9B9EA6', marginTop: 2, fontFamily: D1.type.mono }}>dom · 19:00 · Vocal principal</div>
          <div style={{ display: 'flex', gap: 6, marginTop: 14 }}>
            <button style={{ flex: 1, height: 36, borderRadius: 7, background: '#fff', color: D1.palette.text, border: 'none', fontFamily: D1.type.body, fontWeight: 600, fontSize: 13 }}>Confirmar</button>
            <button style={{ width: 36, height: 36, borderRadius: 7, background: 'rgba(255,255,255,0.15)', color: '#fff', border: 'none' }}>—</button>
          </div>
        </div>
      </div>

      {/* List */}
      <div>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: D1.palette.muted, marginBottom: 8 }}>Hoje</div>
        {[
          { t: 'Reunião de líderes', sub: '09:00 · sala 2', tag: 'Ensino' },
          { t: 'Ensaio do louvor',   sub: '19:30 · sala de música', tag: 'Louvor' },
        ].map(it => (
          <div key={it.t} style={{ padding: 12, background: D1.palette.surface, border: `1px solid ${D1.palette.border}`, borderRadius: 8, marginBottom: 6, display: 'flex', alignItems: 'center' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{it.t}</div>
              <div style={{ fontSize: 11, color: D1.palette.muted, fontFamily: D1.type.mono, marginTop: 2 }}>{it.sub}</div>
            </div>
            <span style={{ padding: '2px 7px', fontSize: 10, fontWeight: 500, color: D1.palette.muted, border: `1px solid ${D1.palette.border}`, borderRadius: 4 }}>{it.tag}</span>
          </div>
        ))}
      </div>

      <div style={{ flex: 1 }} />
      <div style={{ display: 'flex', justifyContent: 'space-around', borderTop: `1px solid ${D1.palette.border}`, paddingTop: 12 }}>
        {['Início', 'Escalas', 'Mural', 'Eu'].map((l, i) => (
          <div key={l} style={{ fontSize: 11, fontWeight: 600, color: i === 0 ? D1.palette.text : D1.palette.muted }}>{l}</div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { D1, D1BrandSheet, D1Login, D1Dashboard, D1Mobile, D1Symbol, D1LogoLockup });
