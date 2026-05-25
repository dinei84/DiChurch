/* global React, BrandSheet */

// =============================================================================
// Direction 2 · HUMAN & WELCOMING
// Reference: Headspace, Calm, Airbnb early, Mailchimp warmth
// Personality: friendly, calm, community, warm, soft, inclusive
// =============================================================================

const D2 = {
  palette: {
    canvas:  '#FBF5EE',  // cream
    surface: '#FFFFFF',
    sunken:  '#F2E9DA',
    border:  '#EBDFC9',
    text:    '#2D1F12',
    muted:   '#7D6B53',
    primary: '#C44536',  // terracotta
    onPrimary: '#FFFFFF',
    accent:  '#E8B86D',  // honey
    accentBg:'#FBF0DC',
    secondary:'#6A8E5A', // sage
    success: '#5E8E3E',
    danger:  '#B33829',
    warning: '#D4A341',
    gradient: 'linear-gradient(135deg, #C44536 0%, #E8B86D 100%)',
    swatches: [
      { name: 'TERRACOTA', hex: '#C44536', onBg: '#FFFFFF' },
      { name: 'CLAY',      hex: '#E47A56', onBg: '#FFFFFF' },
      { name: 'HONEY',     hex: '#E8B86D', onBg: '#2D1F12' },
      { name: 'SAGE',      hex: '#6A8E5A', onBg: '#FFFFFF' },
      { name: 'CREAM',     hex: '#FBF5EE', onBg: '#2D1F12' },
      { name: 'COCOA',     hex: '#2D1F12', onBg: '#FBF5EE' },
      { name: 'WOOD',      hex: '#7D6B53', onBg: '#FFFFFF' },
      { name: 'STONE',     hex: '#EBDFC9', onBg: '#2D1F12' },
      { name: 'OLIVE',     hex: '#5E8E3E', onBg: '#FFFFFF' },
      { name: 'BRICK',     hex: '#B33829', onBg: '#FFFFFF' },
    ],
  },
  type: {
    display:        '"DM Serif Display", Georgia, serif',
    body:           '"Plus Jakarta Sans", system-ui, sans-serif',
    mono:           '"JetBrains Mono", monospace',
    displayName:    'DM Serif Display',
    bodyName:       'Plus Jakarta Sans · 500',
    monoName:       'JetBrains Mono',
    displayWeight:  400,
    displayTracking:'-0.018em',
    sample:        'Sua igreja, mais leve.',
  },
  motion: {
    desc: 'Movimento gentil, calmo. Animações com spring suave, tempo um pouco maior, sensação de "respirar". Hover faz cards levantarem 1px.',
    ease: 'cubic-bezier(0.34, 1.56, 0.64, 1) · spring',
    dur:  '200 / 320 / 480 ms',
  },
};

// ------------- Logo -------------
const D2Symbol = (color = '#C44536') => (
  <svg width="36" height="36" viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="22" fill={color} />
    {/* Two embracing arcs — community */}
    <path d="M16 30c0-6 3-12 8-12s8 6 8 12" stroke={color === '#FBF5EE' ? '#2D1F12' : '#FBF5EE'} strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <circle cx="20" cy="20" r="1.8" fill={color === '#FBF5EE' ? '#2D1F12' : '#FBF5EE'} />
    <circle cx="28" cy="20" r="1.8" fill={color === '#FBF5EE' ? '#2D1F12' : '#FBF5EE'} />
  </svg>
);
const D2Favicon = <span style={{ fontFamily: D2.type.display, fontWeight: 400, fontSize: 12, color: '#FBF5EE' }}>D</span>;
const D2Favicon32 = <span style={{ fontFamily: D2.type.display, fontWeight: 400, fontSize: 22, color: '#FBF5EE' }}>D</span>;

const D2Wordmark = (color = '#2D1F12') => (
  <span style={{ fontFamily: D2.type.display, fontWeight: 400, fontSize: 30, color, letterSpacing: '-0.02em' }}>DiChurch</span>
);
const D2LogoLockup = (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>{D2Symbol('#C44536')}{D2Wordmark('#2D1F12')}</div>
);

// ------------- Components -------------
function D2Btn({ children, variant = 'primary' }) {
  const styles = {
    primary:   { bg: '#C44536', fg: '#fff', border: 'none' },
    secondary: { bg: '#fff', fg: '#2D1F12', border: '1.5px solid #EBDFC9' },
    sage:      { bg: '#6A8E5A', fg: '#fff', border: 'none' },
    honey:     { bg: '#E8B86D', fg: '#2D1F12', border: 'none' },
  }[variant];
  return (
    <button style={{
      height: 38, padding: '0 18px', borderRadius: 999,
      background: styles.bg, color: styles.fg, border: styles.border,
      fontFamily: D2.type.body, fontWeight: 600, fontSize: 13,
      display: 'inline-flex', alignItems: 'center', gap: 6,
      boxShadow: variant === 'primary' ? '0 2px 0 #8E2F23' : 'none',
    }}>{children}</button>
  );
}
const D2Components = {
  buttons: (
    <>
      <D2Btn>Adicionar</D2Btn>
      <D2Btn variant="secondary">Cancelar</D2Btn>
      <D2Btn variant="sage">Confirmar</D2Btn>
      <D2Btn variant="honey">★ Destacar</D2Btn>
    </>
  ),
  input: (
    <div style={{ height: 42, padding: '0 16px', borderRadius: 999, border: '1.5px solid #EBDFC9', display: 'flex', alignItems: 'center', gap: 8, background: '#fff', fontFamily: D2.type.body, fontSize: 13 }}>
      <span style={{ width: 7, height: 7, borderRadius: 999, background: '#C44536' }} />
      <span style={{ color: '#7D6B53' }}>Buscar nossa família…</span>
    </div>
  ),
  badges: (
    <>
      {[
        { l: 'Ativo',    bg: '#E4EEDA', fg: '#3C5A28' },
        { l: 'Visitante', bg: '#FBF0DC', fg: '#7A5224' },
        { l: 'Louvor',   bg: '#F8DFD9', fg: '#7A1C12' },
        { l: 'Família ✨', bg: '#FBF0DC', fg: '#7A5224' },
      ].map(b => (
        <span key={b.l} style={{ padding: '4px 12px', borderRadius: 999, background: b.bg, color: b.fg, fontSize: 12, fontWeight: 600 }}>{b.l}</span>
      ))}
    </>
  ),
  card: (
    <div style={{ padding: 16, borderRadius: 18, background: '#fff', border: '1.5px solid #EBDFC9', boxShadow: '0 2px 0 #EBDFC9' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        <span style={{ width: 32, height: 32, borderRadius: 999, background: '#FBF0DC', color: '#7A5224', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 13 }}>LA</span>
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 600 }}>Lucas Almeida</div>
          <div style={{ fontSize: 10.5, color: '#7D6B53' }}>aniversário em 3 dias</div>
        </div>
      </div>
      <div style={{ fontSize: 12, color: '#2D1F12', lineHeight: 1.5 }}>Vamos preparar uma mensagem? 💛</div>
    </div>
  ),
};

// ------------- Brand sheet -------------
function D2BrandSheet() {
  return (
    <BrandSheet
      name="02 · Humano e acolhedor"
      tagline="Estética terrosa, mais hospitaleira. Inspirada em Headspace e Mailchimp — para igrejas que querem transmitir comunidade, cuidado e calma."
      palette={D2.palette}
      type={D2.type}
      logo={{ full: D2LogoLockup, symbol: D2Symbol, favicon: D2Favicon, favicon32: D2Favicon32 }}
      components={D2Components}
      motion={D2.motion}
      dna={['Terracota + saje + mel', 'Tipografia serifada nos títulos', 'Cantos arredondados generosos', 'Botões com sombra "pressionada"', 'Tom de voz pessoal']}
    />
  );
}

// ------------- Application: Login -------------
function D2Login() {
  return (
    <div style={{ width: 1120, height: 720, display: 'grid', gridTemplateColumns: '1fr 1fr', background: D2.palette.surface, fontFamily: D2.type.body, color: D2.palette.text, overflow: 'hidden', borderRadius: 24, border: `1.5px solid ${D2.palette.border}` }}>
      {/* Left — illustration */}
      <div style={{
        background: 'linear-gradient(160deg, #FBF0DC 0%, #F8DFD9 100%)',
        padding: 48, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative shapes */}
        <span style={{ position: 'absolute', top: -80, left: -60, width: 280, height: 280, borderRadius: 999, background: 'radial-gradient(circle, rgba(196,69,54,0.18) 0%, transparent 60%)' }} />
        <span style={{ position: 'absolute', bottom: -60, right: -40, width: 240, height: 240, borderRadius: 999, background: 'radial-gradient(circle, rgba(106,142,90,0.22) 0%, transparent 60%)' }} />
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 12 }}>{D2Symbol('#C44536')}{D2Wordmark('#2D1F12')}</div>

        <div style={{ position: 'relative', maxWidth: 380 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: D2.palette.primary, marginBottom: 14 }}>Bem-vinda de volta</div>
          <h1 style={{ fontFamily: D2.type.display, fontSize: 44, fontWeight: 400, letterSpacing: '-0.02em', color: D2.palette.text, lineHeight: 1.05, margin: 0 }}>
            Que bom <em style={{ color: D2.palette.primary }}>te ver</em> de novo.
          </h1>
          <p style={{ fontSize: 15, color: D2.palette.muted, marginTop: 14, lineHeight: 1.6 }}>Sua igreja preparou tudo. Algumas notícias frescas, três aniversariantes e uma escala esperando você. 💛</p>
        </div>

        <div style={{ position: 'relative', display: 'flex', gap: 8 }}>
          {['🌿', '🤝', '☕', '✨'].map(e => (
            <span key={e} style={{ width: 38, height: 38, borderRadius: 999, background: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, boxShadow: '0 2px 0 rgba(45,31,18,0.06)' }}>{e}</span>
          ))}
        </div>
      </div>

      {/* Right — form */}
      <div style={{ padding: '64px 72px', display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: 460 }}>
        <h2 style={{ fontFamily: D2.type.display, fontSize: 28, fontWeight: 400, letterSpacing: '-0.02em', color: D2.palette.text }}>Entrar</h2>
        <p style={{ fontSize: 13.5, color: D2.palette.muted, marginTop: 4 }}>Use o e-mail que sua igreja tem cadastrado.</p>

        <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <D2Field label="E-mail" value="renata@vidanova.org" />
          <D2Field label="Senha" value="••••••••" />
          <a style={{ fontSize: 12.5, color: D2.palette.primary, fontWeight: 600, alignSelf: 'flex-end' }}>Esqueci a senha</a>
          <D2Btn>Entrar →</D2Btn>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: D2.palette.muted, fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', margin: '8px 0' }}>
            <span style={{ flex: 1, height: 1, background: D2.palette.border }} />ou<span style={{ flex: 1, height: 1, background: D2.palette.border }} />
          </div>
          <D2Btn variant="secondary">Continuar com Google</D2Btn>
        </div>
        <p style={{ fontSize: 13, color: D2.palette.muted, marginTop: 24, textAlign: 'center' }}>Primeira vez? <a style={{ fontWeight: 700, color: D2.palette.primary }}>Crie a conta da sua igreja</a></p>
      </div>
    </div>
  );
}
function D2Field({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: 11.5, fontWeight: 700, color: D2.palette.muted, marginBottom: 6, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{label}</div>
      <div style={{ height: 46, padding: '0 18px', border: '1.5px solid #EBDFC9', borderRadius: 14, background: '#fff', display: 'flex', alignItems: 'center', fontSize: 14, color: D2.palette.text, fontFamily: D2.type.body }}>{value}</div>
    </div>
  );
}

// ------------- Application: Dashboard -------------
function D2Dashboard() {
  return (
    <div style={{ width: 1280, height: 820, display: 'flex', background: D2.palette.canvas, color: D2.palette.text, fontFamily: D2.type.body, overflow: 'hidden', borderRadius: 24, border: `1.5px solid ${D2.palette.border}` }}>
      <aside style={{ width: 230, background: D2.palette.surface, borderRight: `1.5px solid ${D2.palette.border}`, padding: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>{D2Symbol('#C44536')}<span style={{ fontFamily: D2.type.display, fontWeight: 400, fontSize: 22, color: D2.palette.text }}>DiChurch</span></div>
        {[
          { l: 'Início', icon: '🏠', active: true },
          { l: 'Nossa família', icon: '👋' },
          { l: 'Escalas', icon: '📅', count: 3 },
          { l: 'Eventos', icon: '✨' },
          { l: 'Mural', icon: '💬', count: 12 },
          { l: 'Finanças', icon: '🌱' },
        ].map(it => (
          <div key={it.l} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '10px 12px', borderRadius: 14, background: it.active ? '#FBF0DC' : 'transparent', color: it.active ? '#7A5224' : D2.palette.text, fontSize: 13.5, fontWeight: it.active ? 700 : 500, marginBottom: 4 }}>
            <span style={{ fontSize: 16 }}>{it.icon}</span>
            <span style={{ flex: 1 }}>{it.l}</span>
            {it.count && <span style={{ background: D2.palette.primary, color: '#fff', fontSize: 10.5, fontWeight: 700, padding: '1px 7px', borderRadius: 999 }}>{it.count}</span>}
          </div>
        ))}
      </aside>

      <main style={{ flex: 1, padding: 32, overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{
          padding: 28, borderRadius: 24,
          background: 'linear-gradient(120deg, #FBF0DC 0%, #F8DFD9 100%)',
          border: `1.5px solid ${D2.palette.border}`,
          display: 'flex', alignItems: 'center', gap: 22,
        }}>
          <div style={{ width: 64, height: 64, borderRadius: 999, background: '#C44536', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30 }}>🌿</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#7A5224' }}>Boa tarde · Quinta, 14 de maio</div>
            <h1 style={{ fontFamily: D2.type.display, fontSize: 30, fontWeight: 400, letterSpacing: '-0.02em', margin: '4px 0 2px' }}>Que bom te ver, Renata 💛</h1>
            <p style={{ fontSize: 14, color: D2.palette.muted, margin: 0 }}>Sua igreja tem <strong style={{ color: D2.palette.text }}>2 eventos hoje</strong> e <strong style={{ color: D2.palette.text }}>3 aniversariantes</strong> esta semana.</p>
          </div>
          <D2Btn>Novo aviso</D2Btn>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
          {[
            { lbl: 'Nossa família',   v: '142', icon: '👥', sub: 'pessoas',     bg: '#E4EEDA' },
            { lbl: 'Eventos',         v: '6',   icon: '✨', sub: 'na semana',   bg: '#F1ECFE' },
            { lbl: 'Aniversariantes', v: '5',   icon: '🎂', sub: 'em maio',     bg: '#FBF0DC' },
            { lbl: 'Voluntários',     v: '38',  icon: '🤝', sub: 'esta semana', bg: '#F8DFD9' },
          ].map(k => (
            <div key={k.lbl} style={{ background: D2.palette.surface, border: `1.5px solid ${D2.palette.border}`, borderRadius: 22, padding: 18 }}>
              <div style={{ width: 44, height: 44, borderRadius: 14, background: k.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, marginBottom: 10 }}>{k.icon}</div>
              <div style={{ fontSize: 13, color: D2.palette.muted, fontWeight: 500 }}>{k.lbl}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 5, marginTop: 2 }}>
                <span style={{ fontFamily: D2.type.display, fontSize: 30, fontWeight: 400, letterSpacing: '-0.02em' }}>{k.v}</span>
                <span style={{ fontSize: 12, color: D2.palette.muted }}>{k.sub}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14, flex: 1, minHeight: 0 }}>
          <div style={{ background: D2.palette.surface, border: `1.5px solid ${D2.palette.border}`, borderRadius: 22, padding: 22 }}>
            <h3 style={{ fontFamily: D2.type.display, fontSize: 20, fontWeight: 400, margin: 0 }}>Aniversariantes da semana</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14 }}>
              {[
                { n: 'Lucas Almeida', d: '14 mai', color: '#7C3AED' },
                { n: 'Felipe Souza',  d: '22 mai', color: '#4F46E5' },
                { n: 'Pedro Rocha',   d: '21 mai', color: '#D97706' },
                { n: 'Thiago Barros', d: '17 mai', color: '#0891B2' },
              ].map(p => (
                <div key={p.n} style={{ padding: 14, background: '#FBF0DC', borderRadius: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 40, height: 40, borderRadius: 999, background: p.color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 14 }}>{p.n.split(' ').map(w => w[0]).join('')}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{p.n.split(' ')[0]}</div>
                    <div style={{ fontSize: 11, color: '#7A5224' }}>{p.d}</div>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#7A5224', background: '#E8B86D', padding: '4px 10px', borderRadius: 999 }}>Felicitar</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: D2.palette.surface, border: `1.5px solid ${D2.palette.border}`, borderRadius: 22, padding: 22 }}>
            <h3 style={{ fontFamily: D2.type.display, fontSize: 20, fontWeight: 400, margin: 0 }}>Recadinho do mural</h3>
            <div style={{ marginTop: 14, padding: 14, borderRadius: 16, background: '#FBF5EE', border: `1.5px solid ${D2.palette.border}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span style={{ width: 28, height: 28, borderRadius: 999, background: '#0891B2', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 11 }}>AO</span>
                <span style={{ fontSize: 12.5, fontWeight: 700 }}>André Oliveira</span>
                <span style={{ fontSize: 11, color: D2.palette.muted }}>· hoje</span>
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 600 }}>Mudança no horário do ensaio</div>
              <div style={{ fontSize: 12.5, color: D2.palette.muted, marginTop: 4, lineHeight: 1.5 }}>O ensaio de quarta passa a começar às 19:30. Cheguem com 10 min de antecedência.</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// ------------- Mobile -------------
function D2Mobile() {
  return (
    <div style={{ width: 360, height: 720, background: D2.palette.canvas, color: D2.palette.text, fontFamily: D2.type.body, overflow: 'hidden', borderRadius: 36, border: '8px solid #2D1F12', padding: '24px 16px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: D2.palette.muted }}>Quinta · 14 mai.</div>
          <div style={{ fontFamily: D2.type.display, fontSize: 24, fontWeight: 400, letterSpacing: '-0.02em' }}>Oi, Renata 💛</div>
        </div>
        <span style={{ width: 36, height: 36, borderRadius: 999, background: D2.palette.primary, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>RF</span>
      </div>

      <div style={{
        padding: 18, borderRadius: 22,
        background: 'linear-gradient(140deg, #FBF0DC 0%, #F8DFD9 100%)',
        border: `1.5px solid ${D2.palette.border}`,
      }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#7A5224', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Próximo culto · dom</div>
        <div style={{ fontFamily: D2.type.display, fontSize: 22, fontWeight: 400, letterSpacing: '-0.02em', marginTop: 4 }}>Culto da família</div>
        <div style={{ fontSize: 12.5, color: D2.palette.muted, marginTop: 2 }}>19:00 · Salão principal</div>
        <div style={{ display: 'flex', gap: 6, marginTop: 14 }}>
          <button style={{ flex: 1, height: 38, borderRadius: 999, background: D2.palette.primary, color: '#fff', border: 'none', fontFamily: D2.type.body, fontWeight: 600, fontSize: 13, boxShadow: '0 2px 0 #8E2F23' }}>Confirmar presença</button>
        </div>
      </div>

      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: D2.palette.muted, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>Atalhos</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {[
            { l: 'Felicitar', e: '🎂', c: '#FBF0DC' },
            { l: 'Avisar',    e: '💬', c: '#F1ECFE' },
            { l: 'Agenda',    e: '📅', c: '#E4EEDA' },
            { l: 'Doar',      e: '🌱', c: '#F8DFD9' },
          ].map(s => (
            <div key={s.l} style={{ padding: '14px 4px', borderRadius: 16, background: '#fff', border: `1.5px solid ${D2.palette.border}`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 32, height: 32, borderRadius: 10, background: s.c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>{s.e}</span>
              <span style={{ fontSize: 11, fontWeight: 600 }}>{s.l}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: D2.palette.muted, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>Aniversariantes 🎂</div>
        <div style={{ padding: 14, borderRadius: 16, background: '#fff', border: `1.5px solid ${D2.palette.border}` }}>
          {[
            { n: 'Lucas Almeida', d: 'hoje',   c: '#7C3AED' },
            { n: 'Pedro Rocha',   d: '21 mai', c: '#D97706' },
          ].map((p, i, arr) => (
            <div key={p.n} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0', borderBottom: i < arr.length - 1 ? `1px solid ${D2.palette.border}` : 'none' }}>
              <span style={{ width: 32, height: 32, borderRadius: 999, background: p.c, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 12 }}>{p.n.split(' ').map(w => w[0]).join('')}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12.5, fontWeight: 600 }}>{p.n.split(' ')[0]}</div>
                <div style={{ fontSize: 11, color: D2.palette.muted }}>{p.d}</div>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 999, background: '#E8B86D', color: '#2D1F12' }}>Felicitar</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-around', borderTop: `1.5px solid ${D2.palette.border}`, paddingTop: 12 }}>
        {[
          { l: 'Início', e: '🏠', active: true },
          { l: 'Agenda', e: '📅' },
          { l: 'Mural',  e: '💬' },
          { l: 'Eu',     e: '👤' },
        ].map(it => (
          <div key={it.l} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
            <span style={{ fontSize: 18 }}>{it.e}</span>
            <div style={{ fontSize: 10.5, fontWeight: 700, color: it.active ? D2.palette.primary : D2.palette.muted }}>{it.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { D2, D2BrandSheet, D2Login, D2Dashboard, D2Mobile, D2Symbol, D2LogoLockup });
