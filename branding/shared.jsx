/* global React */
// Shared helpers across the four branding directions.

// Generic brand-sheet layout used by each direction. Children should populate
// the dot-prefixed sections via the `sections` prop.
function BrandSheet({ palette, type, logo, components, motion, dna, name, tagline }) {
  return (
    <div style={{
      width: 1200, height: 880, padding: 36,
      background: palette.canvas, color: palette.text,
      fontFamily: type.body, display: 'flex', flexDirection: 'column', gap: 24,
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: palette.muted }}>Direção · {name}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 14 }}>
            {logo.full}
          </div>
          <p style={{ fontSize: 14, color: palette.muted, marginTop: 14, maxWidth: 540, lineHeight: 1.5 }}>{tagline}</p>
        </div>
        <div style={{
          padding: 16, borderRadius: 14, background: palette.surface,
          border: `1px solid ${palette.border}`, width: 220,
        }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: palette.muted, marginBottom: 8 }}>DNA</div>
          {dna.map((d, i) => (
            <div key={i} style={{ fontSize: 12, color: palette.text, padding: '3px 0', display: 'flex', gap: 6 }}>
              <span style={{ color: palette.accent }}>·</span>{d}
            </div>
          ))}
        </div>
      </div>

      {/* 3-column body */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr 1fr', gap: 18, flex: 1, minHeight: 0 }}>
        {/* Palette + logo lockups */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <SheetBlock title="Logo · variações" palette={palette}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
              <LogoSlot bg={palette.surface} fg={palette.text}>{logo.symbol(palette.text)}</LogoSlot>
              <LogoSlot bg={palette.text} fg={palette.surface}>{logo.symbol(palette.surface)}</LogoSlot>
              <LogoSlot bg={palette.primary} fg={palette.onPrimary || '#fff'}>{logo.symbol(palette.onPrimary || '#fff')}</LogoSlot>
              <LogoSlot bg={palette.accentBg || palette.surface} fg={palette.accent}>{logo.symbol(palette.accent)}</LogoSlot>
            </div>
            <div style={{ marginTop: 10, padding: 12, background: palette.sunken, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ fontSize: 10, color: palette.muted, fontFamily: type.mono || 'monospace' }}>favicon · 16/32</div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <div style={{ width: 16, height: 16, borderRadius: 3, background: palette.text, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{logo.favicon}</div>
                <div style={{ width: 32, height: 32, borderRadius: 6, background: palette.text, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{logo.favicon32 || logo.favicon}</div>
              </div>
            </div>
          </SheetBlock>

          <SheetBlock title="Paleta" palette={palette}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
              {palette.swatches.map((s, i) => (
                <div key={i} style={{
                  height: 56, borderRadius: 8, background: s.hex, border: `1px solid ${palette.border}`,
                  padding: 6, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                }}>
                  <div style={{ fontSize: 9, fontWeight: 700, color: s.onBg, opacity: 0.85 }}>{s.name}</div>
                  <div style={{ fontSize: 8.5, fontFamily: type.mono || 'monospace', color: s.onBg, opacity: 0.75 }}>{s.hex}</div>
                </div>
              ))}
            </div>
            {palette.gradient && (
              <div style={{ marginTop: 8, height: 30, borderRadius: 8, background: palette.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Gradient · marketing only
              </div>
            )}
          </SheetBlock>
        </div>

        {/* Type */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <SheetBlock title="Tipografia" palette={palette}>
            <div style={{ fontFamily: type.display, fontSize: 38, fontWeight: type.displayWeight || 700, lineHeight: 1.05, color: palette.text, letterSpacing: type.displayTracking || '-0.02em' }}>{type.sample || 'Sua igreja, organizada.'}</div>
            <div style={{ fontFamily: type.body, fontSize: 13, color: palette.muted, marginTop: 4, fontFamily: type.mono }}>{type.displayName} · {type.displayWeight || 700}</div>

            <div style={{ marginTop: 14, fontFamily: type.body, fontSize: 14, fontWeight: 500, color: palette.text, lineHeight: 1.5, maxWidth: 320 }}>
              Organize voluntários, eventos e a comunicação da sua igreja num só lugar. Simples para todos os ministérios.
            </div>
            <div style={{ fontFamily: type.mono || 'monospace', fontSize: 11, color: palette.muted, marginTop: 6 }}>{type.bodyName} · 500</div>

            {type.mono && (
              <>
                <div style={{ fontFamily: type.mono, fontSize: 12, color: palette.text, marginTop: 14, fontVariantNumeric: 'tabular-nums' }}>
                  R$ 12.480,00 · 142 membros · 18:30
                </div>
                <div style={{ fontFamily: type.mono, fontSize: 11, color: palette.muted, marginTop: 2 }}>{type.monoName} · 500</div>
              </>
            )}
          </SheetBlock>

          <SheetBlock title="Movimento" palette={palette}>
            <div style={{ fontSize: 12.5, color: palette.text, lineHeight: 1.55 }}>{motion.desc}</div>
            <div style={{ marginTop: 8, padding: 10, background: palette.sunken, borderRadius: 8, fontSize: 11, color: palette.muted, fontFamily: type.mono || 'monospace' }}>
              ease: {motion.ease}<br/>
              dur:  {motion.dur}
            </div>
          </SheetBlock>
        </div>

        {/* Components */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <SheetBlock title="Componentes" palette={palette} flex>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{components.buttons}</div>
              <div>{components.input}</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{components.badges}</div>
              <div>{components.card}</div>
            </div>
          </SheetBlock>
        </div>
      </div>
    </div>
  );
}

function SheetBlock({ title, palette, children, flex }) {
  return (
    <div style={{
      padding: 14, borderRadius: 12, background: palette.surface,
      border: `1px solid ${palette.border}`, flex: flex ? 1 : 'initial', minHeight: 0,
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: palette.muted, marginBottom: 12 }}>{title}</div>
      <div style={{ flex: flex ? 1 : 'initial', display: 'flex', flexDirection: 'column' }}>{children}</div>
    </div>
  );
}

function LogoSlot({ bg, fg, children }) {
  return (
    <div style={{ aspectRatio: '1/1', borderRadius: 8, background: bg, color: fg, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }}>
      {children}
    </div>
  );
}

Object.assign(window, { BrandSheet, SheetBlock, LogoSlot });
