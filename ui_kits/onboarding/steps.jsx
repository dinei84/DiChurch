/* global React, Icon, Button, Field, Input, Checkbox, Switch, Segmented, Badge, Tag, Chip, Avatar, AvatarStack, Card, Alert, Spinner, Progress, EmptyState, Divider, Kbd, avatarColor */

// =============================================================================
// DiChurch · Onboarding · Steps
// =============================================================================

// ---------------- STEP 1: SIGNUP ----------------
function StepSignup({ state, update, next }) {
  const [submitting, setSubmitting] = React.useState(false);
  const [showPw, setShowPw] = React.useState(false);
  const [pwFocus, setPwFocus] = React.useState(false);
  const [emailExists, setEmailExists] = React.useState(false);

  const { email = '', password = '' } = state.account;
  const validEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  const pwStrength = password.length === 0 ? 0
    : password.length < 6 ? 1
    : password.length < 8 ? 2
    : /\d/.test(password) && /[A-Z]/.test(password) ? 4 : 3;
  const canSubmit = validEmail && pwStrength >= 3 && !submitting && !emailExists;

  // Mock: if email contains "taken@", show error
  React.useEffect(() => {
    setEmailExists(email.includes('taken@'));
  }, [email]);

  const submit = (e) => {
    e && e.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); next(); }, 700);
  };

  const social = (provider) => {
    setSubmitting(true);
    update({ account: { ...state.account, email: provider === 'google' ? 'renata@vidanova.org' : 'renata@outlook.com', password: 'demo-social' } });
    setTimeout(() => { setSubmitting(false); next(); }, 600);
  };

  return (
    <div className="signup-split">
      <aside className="signup-aside">
        <div className="signup-logo-row">
          <Logo size={36} />
          <span className="signup-wordmark">DiChurch</span>
        </div>

        <div className="signup-aside-body">
          <h1 className="signup-display">Sua igreja, <em>organizada</em> em minutos.</h1>
          <p className="signup-display-sub">Reúne pessoas, escalas, eventos e comunicação num só lugar. Sem planilha, sem grupo perdido no WhatsApp.</p>

          <div className="signup-testimonial">
            <div className="signup-quote-mark">"</div>
            <p className="signup-quote">Reduzimos o tempo de organização das escalas em 70%. A equipe ficou mais leve.</p>
            <div className="signup-quote-author">
              <Avatar name="Joaquim Oliveira" color="#B79965" size="md" />
              <div>
                <div className="signup-quote-name">Joaquim Oliveira</div>
                <div className="signup-quote-role">Pastor · Comunidade Aliança · Campinas</div>
              </div>
            </div>
          </div>
        </div>

        <div className="signup-social-proof">
          <div className="signup-proof-item">
            <div className="signup-proof-num">142</div>
            <div className="signup-proof-label">igrejas</div>
          </div>
          <div className="signup-proof-divider" />
          <div className="signup-proof-item">
            <div className="signup-proof-num">6</div>
            <div className="signup-proof-label">estados</div>
          </div>
          <div className="signup-proof-divider" />
          <div className="signup-proof-item">
            <div className="signup-proof-num">4.8</div>
            <div className="signup-proof-label">avaliação</div>
          </div>
        </div>
      </aside>

      <main className="signup-form">
        <div className="signup-form-inner">
          <h2 className="signup-heading">Crie sua conta</h2>
          <p className="signup-subheading">Em 3 minutos sua igreja está pronta.</p>

          <div className="signup-social-buttons">
            <button className="btn btn-secondary btn-lg btn-full" onClick={() => social('google')} disabled={submitting}>
              <GoogleLogo />
              Continuar com Google
            </button>
            <button className="btn btn-secondary btn-lg btn-full" onClick={() => social('microsoft')} disabled={submitting}>
              <MicrosoftLogo />
              Continuar com Microsoft
            </button>
          </div>

          <div className="divider-label">ou com seu e-mail</div>

          <form onSubmit={submit} className="signup-fields">
            <Field label="E-mail" error={emailExists ? 'Já existe uma conta com esse e-mail.' : null}>
              <Input
                leadingIcon="mail"
                type="email"
                size="lg"
                placeholder="seu@email.com"
                value={email}
                error={emailExists}
                onChange={(e) => update({ account: { ...state.account, email: e.target.value } })}
              />
            </Field>

            <Field
              label="Senha"
              helper={pwFocus && password.length > 0 ? null : 'Mínimo 8 caracteres com 1 número e 1 maiúscula.'}
            >
              <div className={`input input-lg ${pwStrength >= 3 && password ? 'success' : ''}`}>
                <span className="icon-leading"><Icon name="lock" size={18} /></span>
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  placeholder="••••••••"
                  onFocus={() => setPwFocus(true)}
                  onBlur={() => setPwFocus(false)}
                  onChange={(e) => update({ account: { ...state.account, password: e.target.value } })}
                />
                <button type="button" onClick={() => setShowPw(s => !s)} style={{ color: 'var(--fg-muted)', display: 'inline-flex' }} aria-label="Mostrar senha">
                  <Icon name={showPw ? 'eyeOff' : 'eye'} size={18} />
                </button>
              </div>
              {pwFocus && password.length > 0 && (
                <PasswordStrength score={pwStrength} />
              )}
            </Field>

            <Button type="submit" size="lg" full disabled={!canSubmit} loading={submitting} iconRight={!submitting ? 'arrowRight' : null}>
              {submitting ? 'Criando sua conta' : 'Criar conta'}
            </Button>
          </form>

          <p className="signup-footer">
            Já tem conta? <a href="#login" className="signup-footer-link">Entrar</a>
          </p>

          <p className="signup-tos">
            Ao criar a conta, você concorda com os <a href="#tos">termos</a> e a <a href="#privacy">política de privacidade</a>.
          </p>
        </div>
      </main>
    </div>
  );
}

function PasswordStrength({ score }) {
  const labels = ['Muito fraca', 'Fraca', 'Razoável', 'Boa', 'Forte'];
  const colors = ['var(--neutral-300)', 'var(--danger)', 'var(--brand-warm)', 'var(--brand-mint)', 'var(--brand-mint)'];
  return (
    <div className="pw-strength">
      <div className="pw-bars">
        {[1,2,3,4].map(i => (
          <div key={i} className="pw-bar" style={{ background: i <= score ? colors[score] : 'var(--bg-sunken)' }} />
        ))}
      </div>
      <span className="pw-label" style={{ color: colors[score] }}>{labels[score]}</span>
    </div>
  );
}

function GoogleLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
  );
}

function MicrosoftLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#F25022" d="M2 2h10v10H2z"/><path fill="#7FBA00" d="M12 2h10v10H12z"/><path fill="#00A4EF" d="M2 12h10v10H2z"/><path fill="#FFB900" d="M12 12h10v10H12z"/></svg>
  );
}

function Logo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48"><rect x="2" y="2" width="44" height="44" rx="10" fill="var(--brand-primary)" /><path d="M14 13.5h11.2c6.4 0 11.3 4.6 11.3 10.5S31.6 34.5 25.2 34.5H14V13.5z" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round" /><circle cx="35.5" cy="14" r="3" fill="var(--brand-mint)"/></svg>
  );
}

// ---------------- STEP 2: CREATE CHURCH ----------------
function StepChurch({ state, update, next, prev }) {
  const { name = '', city = '', size = '50-150' } = state.church;
  const slug = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '').slice(0, 24);
  const [checking, setChecking] = React.useState(false);
  const [slugStatus, setSlugStatus] = React.useState(null); // 'available' | 'taken'

  // Mock: check slug availability with delay
  React.useEffect(() => {
    if (!slug || slug.length < 3) { setSlugStatus(null); return; }
    setChecking(true);
    const t = setTimeout(() => {
      setChecking(false);
      setSlugStatus(slug === 'igreja' || slug === 'demo' ? 'taken' : 'available');
    }, 500);
    return () => clearTimeout(t);
  }, [slug]);

  const canContinue = name.length >= 3 && city.length >= 2 && slugStatus === 'available';

  return (
    <StepCard
      step={1}
      total={4}
      eyebrow="Sua igreja"
      title="Vamos conhecer sua igreja."
      subtitle="Algumas informações pra personalizar tudo. Você pode mudar depois."
    >
      <div className="stack-lg">
        <Field label="Nome da igreja" required helper="Como aparecerá no app e nos convites">
          <Input
            size="lg"
            placeholder="Igreja Vida Nova"
            value={name}
            onChange={(e) => update({ church: { ...state.church, name: e.target.value } })}
            autoFocus
          />
        </Field>

        {slug && slug.length >= 3 && (
          <SlugCard slug={slug} checking={checking} status={slugStatus} />
        )}

        <div className="onb-grid-2">
          <Field label="Cidade" required>
            <Input
              size="lg"
              leadingIcon="home"
              placeholder="São Paulo"
              value={city}
              onChange={(e) => update({ church: { ...state.church, city: e.target.value } })}
            />
          </Field>
          <Field label="Estado" required>
            <div className="input input-lg" style={{ position: 'relative' }}>
              <select
                value={state.church.uf || 'SP'}
                onChange={(e) => update({ church: { ...state.church, uf: e.target.value } })}
                style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', appearance: 'none', font: 'inherit', color: 'inherit', cursor: 'pointer' }}
              >
                {['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'].map(uf => (
                  <option key={uf} value={uf}>{uf}</option>
                ))}
              </select>
              <span className="icon-trailing"><Icon name="chevronDown" size={18} /></span>
            </div>
          </Field>
        </div>

        <Field label="Tamanho aproximado" helper="Vamos sugerir ministérios e configurações baseadas no porte">
          <div className="onb-size-options">
            {[
              { v: 'pequena',  l: 'Pequena',  s: 'até 50' },
              { v: '50-150',   l: 'Média',    s: '50 a 150' },
              { v: '150-500',  l: 'Grande',   s: '150 a 500' },
              { v: '500+',     l: 'Mega',     s: '500+' },
            ].map(opt => (
              <button
                key={opt.v}
                type="button"
                className="onb-size-option"
                data-active={size === opt.v || undefined}
                onClick={() => update({ church: { ...state.church, size: opt.v } })}
              >
                <div className="onb-size-label">{opt.l}</div>
                <div className="onb-size-sub">{opt.s} pessoas</div>
              </button>
            ))}
          </div>
        </Field>
      </div>

      <StepActions onBack={prev} onNext={next} canContinue={canContinue} nextLabel="Continuar" />
    </StepCard>
  );
}

function SlugCard({ slug, checking, status }) {
  return (
    <div className="onb-slug-card">
      <div className="onb-slug-row">
        <span className="onb-slug-label">URL da sua igreja</span>
        {checking && <Spinner size="sm" />}
        {!checking && status === 'available' && <Badge variant="mint"><Icon name="check" size={11} strokeWidth={2.5} />Disponível</Badge>}
        {!checking && status === 'taken' && <Badge variant="danger">Indisponível</Badge>}
      </div>
      <div className="onb-slug-url">
        <span className="onb-slug-domain">dichurch.app/</span>
        <span className="onb-slug-value">{slug || '...'}</span>
      </div>
    </div>
  );
}

// ---------------- STEP 3: MINISTRIES ----------------
const MINISTRY_OPTIONS = [
  { id: 'louvor',   name: 'Louvor',   icon: 'music',    desc: 'Banda, vocal, operação de som',  suggestFor: ['pequena','50-150','150-500','500+'] },
  { id: 'recepcao', name: 'Recepção', icon: 'smile',    desc: 'Boas-vindas, encaminhamento',     suggestFor: ['50-150','150-500','500+'] },
  { id: 'ensino',   name: 'Ensino',   icon: 'book',     desc: 'EBD, círculos de estudo',         suggestFor: ['50-150','150-500','500+'] },
  { id: 'kids',     name: 'Kids',     icon: 'gift',     desc: 'Crianças 0-12 anos',              suggestFor: ['150-500','500+'] },
  { id: 'jovens',   name: 'Jovens',   icon: 'zap',      desc: 'Adolescentes e jovens adultos',   suggestFor: ['150-500','500+'] },
  { id: 'midia',    name: 'Mídia',    icon: 'externalLink', desc: 'Câmeras, transmissão, social', suggestFor: ['150-500','500+'] },
];

function StepMinistries({ state, update, next, prev }) {
  const churchSize = state.church.size || '50-150';
  const selected = state.ministries || [];

  // Pre-suggest on first render if user hasn't picked
  React.useEffect(() => {
    if (selected.length === 0) {
      const suggested = MINISTRY_OPTIONS.filter(m => m.suggestFor.includes(churchSize)).map(m => m.id);
      update({ ministries: suggested.slice(0, 3) });
    }
    // eslint-disable-next-line
  }, []);

  const toggle = (id) => {
    update({ ministries: selected.includes(id) ? selected.filter(m => m !== id) : [...selected, id] });
  };

  return (
    <StepCard
      step={2}
      total={4}
      eyebrow="Ministérios"
      title="Quais ministérios sua igreja tem?"
      subtitle="Já marcamos os mais comuns para o tamanho da sua igreja. Você pode adicionar ou remover quando quiser."
      wide
    >
      <div className="onb-ministry-grid">
        {MINISTRY_OPTIONS.map(m => (
          <MinistryCard
            key={m.id}
            ministry={m}
            selected={selected.includes(m.id)}
            suggested={m.suggestFor.includes(churchSize)}
            onToggle={() => toggle(m.id)}
          />
        ))}
      </div>

      <div className="onb-add-custom">
        <Icon name="plus" size={14} />
        <span>Adicionar um ministério personalizado</span>
      </div>

      {selected.length === 0 && (
        <Alert variant="info">
          Selecione pelo menos um ministério para continuar. Você pode pular se preferir configurar depois.
        </Alert>
      )}

      <StepActions onBack={prev} onNext={next} canContinue={selected.length > 0} nextLabel={`Continuar com ${selected.length} ministério${selected.length === 1 ? '' : 's'}`} secondaryAction={selected.length === 0 ? { label: 'Pular por enquanto', onClick: next } : null} />
    </StepCard>
  );
}

function MinistryCard({ ministry, selected, suggested, onToggle }) {
  return (
    <button
      type="button"
      className={`onb-ministry-card tag-${ministry.id}`}
      data-selected={selected || undefined}
      onClick={onToggle}
    >
      <div className="onb-ministry-icon">
        <Icon name={ministry.icon} size={22} />
      </div>
      <div className="onb-ministry-info">
        <div className="onb-ministry-head">
          <span className="onb-ministry-name">{ministry.name}</span>
          {suggested && !selected && <Badge variant="neutral" style={{ fontSize: 9, padding: '1px 6px' }}>sugerido</Badge>}
        </div>
        <div className="onb-ministry-desc">{ministry.desc}</div>
      </div>
      <span className={`onb-ministry-check ${selected ? 'selected' : ''}`}>
        {selected && <Icon name="check" size={14} strokeWidth={2.5} color="#fff" />}
      </span>
    </button>
  );
}

// ---------------- STEP 4: INVITES ----------------
function StepInvite({ state, update, next, prev }) {
  const [draft, setDraft] = React.useState('');
  const invites = state.invites || [];

  const addEmail = (rawEmail) => {
    const email = rawEmail.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return false;
    if (invites.find(i => i.email === email)) return false;
    update({ invites: [...invites, { email, role: 'lider' }] });
    return true;
  };

  const onKey = (e) => {
    if ((e.key === 'Enter' || e.key === ',' || e.key === ' ') && draft.trim()) {
      e.preventDefault();
      if (addEmail(draft)) setDraft('');
    } else if (e.key === 'Backspace' && draft === '' && invites.length > 0) {
      update({ invites: invites.slice(0, -1) });
    }
  };

  const onPaste = (e) => {
    const text = e.clipboardData.getData('text');
    if (text.includes(',') || text.includes(' ') || text.includes('\n')) {
      e.preventDefault();
      const emails = text.split(/[,\s\n]+/).filter(Boolean);
      let added = 0;
      emails.forEach(em => { if (addEmail(em)) added++; });
      if (added === 0) setDraft(text);
    }
  };

  const removeInvite = (email) => update({ invites: invites.filter(i => i.email !== email) });
  const setRole = (email, role) => update({ invites: invites.map(i => i.email === email ? { ...i, role } : i) });

  return (
    <StepCard
      step={3}
      total={4}
      eyebrow="Equipe"
      title="Convide quem cuida com você."
      subtitle="Adicione pastores, líderes de ministério ou voluntários. Cada um recebe um convite por e-mail."
    >
      <div className="stack-lg">
        <Field label="E-mails" helper="Pressione Enter, vírgula ou espaço entre cada e-mail">
          <div className="onb-invite-input">
            {invites.map(inv => (
              <Chip key={inv.email} removable onRemove={() => removeInvite(inv.email)}>
                {inv.email}
              </Chip>
            ))}
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={onKey}
              onPaste={onPaste}
              placeholder={invites.length === 0 ? 'pastor@vidanova.org, lider@vidanova.org' : ''}
              className="onb-invite-raw"
            />
          </div>
        </Field>

        {invites.length > 0 && (
          <div className="onb-roles">
            <div className="onb-roles-label">Função de cada um</div>
            {invites.map(inv => (
              <div key={inv.email} className="onb-role-row">
                <Avatar name={inv.email[0].toUpperCase() + (inv.email[1] || '').toUpperCase()} size="sm" />
                <div className="onb-role-email">{inv.email}</div>
                <div className="input input-sm" style={{ width: 160, position: 'relative' }}>
                  <select value={inv.role} onChange={(e) => setRole(inv.email, e.target.value)} style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', appearance: 'none', font: 'inherit', color: 'inherit', cursor: 'pointer' }}>
                    <option value="admin">Admin</option>
                    <option value="lider">Líder</option>
                    <option value="voluntario">Voluntário</option>
                  </select>
                  <Icon name="chevronDown" size={14} color="var(--fg-muted)" />
                </div>
              </div>
            ))}
          </div>
        )}

        <Alert variant="info" title="Defaults inteligentes">
          Cada convidado vira <strong>Líder</strong> por padrão — pode ver tudo e gerenciar os ministérios que você atribuir.
        </Alert>
      </div>

      <StepActions onBack={prev} onNext={next} canContinue nextLabel={invites.length > 0 ? `Enviar ${invites.length} convite${invites.length === 1 ? '' : 's'}` : 'Continuar'} secondaryAction={invites.length === 0 ? { label: 'Pular por enquanto', onClick: next } : null} />
    </StepCard>
  );
}

// ---------------- STEP 5: SUCCESS ----------------
function StepSuccess({ state }) {
  const ministryNames = (state.ministries || []).map(id => MINISTRY_OPTIONS.find(m => m.id === id)?.name).filter(Boolean);
  const inviteCount = (state.invites || []).length;

  return (
    <div className="onb-success">
      <div className="onb-success-mark">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="36" fill="var(--brand-mint-soft)" />
          <circle cx="40" cy="40" r="36" fill="none" stroke="var(--brand-mint)" strokeWidth="2" strokeDasharray="226" strokeDashoffset="0" className="onb-success-ring" />
          <path d="M28 41l9 9 16-19" stroke="var(--brand-mint)" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" className="onb-success-tick" />
        </svg>
      </div>

      <h1 className="onb-success-title">Sua igreja está pronta.</h1>
      <p className="onb-success-subtitle"><strong>{state.church.name}</strong> foi criada em <span className="mono">dichurch.app/{state.church.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g, '')}</span></p>

      <div className="onb-success-recap">
        <RecapRow icon="home"  label="Igreja"      value={state.church.name} />
        <RecapRow icon="users" label="Ministérios" value={ministryNames.length > 0 ? ministryNames.join(' · ') : 'Você adiciona depois'} />
        <RecapRow icon="mail"  label="Convites"    value={inviteCount > 0 ? `${inviteCount} enviado${inviteCount === 1 ? '' : 's'}` : 'Nenhum por enquanto'} />
      </div>

      <Button size="xl" iconRight="arrowRight" onClick={() => alert('→ Painel principal (próximo passo: construir Dashboard)')}>
        Abrir painel
      </Button>

      <div className="onb-success-next">
        <div className="onb-success-next-label">Próximos passos sugeridos</div>
        <div className="onb-success-next-grid">
          <NextItem icon="calendar" title="Crie sua primeira escala" desc="Domingo da semana que vem." />
          <NextItem icon="message"  title="Publique no mural" desc="Avise a equipe que o app está no ar." />
          <NextItem icon="upload"   title="Importe sua lista de membros" desc="CSV ou planilha do Excel." />
        </div>
      </div>
    </div>
  );
}

function RecapRow({ icon, label, value }) {
  return (
    <div className="onb-recap-row">
      <span className="onb-recap-icon"><Icon name={icon} size={16} /></span>
      <span className="onb-recap-label">{label}</span>
      <span className="onb-recap-value">{value}</span>
    </div>
  );
}

function NextItem({ icon, title, desc }) {
  return (
    <button className="onb-next-item">
      <span className="onb-next-icon"><Icon name={icon} size={18} /></span>
      <div>
        <div className="onb-next-title">{title}</div>
        <div className="onb-next-desc">{desc}</div>
      </div>
      <Icon name="chevronRight" size={16} color="var(--fg-muted)" style={{ marginLeft: 'auto' }} />
    </button>
  );
}

// ---------------- Shared step shell ----------------
function StepCard({ step, total, eyebrow, title, subtitle, children, wide }) {
  return (
    <div className={`onb-card ${wide ? 'onb-card-wide' : ''}`}>
      <div className="onb-card-head">
        <div className="onb-step-indicator">
          <span className="onb-step-pill">Passo {step} de {total}</span>
          <span className="onb-saved"><span className="onb-saved-dot" />Salvo automaticamente</span>
        </div>
        <Progress value={step / total * 100} variant="primary" />
      </div>

      <div className="onb-card-body">
        {eyebrow && <div className="onb-eyebrow">{eyebrow}</div>}
        <h1 className="onb-title">{title}</h1>
        {subtitle && <p className="onb-subtitle">{subtitle}</p>}

        <div className="onb-content">{children}</div>
      </div>
    </div>
  );
}

function StepActions({ onBack, onNext, canContinue, nextLabel = 'Continuar', secondaryAction }) {
  const onKey = React.useCallback((e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && canContinue) {
      onNext();
    }
  }, [canContinue, onNext]);
  React.useEffect(() => {
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onKey]);

  return (
    <div className="onb-actions">
      {onBack && (
        <Button variant="ghost" iconLeft="arrowLeft" onClick={onBack}>Voltar</Button>
      )}
      <div style={{ flex: 1 }} />
      {secondaryAction && (
        <Button variant="ghost" onClick={secondaryAction.onClick}>{secondaryAction.label}</Button>
      )}
      <Button size="lg" iconRight="arrowRight" onClick={onNext} disabled={!canContinue} kbd="⌘↵">
        {nextLabel}
      </Button>
    </div>
  );
}

Object.assign(window, {
  StepSignup, StepChurch, StepMinistries, StepInvite, StepSuccess,
  Logo, MINISTRY_OPTIONS,
});
