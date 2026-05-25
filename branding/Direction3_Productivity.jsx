/* global React, BrandSheet */

// =============================================================================
// Direction 3 · SaaS PRODUCTIVITY MODERN
// Reference: Linear, ClickUp, Notion, Asana
// Personality: fast, productive, keyboard-first, dense but airy
// =============================================================================

const D3 = {
  palette: {
    canvas:  '#F4F4F7',
    surface: '#FFFFFF',
    sunken:  '#EEEEF2',
    border:  '#E1E1E8',
    text:    '#0A0A12',
    muted:   '#6B6F7F',
    primary: '#4F3CC9',     // rich indigo
    onPrimary: '#FFFFFF',
    accent:  '#00C896',     // mint accent
    accentBg:'#E1FAF1',
    success: '#00A876',
    danger:  '#E03E3E',
    warning: '#D97706',
    gradient: 'linear-gradient(135deg, #4F3CC9 0%, #7B66FF 100%)',
    swatches: [
      { name: 'INDIGO',  hex: '#4F3CC9', onBg: '#FFFFFF' },
      { name: 'LILAC',   hex: '#7B66FF', onBg: '#FFFFFF' },
      { name: 'MIST',    hex: '#E5E1FA', onBg: '#0A0A12' },
      { name: 'MINT',    hex: '#00C896', onBg: '#0A0A12' },
      { name: 'OBSIDIAN',hex: '#0A0A12', onBg: '#F4F4F7' },
      { name: 'SLATE',   hex: '#3A3D4A', onBg: '#F4F4F7' },
      { name: 'STEEL',   hex: '#6B6F7F', onBg: '#F4F4F7' },
      { name: 'FROST',   hex: '#E1E1E8', onBg: '#0A0A12' },
      { name: 'PAPER',   hex: '#F4F4F7', onBg: '#0A0A12' },
      { name: 'ALERT',   hex: '#E03E3E', onBg: '#FFFFFF' },
    ],
  },
  type: {
    display:        '"Manrope", system-ui, sans-serif',
    body:           '"Manrope", system-ui, sans-serif',
    mono:           '"JetBrains Mono", monospace',
    displayName:    'Manrope',
    bodyName:       'Manrope · 500',
    monoName:       'JetBrains Mono',
    displayWeight:  700,
    displayTracking:'-0.025em',
    sample:        'Sua igreja, em modo produtividade.',
  },
  motion: {
    desc: 'Animações ultra-rápidas e precisas. Transições de 120ms, foco em latência percebida zero. Hovers sem delay, tooltips com 200ms de espera.',
    ease: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
    dur:  '80 / 120 / 200 ms',
  },
};

// ------------- Logo -------------
const D3Symbol = (color = '#4F3CC9') => (
  <svg width="36" height="36" viewBox="0 0 48 48" fill="none">
    <rect x="4" y="4" width="40" height="40" rx="10" fill={color} />
    {/* Geometric grid mark: 2x2 with one highlighted */}
    <rect x="12" y="12"  width="10" height="10" rx="2" fill="rgba(255,255,255,0.25)" />
    <rect x="26" y="12"  width="10" height="10" rx="2" fill="rgba(255,255,255,0.25)" />
    <rect x="12" y="26"  width="10" height="10" rx="2" fill="rgba(255,255,255,0.25)" />
    <rect x="26" y="26"  width="10" height="10" rx="2" fill={color === '#4F3CC9' ? '#00C896' : color === '#0A0A12' ? '#00C896' : 'rgba(255,255,255,0.95)'} />
  </svg>
);
const D3Favicon = <span style={{ fontFamily: D3.type.body, fontWeight: 800, fontSize: 11, color: '#fff' }}>d</span>;

const D3Wordmark = (color = '#0A0A12') => (
  <span style={{ fontFamily: D3.type.body, fontWeight: 800, fontSize: 24, color, letterSpacing: '-0.04em' }}>dichurch</span>
);
const D3LogoLockup = (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>{D3Symbol('#4F3CC9')}{D3Wordmark('#0A0A12')}</div>
);

// ------------- Components -------------
function D3Btn({ children, variant = 'primary', kbd }) {
  const styles = {
    primary:   { bg: '#4F3CC9', fg: '#fff', border: 'none' },
    secondary: { bg: '#fff', fg: '#0A0A12', border: '1px solid #E1E1E8' },
    mint:      { bg: '#00C896', fg: '#0A0A12', border: 'none' },
    ghost:     { bg: 'transparent', fg: '#0A0A12', border: 'none' },
  }[variant];
  return (
    <button style={{
      height: 32, padding: '0 12px', borderRadius: 8,
      background: styles.bg, color: styles.fg, border: styles.border,
      fontFamily: D3.type.body, fontWeight: 600, fontSize: 12.5,
      display: 'inline-flex', alignItems: 'center', gap: 8,
    }}>
      {children}
      {kbd && <span style={{ fontFamily: D3.type.mono, fontSize: 10, opacity: 0.7, padding: '1px 5px', background: 'rgba(255,255,255,0.18)', borderRadius: 4 }}>{kbd}</span>}
    </button>
  );
}
const D3Components = {
  buttons: (
    <>
      <D3Btn kbd="⌘N">Novo</D3Btn>
      <D3Btn variant="secondary">Filtrar</D3Btn>
      <D3Btn variant="mint">Confirmar</D3Btn>
      <D3Btn variant="ghost">Cancelar</D3Btn>
    </>
  ),
  input: (
    <div style={{ height: 32, padding: '0 10px', borderRadius: 8, border: '1px solid #E1E1E8', display: 'flex', alignItems: 'center', gap: 6, background: '#fff', fontFamily: D3.type.body, fontSize: 12.5 }}>
      <span style={{ fontSize: 11, color: '#6B6F7F' }}>›</span>
      <span style={{ flex: 1, color: '#6B6F7F' }}>Buscar tudo no workspace</span>
      <span style={{ fontFamily: D3.type.mono, fontSize: 10, color: '#6B6F7F', padding: '1px 5px', background: '#EEEEF2', borderRadius: 4 }}>⌘K</span>
    </div>
  ),
  badges: (
    <>
      {[
        { l: '● Hoje',       bg: '#E5E1FA', fg: '#2A1F8C' },
        { l: '⚡ Urgente',    bg: '#FDE5E5', fg: '#A12525' },
        { l: '✓ Feito',      bg: '#E1FAF1', fg: '#006B4E' },
        { l: '◐ Em andamento', bg: '#FFF1D6', fg: '#7A4E00' },
      ].map(b => (
        <span key={b.l} style={{ padding: '2px 8px', borderRadius: 5, background: b.bg, color: b.fg, fontSize: 11, fontWeight: 600 }}>{b.l}</span>
      ))}
    </>
  ),
  card: (
    <div style={{ padding: 14, borderRadius: 12, border: '1px solid #E1E1E8', background: '#fff', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: 12, right: 12, height: 2, background: '#4F3CC9', borderRadius: '0 0 2px 2px' }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
        <span style={{ fontFamily: D3.type.mono, fontSize: 10, color: '#6B6F7F' }}>SCH-142</span>
        <span style={{ padding: '1px 6px', borderRadius: 4, background: '#E5E1FA', color: '#2A1F8C', fontSize: 10, fontWeight: 700 }}>P1</span>
      </div>
      <div style={{ fontSize: 13, fontWeight: 600 }}>Escala · Culto da família</div>
      <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ display: 'flex' }}>
          {['#7C3AED', '#0891B2', '#D97706'].map((c, i) => (
            <span key={i} style={{ width: 18, height: 18, borderRadius: 999, background: c, marginLeft: i ? -6 : 0, boxShadow: '0 0 0 1.5px #fff' }} />
          ))}
        </div>
        <span style={{ fontSize: 10.5, color: '#6B6F7F', fontFamily: D3.type.mono }}>3/7 confirmados</span>
      </div>
    </div>
  ),
};

// ------------- Brand sheet -------------
function D3BrandSheet() {
  return (
    <BrandSheet
      name="03 · Produtividade SaaS moderna"
      tagline="Pensada como ferramenta de trabalho. Atalhos de teclado em todo lugar, listas densas, marca tipograficamente lowercase. Conversa direto com Notion, Linear, ClickUp."
      palette={D3.palette}
      type={D3.type}
      logo={{ full: D3LogoLockup, symbol: D3Symbol, favicon: D3Favicon }}
      components={D3Components}
      motion={D3.motion}
      dna={['Wordmark lowercase', 'Mark com grid 2×2 e cell viva', 'Indigo + mint para alta saturação', 'Mono em tudo que é dado', 'Densidade controlada de tasks/listas']}
    />
  );
}

// ------------- Login -------------
function D3Login() {
  return (
    <div style={{ width: 1120, height: 720, display: 'grid', gridTemplateColumns: '420px 1fr', background: D3.palette.canvas, fontFamily: D3.type.body, color: D3.palette.text, overflow: 'hidden', borderRadius: 14, border: `1px solid ${D3.palette.border}` }}>
      <div style={{ padding: '64px 56px', background: D3.palette.surface, borderRight: `1px solid ${D3.palette.border}`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>{D3Symbol('#4F3CC9')}{D3Wordmark('#0A0A12')}</div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: D3.palette.primary, marginBottom: 14 }}>Workspace de igreja</div>
          <h1 style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05, margin: 0 }}>Entre, foque, faça.</h1>
          <p style={{ fontSize: 14, color: D3.palette.muted, marginTop: 10, lineHeight: 1.55 }}>Atalhos de teclado, busca global e listas que respondem em 80ms.</p>
          <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <D3Field label="E-mail" value="renata@vidanova.org" />
            <D3Field label="Senha" value="••••••••" />
            <D3Btn kbd="↵" >Entrar</D3Btn>
            <button style={{ height: 32, borderRadius: 8, background: '#fff', border: '1px solid #E1E1E8', color: D3.palette.text, fontFamily: D3.type.body, fontWeight: 500, fontSize: 12.5 }}>Continuar com Google</button>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 14, fontSize: 10.5, color: D3.palette.muted, fontFamily: D3.type.mono }}>
          <span>v 2.4.1</span><span>·</span><span>SOC 2 type II</span>
        </div>
      </div>
      {/* Right — keyboard-first marketing */}
      <div style={{ background: D3.palette.text, color: '#fff', padding: '48px 56px', position: 'relative', overflow: 'hidden' }}>
        <span style={{ position: 'absolute', top: -120, right: -100, width: 360, height: 360, borderRadius: 999, background: 'radial-gradient(circle, rgba(123,102,255,0.35) 0%, transparent 60%)' }} />
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 18, height: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, fontWeight: 700, color: '#00C896', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: '#00C896' }} />ao vivo · 142 igrejas online
          </div>
          <div style={{ fontFamily: D3.type.mono, fontSize: 11, color: '#9B9EA6' }}>$ dichurch quickstart</div>
          <div style={{
            padding: 14, borderRadius: 10,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)',
            fontFamily: D3.type.mono, fontSize: 11.5, lineHeight: 1.7, color: '#D8D9E0',
          }}>
            <span style={{ color: '#6B6F7F' }}># crie escala</span><br/>
            <span style={{ color: '#00C896' }}>›</span> nova escala · culto da família · dom · 19h<br/>
            <span style={{ color: '#7B66FF' }}>★</span> 3 conflitos detectados <span style={{ color: '#6B6F7F' }}>· resolver com ⌘R</span><br/>
            <span style={{ color: '#00C896' }}>›</span> sugerir substituto · Rafael Ferreira <span style={{ color: '#6B6F7F' }}>↵</span><br/>
            <span style={{ color: '#6B6F7F' }}>✓ salvo · 12 voluntários notificados</span>
          </div>
          <div style={{ marginTop: 'auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
              {[
                { k: '⌘K', d: 'Busca global' },
                { k: '⌘N', d: 'Nova escala' },
                { k: '⌘E', d: 'Editar evento' },
              ].map(s => (
                <div key={s.k} style={{ padding: 12, background: 'rgba(255,255,255,0.04)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.08)' }}>
                  <div style={{ fontFamily: D3.type.mono, fontSize: 13, fontWeight: 700, color: '#fff' }}>{s.k}</div>
                  <div style={{ fontSize: 10.5, color: '#9B9EA6', marginTop: 3 }}>{s.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function D3Field({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: 11, fontWeight: 600, color: D3.palette.muted, marginBottom: 4 }}>{label}</div>
      <div style={{ height: 36, padding: '0 12px', border: '1px solid #E1E1E8', borderRadius: 8, background: '#fff', display: 'flex', alignItems: 'center', fontSize: 13.5, color: D3.palette.text }}>{value}</div>
    </div>
  );
}

// ------------- Dashboard -------------
function D3Dashboard() {
  return (
    <div style={{ width: 1280, height: 820, display: 'flex', background: D3.palette.canvas, color: D3.palette.text, fontFamily: D3.type.body, overflow: 'hidden', borderRadius: 14, border: `1px solid ${D3.palette.border}` }}>
      <aside style={{ width: 220, background: D3.palette.surface, borderRight: `1px solid ${D3.palette.border}`, padding: 12, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px', marginBottom: 8 }}>
          {D3Symbol('#4F3CC9')}
          <span style={{ fontWeight: 800, fontSize: 13, letterSpacing: '-0.03em' }}>dichurch</span>
          <span style={{ fontSize: 10, color: D3.palette.muted, marginLeft: 'auto' }}>▾</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', background: D3.palette.sunken, borderRadius: 6, marginBottom: 10 }}>
          <span style={{ fontSize: 11, color: D3.palette.muted, flex: 1 }}>Pesquisar…</span>
          <span style={{ fontFamily: D3.type.mono, fontSize: 9.5, color: D3.palette.muted, background: '#fff', padding: '1px 4px', borderRadius: 3 }}>⌘K</span>
        </div>
        <div style={{ fontSize: 9.5, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: D3.palette.muted, padding: '8px 6px 4px' }}>Workspace</div>
        {[
          { l: 'Hoje',   icon: '◉', active: true },
          { l: 'Inbox',  icon: '◷', count: 5 },
          { l: 'Tarefas',icon: '☐', count: 3 },
        ].map(it => (
          <div key={it.l} style={navStyle(it.active)}>
            <span style={{ fontFamily: D3.type.mono, fontSize: 13, color: D3.palette.primary }}>{it.icon}</span>
            <span style={{ flex: 1 }}>{it.l}</span>
            {it.count && <span style={{ fontFamily: D3.type.mono, fontSize: 10, color: D3.palette.muted }}>{it.count}</span>}
          </div>
        ))}
        <div style={{ fontSize: 9.5, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: D3.palette.muted, padding: '8px 6px 4px' }}>Espaços</div>
        {[
          { l: 'louvor', dot: '#7C3AED' },
          { l: 'kids',   dot: '#DB2777' },
          { l: 'mídia',  dot: '#4F46E5' },
          { l: 'jovens', dot: '#16A364' },
        ].map(it => (
          <div key={it.l} style={navStyle(false)}>
            <span style={{ width: 7, height: 7, borderRadius: 999, background: it.dot, marginLeft: 3 }} />
            <span style={{ flex: 1 }}>{it.l}</span>
          </div>
        ))}
      </aside>

      <main style={{ flex: 1, padding: 24, overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: D3.palette.muted }}>
          <span style={{ fontWeight: 600, color: D3.palette.text }}>Hoje</span><span>/</span><span>Visão geral</span>
          <div style={{ flex: 1 }} />
          <D3Btn variant="secondary">▾ Filtrar</D3Btn>
          <D3Btn kbd="⌘N">Adicionar</D3Btn>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 14, flex: 1, minHeight: 0 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minHeight: 0 }}>
            <h2 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.03em', margin: 0 }}>Sua quinta-feira</h2>
            <div style={{ background: D3.palette.surface, border: `1px solid ${D3.palette.border}`, borderRadius: 10, overflow: 'hidden', display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
              <div style={{ display: 'flex', gap: 18, padding: '10px 14px', borderBottom: `1px solid ${D3.palette.border}`, fontSize: 12 }}>
                {[
                  { l: 'Tudo', n: 9, active: true },
                  { l: 'Escalas', n: 3 },
                  { l: 'Eventos', n: 2 },
                  { l: 'Mensagens', n: 4 },
                ].map(t => (
                  <span key={t.l} style={{ fontWeight: t.active ? 700 : 500, color: t.active ? D3.palette.text : D3.palette.muted, borderBottom: t.active ? `2px solid ${D3.palette.primary}` : 'none', paddingBottom: 8, marginBottom: -10 }}>
                    {t.l} <span style={{ fontFamily: D3.type.mono, color: D3.palette.muted, marginLeft: 2 }}>{t.n}</span>
                  </span>
                ))}
              </div>
              {[
                { p: '#E03E3E', tag: 'P1',     icon: '⚠', t: 'Confirme 3 escalas para domingo · Culto da família', who: 'Lucas, Rafael, Patricia', time: '8:42' },
                { p: '#4F3CC9', tag: 'SCH',    icon: '◉', t: 'Ensaio do louvor — 19:30',                          who: 'Lucas A. confirmou', time: '8:30' },
                { p: '#00C896', tag: 'MSG',    icon: '✦', t: 'André: vamos antecipar a reunião para sábado às 9h?', who: 'Líderes', time: '8:15' },
                { p: '#7B66FF', tag: 'CAL',    icon: '◷', t: 'Felipe Souza faz aniversário hoje',                  who: '22 mai · enviar mensagem', time: 'auto' },
                { p: '#D97706', tag: 'BIL',    icon: '$',  t: 'Plano renova em 12/06 · R$ 89',                     who: 'Sistema', time: 'há 1 d' },
                { p: '#0891B2', tag: 'MID',    icon: '✦', t: 'Camila enviou 12 fotos do encontro de jovens',       who: '#mídia', time: 'há 2 d' },
              ].map((r, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderBottom: i < 5 ? `1px solid ${D3.palette.border}` : 'none' }}>
                  <input type="checkbox" style={{ accentColor: D3.palette.primary, width: 14, height: 14 }} />
                  <span style={{ width: 22, height: 22, borderRadius: 5, background: r.p + '18', color: r.p, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 11 }}>{r.icon}</span>
                  <span style={{ fontFamily: D3.type.mono, padding: '1px 6px', fontSize: 10, fontWeight: 700, borderRadius: 4, background: r.p + '14', color: r.p }}>{r.tag}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.t}</div>
                    <div style={{ fontSize: 10.5, color: D3.palette.muted, marginTop: 2 }}>{r.who}</div>
                  </div>
                  <span style={{ fontSize: 10.5, color: D3.palette.muted, fontFamily: D3.type.mono }}>{r.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minHeight: 0 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {[
                { l: 'Membros', v: '142', d: '+8' },
                { l: 'Engaj.',  v: '87%', d: '+4 pts' },
                { l: 'Pendentes', v: '3', d: 'esta sem.' },
                { l: 'Receita',  v: 'R$ 12k', d: '+18%' },
              ].map(k => (
                <div key={k.l} style={{ background: D3.palette.surface, border: `1px solid ${D3.palette.border}`, borderRadius: 10, padding: 12 }}>
                  <div style={{ fontSize: 10.5, color: D3.palette.muted, fontWeight: 500 }}>{k.l}</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}>
                    <span style={{ fontSize: 20, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{k.v}</span>
                    <span style={{ fontSize: 10, color: D3.palette.success, fontWeight: 600 }}>{k.d}</span>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ background: D3.palette.surface, border: `1px solid ${D3.palette.border}`, borderRadius: 10, padding: 14, flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>Atividade</div>
              {[
                { who: 'André O.',  what: 'criou', t: 'Reunião de líderes', when: 'há 5m' },
                { who: 'Lucas A.',  what: 'confirmou', t: 'Culto da família', when: 'há 20m' },
                { who: 'Larissa C.',what: 'publicou', t: 'Encontro de jovens', when: 'há 1h' },
                { who: 'Mariana S.',what: 'editou', t: 'Material kids', when: 'há 2h' },
              ].map((a, i) => (
                <div key={i} style={{ padding: '7px 0', borderBottom: i < 3 ? `1px solid ${D3.palette.border}` : 'none', fontSize: 11.5 }}>
                  <strong style={{ fontWeight: 600 }}>{a.who}</strong> {a.what} <strong style={{ fontWeight: 600 }}>{a.t}</strong>
                  <div style={{ fontSize: 10, color: D3.palette.muted, fontFamily: D3.type.mono, marginTop: 1 }}>{a.when}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
function navStyle(active) {
  return {
    display: 'flex', alignItems: 'center', gap: 9, padding: '6px 9px', borderRadius: 5,
    background: active ? D3.palette.sunken : 'transparent',
    color: active ? D3.palette.text : D3.palette.muted,
    fontSize: 12.5, fontWeight: active ? 600 : 500, marginBottom: 1,
  };
}

// ------------- Mobile -------------
function D3Mobile() {
  return (
    <div style={{ width: 360, height: 720, background: D3.palette.canvas, color: D3.palette.text, fontFamily: D3.type.body, overflow: 'hidden', borderRadius: 36, border: '8px solid #0A0A12', padding: '24px 14px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: D3.type.mono, fontSize: 11, fontWeight: 700 }}>
        <span>9:41</span><span>● ● ●</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontFamily: D3.type.mono, fontSize: 11, color: D3.palette.muted }}>›</span>
        <span style={{ fontSize: 11.5, fontWeight: 600 }}>hoje</span>
        <span style={{ flex: 1 }} />
        <span style={{ fontFamily: D3.type.mono, fontSize: 10, color: D3.palette.muted, background: '#fff', padding: '1px 5px', borderRadius: 4, border: `1px solid ${D3.palette.border}` }}>⌘K</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.03em', margin: 0 }}>Quinta · 9 itens</h1>
      </div>

      <div style={{ background: D3.palette.surface, border: `1px solid ${D3.palette.border}`, borderRadius: 12, overflow: 'hidden', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', gap: 16, padding: '10px 12px', borderBottom: `1px solid ${D3.palette.border}`, fontSize: 11.5 }}>
          {['Tudo', 'Esc.', 'Even.', 'Msg.'].map((t, i) => (
            <span key={t} style={{ fontWeight: i === 0 ? 700 : 500, color: i === 0 ? D3.palette.text : D3.palette.muted, borderBottom: i === 0 ? `2px solid ${D3.palette.primary}` : 'none', paddingBottom: 7, marginBottom: -10 }}>{t}</span>
          ))}
        </div>
        {[
          { p: '#E03E3E', tag: 'P1',  t: 'Confirme escala domingo',     time: '8:42' },
          { p: '#4F3CC9', tag: 'SCH', t: 'Ensaio louvor 19:30',         time: '8:30' },
          { p: '#00C896', tag: 'MSG', t: 'André: reunião sábado 9h?',   time: '8:15' },
          { p: '#7B66FF', tag: 'CAL', t: 'Felipe faz aniversário hoje', time: 'auto' },
          { p: '#D97706', tag: 'BIL', t: 'Plano renova em 12/06',       time: 'ontem' },
        ].map((r, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderBottom: i < 4 ? `1px solid ${D3.palette.border}` : 'none' }}>
            <input type="checkbox" style={{ accentColor: D3.palette.primary, width: 13, height: 13 }} />
            <span style={{ fontFamily: D3.type.mono, padding: '1px 5px', fontSize: 9.5, fontWeight: 700, borderRadius: 3, background: r.p + '14', color: r.p }}>{r.tag}</span>
            <span style={{ flex: 1, fontSize: 12, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.t}</span>
            <span style={{ fontFamily: D3.type.mono, fontSize: 10, color: D3.palette.muted }}>{r.time}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-around', borderTop: `1px solid ${D3.palette.border}`, paddingTop: 12 }}>
        {[
          { l: 'Hoje', e: '◉', active: true },
          { l: 'Inbox', e: '◷' },
          { l: 'Espaços', e: '◇' },
          { l: 'Eu', e: '●' },
        ].map(it => (
          <div key={it.l} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
            <span style={{ fontFamily: D3.type.mono, fontSize: 16, color: it.active ? D3.palette.primary : D3.palette.muted, fontWeight: 700 }}>{it.e}</span>
            <span style={{ fontSize: 10, fontWeight: 600, color: it.active ? D3.palette.primary : D3.palette.muted }}>{it.l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { D3, D3BrandSheet, D3Login, D3Dashboard, D3Mobile });
