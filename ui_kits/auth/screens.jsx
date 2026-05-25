/* global React, Icon */

// Logo glyph used across auth screens
function Logo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <rect x="2" y="2" width="44" height="44" rx="10" fill="#4F46E5"/>
      <path d="M14 13.5h11.2c6.4 0 11.3 4.6 11.3 10.5S31.6 34.5 25.2 34.5H14V13.5z" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round"/>
      <circle cx="35.5" cy="14" r="3" fill="#10B981"/>
    </svg>
  );
}

function AuthShell({ children, side = 'right', label }) {
  return (
    <div data-screen-label={`Auth · ${label}`} style={{
      width: 1120, height: 720, display: 'grid', gridTemplateColumns: '1fr 1fr',
      background: 'var(--bg-surface)', borderRadius: 22, overflow: 'hidden',
      border: '1px solid var(--border-subtle)',
      boxShadow: '0 24px 64px -16px rgba(15,23,42,0.18)',
    }}>
      {side === 'right' && <AuthHero />}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '64px 80px', background: 'var(--bg-surface)' }}>
        {children}
      </div>
      {side === 'left' && <AuthHero />}
    </div>
  );
}

function AuthHero() {
  return (
    <div style={{
      position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(135deg, #1F2A4E 0%, #4F46E5 70%, #818CF8 100%)',
      padding: 64, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      color: '#fff',
    }}>
      {/* decorative ring */}
      <div style={{ position: 'absolute', top: -120, right: -120, width: 400, height: 400, borderRadius: 999, background: 'radial-gradient(circle, rgba(200,165,82,0.3) 0%, transparent 60%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -160, left: -100, width: 360, height: 360, borderRadius: 999, background: 'radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 65%)', pointerEvents: 'none' }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, position: 'relative' }}>
        <Logo size={36} />
        <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em' }}>DiChurch</span>
      </div>

      <div style={{ position: 'relative', maxWidth: 360 }}>
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#F59E0B', marginBottom: 12 }}>O sistema da sua igreja</div>
        <h2 style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.15, color: '#fff' }}>Organização que acolhe.</h2>
        <p style={{ fontSize: 14, lineHeight: 1.55, opacity: 0.85, marginTop: 12 }}>
          Membros, escalas, eventos, comunicação e finanças num só lugar — projetado para que toda igreja consiga usar.
        </p>
      </div>

      <div style={{ position: 'relative', display: 'flex', gap: 18, fontSize: 12, opacity: 0.7 }}>
        <span>Multi-igreja</span><span>·</span>
        <span>Mobile first</span><span>·</span>
        <span>LGPD</span>
      </div>
    </div>
  );
}

function AuthInput({ label, type = 'text', placeholder, icon, error, defaultValue }) {
  const [focus, setFocus] = React.useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--fg-strong)' }}>{label}</label>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        height: 44, padding: '0 14px', borderRadius: 10,
        background: 'var(--bg-surface)',
        border: '1px solid ' + (error ? 'var(--danger)' : focus ? 'var(--brand-primary)' : 'var(--border-default)'),
        boxShadow: focus ? '0 0 0 3px rgba(59,107,245,0.25)' : 'none',
        transition: 'all 120ms cubic-bezier(0.2,0.8,0.2,1)',
      }}>
        {icon && <Icon name={icon} size={16} style={{ color: 'var(--fg-muted)' }} />}
        <input
          type={type} placeholder={placeholder} defaultValue={defaultValue}
          onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'inherit', fontSize: 14, color: 'var(--fg-default)' }}
        />
      </div>
      {error && <span style={{ fontSize: 12, color: 'var(--danger)' }}>{error}</span>}
    </div>
  );
}

function AuthBtn({ children, variant = 'primary', icon, iconLeft, onClick, style }) {
  const variants = {
    primary: { bg: '#4F46E5', color: '#fff', border: 'none' },
    secondary: { bg: 'var(--bg-surface)', color: 'var(--fg-strong)', border: '1px solid var(--border-default)' },
  };
  const v = variants[variant];
  return (
    <button onClick={onClick} style={{
      height: 44, width: '100%', padding: '0 18px',
      background: v.bg, color: v.color, border: v.border,
      borderRadius: 10, cursor: 'pointer',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      fontFamily: 'inherit', fontWeight: 600, fontSize: 14,
      ...style,
    }}>
      {iconLeft && <Icon name={iconLeft} size={16} />}
      {children}
      {icon && <Icon name={icon} size={16} />}
    </button>
  );
}

// ================================ SCREENS ================================

function LoginScreen() {
  return (
    <AuthShell label="Login">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 360 }}>
        <div>
          <div className="t-eyebrow">Bem-vinda de volta</div>
          <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--fg-strong)', marginTop: 6 }}>Entrar</h1>
          <p style={{ fontSize: 14, color: 'var(--fg-muted)', marginTop: 4 }}>Acesse o painel da sua igreja.</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <AuthInput label="E-mail" type="email" icon="message" defaultValue="renata@vidanova.org" />
          <AuthInput label="Senha"  type="password" icon="shield" placeholder="••••••••" />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: -4 }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: 'var(--fg-default)' }}>
              <input type="checkbox" defaultChecked style={{ accentColor: '#4F46E5' }} />
              Lembrar de mim
            </label>
            <a href="#" style={{ fontSize: 12.5, fontWeight: 600 }}>Esqueci a senha</a>
          </div>
        </div>

        <AuthBtn>Entrar</AuthBtn>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ flex: 1, height: 1, background: 'var(--border-subtle)' }} />
          <span style={{ fontSize: 11, color: 'var(--fg-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>ou</span>
          <div style={{ flex: 1, height: 1, background: 'var(--border-subtle)' }} />
        </div>

        <AuthBtn variant="secondary" iconLeft="globe">Continuar com Google</AuthBtn>

        <p style={{ fontSize: 13, color: 'var(--fg-muted)', textAlign: 'center', marginTop: 4 }}>
          Sua igreja ainda não usa DiChurch? <a href="#" style={{ fontWeight: 600 }}>Crie uma conta</a>
        </p>
      </div>
    </AuthShell>
  );
}

function SignupScreen() {
  return (
    <AuthShell label="Cadastro" side="left">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 360 }}>
        <div>
          <div className="t-eyebrow">14 dias grátis · sem cartão</div>
          <h1 style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--fg-strong)', marginTop: 6 }}>Criar conta da igreja</h1>
          <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', marginTop: 4 }}>Em 3 minutos sua igreja está pronta para usar.</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <AuthInput label="Nome da igreja" icon="home" placeholder="Igreja Vida Nova" />
          <AuthInput label="Seu nome"       icon="user" placeholder="Como gostaria de ser chamado" />
          <AuthInput label="E-mail"         icon="message" type="email" placeholder="você@email.com" />
          <AuthInput label="Senha"          icon="shield" type="password" placeholder="Mínimo 8 caracteres" />
        </div>

        <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 12.5, color: 'var(--fg-muted)', lineHeight: 1.45 }}>
          <input type="checkbox" defaultChecked style={{ accentColor: '#4F46E5', marginTop: 2 }} />
          <span>Concordo com os <a href="#" style={{ fontWeight: 600 }}>termos de uso</a> e a <a href="#" style={{ fontWeight: 600 }}>política de privacidade</a>.</span>
        </label>

        <AuthBtn icon="chevronR">Criar minha igreja</AuthBtn>

        <p style={{ fontSize: 13, color: 'var(--fg-muted)', textAlign: 'center' }}>
          Já tem uma conta? <a href="#" style={{ fontWeight: 600 }}>Entrar</a>
        </p>
      </div>
    </AuthShell>
  );
}

function OnboardingScreen() {
  const step = 2;
  return (
    <AuthShell label="Onboarding · etapa 2 de 3">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 380 }}>
        {/* Steps */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {[1, 2, 3].map(i => (
            <React.Fragment key={i}>
              <span style={{
                width: 28, height: 28, borderRadius: 999,
                background: i <= step ? '#4F46E5' : 'var(--bg-sunken)',
                color: i <= step ? '#fff' : 'var(--fg-muted)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 700,
              }}>{i < step ? <Icon name="check" size={14} /> : i}</span>
              {i < 3 && <span style={{ flex: 1, height: 2, background: i < step ? '#4F46E5' : 'var(--bg-sunken)', borderRadius: 1 }} />}
            </React.Fragment>
          ))}
        </div>

        <div>
          <div className="t-eyebrow">Etapa 2 de 3</div>
          <h1 style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--fg-strong)', marginTop: 6 }}>Quais ministérios sua igreja tem?</h1>
          <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', marginTop: 6 }}>Selecione os que se aplicam — você poderá criar outros depois.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[
            { label: 'Louvor',   icon: 'music', selected: true,  color: '#7C3AED' },
            { label: 'Kids',     icon: 'gift',  selected: true,  color: '#DB2777' },
            { label: 'Mídia',    icon: 'doc',   selected: true,  color: '#4F46E5' },
            { label: 'Ensino',   icon: 'book',  selected: false, color: '#0891B2' },
            { label: 'Jovens',   icon: 'users', selected: true,  color: '#16A364' },
            { label: 'Recepção', icon: 'home',  selected: false, color: '#D97706' },
          ].map(m => (
            <button key={m.label} style={{
              padding: 12, borderRadius: 12, textAlign: 'left',
              background: m.selected ? 'var(--brand-primary-soft)' : 'var(--bg-surface)',
              border: '1.5px solid ' + (m.selected ? 'var(--brand-primary)' : 'var(--border-subtle)'),
              cursor: 'pointer', fontFamily: 'inherit',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <span style={{ width: 30, height: 30, borderRadius: 8, background: m.color + '22', color: m.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={m.icon} size={15} />
              </span>
              <span style={{ flex: 1, fontSize: 13, fontWeight: 600, color: 'var(--fg-strong)' }}>{m.label}</span>
              {m.selected && <Icon name="check" size={14} style={{ color: 'var(--brand-primary)' }} />}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <AuthBtn variant="secondary" style={{ flex: 1 }} iconLeft="chevronL">Voltar</AuthBtn>
          <AuthBtn icon="chevronR" style={{ flex: 1 }}>Continuar</AuthBtn>
        </div>
      </div>
    </AuthShell>
  );
}

function ChurchSelectScreen() {
  const churches = [
    { id: 'c1', name: 'Igreja Vida Nova',     city: 'São Paulo · SP',        members: 142, role: 'Administradora', current: true,  color: 'linear-gradient(135deg,#4F46E5,#818CF8)' },
    { id: 'c2', name: 'Comunidade Aliança',   city: 'Campinas · SP',         members: 64,  role: 'Líder de Louvor', current: false, color: 'linear-gradient(135deg,#7C3AED,#A36BFF)' },
    { id: 'c3', name: 'Igreja Resgate',       city: 'São Bernardo · SP',     members: 38,  role: 'Visitante',       current: false, color: 'linear-gradient(135deg,#16A364,#34D399)' },
  ];
  return (
    <AuthShell label="Seleção de igreja">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 400 }}>
        <div>
          <div className="t-eyebrow">Sua conta</div>
          <h1 style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--fg-strong)', marginTop: 6 }}>Escolha uma igreja</h1>
          <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', marginTop: 6 }}>Você participa de 3 igrejas. Acesse a que precisa agora.</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {churches.map(c => (
            <button key={c.id} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: 14, borderRadius: 14, cursor: 'pointer', textAlign: 'left',
              background: c.current ? 'var(--brand-primary-soft)' : 'var(--bg-surface)',
              border: '1.5px solid ' + (c.current ? 'var(--brand-primary)' : 'var(--border-subtle)'),
              fontFamily: 'inherit',
            }}>
              <span style={{
                width: 44, height: 44, borderRadius: 12, background: c.color,
                color: '#fff', fontWeight: 700, fontSize: 16,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>{c.name.split(' ').slice(0,2).map(w => w[0]).join('').toUpperCase()}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg-strong)' }}>{c.name}</div>
                <div style={{ fontSize: 12, color: 'var(--fg-muted)' }}>{c.city} · {c.members} membros</div>
                <div style={{ fontSize: 11, color: 'var(--brand-primary)', fontWeight: 600, marginTop: 2 }}>{c.role}</div>
              </div>
              <Icon name="chevronR" size={16} style={{ color: 'var(--fg-muted)' }} />
            </button>
          ))}
        </div>

        <button style={{
          width: '100%', padding: 14, borderRadius: 12,
          background: 'transparent', border: '1.5px dashed var(--border-default)',
          color: 'var(--fg-muted)', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600, fontSize: 13,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          <Icon name="plus" size={16} /> Conectar a outra igreja
        </button>
      </div>
    </AuthShell>
  );
}

function AuthShowcase() {
  return (
    <div style={{
      padding: 32, display: 'flex', flexDirection: 'column', gap: 32,
      alignItems: 'center', background: 'var(--bg-canvas)', minHeight: '100vh',
    }}>
      <LoginScreen />
      <SignupScreen />
      <OnboardingScreen />
      <ChurchSelectScreen />
    </div>
  );
}

Object.assign(window, { AuthShowcase, LoginScreen, SignupScreen, OnboardingScreen, ChurchSelectScreen });
