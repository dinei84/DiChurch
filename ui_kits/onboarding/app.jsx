/* global React, ReactDOM, Logo, StepSignup, StepChurch, StepMinistries, StepInvite, StepSuccess, Icon */
// =============================================================================
// DiChurch · Onboarding · App shell
// =============================================================================

const STEPS = [
  { id: 'signup',     Component: () => null }, // assigned below
  { id: 'church',     Component: () => null },
  { id: 'ministries', Component: () => null },
  { id: 'invite',     Component: () => null },
  { id: 'success',    Component: () => null },
];

const DEFAULT_STATE = {
  account: { email: '', password: '' },
  church:  { name: '', city: '', uf: 'SP', size: '50-150' },
  ministries: [],
  invites: [],
};

function useOnboarding() {
  // Persist to localStorage so refreshes don't lose progress
  const [state, setState] = React.useState(() => {
    try {
      const saved = localStorage.getItem('dichurch-onboarding');
      return saved ? JSON.parse(saved) : DEFAULT_STATE;
    } catch (e) { return DEFAULT_STATE; }
  });
  const [stepIdx, setStepIdx] = React.useState(() => {
    try { return parseInt(localStorage.getItem('dichurch-onboarding-step') || '0', 10); }
    catch (e) { return 0; }
  });

  React.useEffect(() => {
    try { localStorage.setItem('dichurch-onboarding', JSON.stringify(state)); } catch (e) {}
  }, [state]);
  React.useEffect(() => {
    try { localStorage.setItem('dichurch-onboarding-step', String(stepIdx)); } catch (e) {}
  }, [stepIdx]);

  const update = (patch) => setState(s => ({ ...s, ...patch }));
  const next   = () => setStepIdx(i => Math.min(STEPS.length - 1, i + 1));
  const prev   = () => setStepIdx(i => Math.max(0, i - 1));
  const reset  = () => { setState(DEFAULT_STATE); setStepIdx(0); };
  const jumpTo = (i) => setStepIdx(i);

  return { state, stepIdx, update, next, prev, reset, jumpTo };
}

function App() {
  const { state, stepIdx, update, next, prev, reset, jumpTo } = useOnboarding();
  const [helpOpen, setHelpOpen] = React.useState(false);

  // Forward keyboard navigation to the demo orchestrator when embedded in iframe.
  // ← / → switch DEMO SCENES, not wizard steps (wizard uses Continuar/Voltar).
  React.useEffect(() => {
    if (window.parent === window) return;
    const onKey = (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowRight') window.parent.postMessage({ type: 'demo:next' }, '*');
      if (e.key === 'ArrowLeft')  window.parent.postMessage({ type: 'demo:prev' }, '*');
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const stepId = STEPS[stepIdx].id;
  const isFinal = stepId === 'success';

  const renderStep = () => {
    switch (stepId) {
      case 'signup':     return <StepSignup     state={state} update={update} next={next} />;
      case 'church':     return <StepChurch     state={state} update={update} next={next} prev={prev} />;
      case 'ministries': return <StepMinistries state={state} update={update} next={next} prev={prev} />;
      case 'invite':     return <StepInvite     state={state} update={update} next={next} prev={prev} />;
      case 'success':    return <StepSuccess    state={state} />;
      default:           return null;
    }
  };

  return (
    <div className={`onb-app onb-${stepId}`}>
      {/* Top chrome — minimal */}
      {stepId !== 'signup' && (
        <header className="onb-topbar">
          <div className="onb-topbar-logo">
            <Logo size={28} />
            <span style={{ fontWeight: 700, color: 'var(--fg-strong)', letterSpacing: '-0.018em' }}>DiChurch</span>
          </div>
          <div style={{ flex: 1 }} />
          <button className="onb-help-btn" onClick={() => setHelpOpen(true)} aria-label="Ajuda">
            <Icon name="info" size={16} />
            <span>Ajuda</span>
          </button>
          <button className="onb-help-btn" onClick={() => { if (confirm('Recomeçar o onboarding? Os dados preenchidos serão perdidos.')) reset(); }}>
            <Icon name="close" size={16} />
            <span>Sair</span>
          </button>
        </header>
      )}

      <div className="onb-stage">
        <div key={stepIdx} className="onb-step-anim">
          {renderStep()}
        </div>
      </div>

      {/* Help drawer */}
      {helpOpen && <HelpDrawer stepId={stepId} onClose={() => setHelpOpen(false)} />}

      {/* Dev navigator (visible in tweaks mode) */}
      <DevNav stepIdx={stepIdx} jumpTo={jumpTo} reset={reset} />
    </div>
  );
}

const HELP_BY_STEP = {
  signup:     { title: 'Criando sua conta', body: 'Sua conta é pessoal. Depois você cria a igreja e convida outras pessoas — cada uma com sua própria conta. Login social é instantâneo.' },
  church:     { title: 'Configurando sua igreja', body: 'A URL pode ser trocada depois nas configurações. O tamanho aproximado serve apenas para sugerirmos ministérios — não impacta cobrança.' },
  ministries: { title: 'Sobre os ministérios', body: 'Ministérios são grupos de voluntários organizados por função. Cada um terá sua própria cor, escala e mural. Você pode criar ministérios personalizados.' },
  invite:     { title: 'Sobre os convites', body: 'Cada convidado recebe um e-mail com link de acesso. Líderes podem editar configurações dos seus ministérios; voluntários só veem suas próprias escalas.' },
};

function HelpDrawer({ stepId, onClose }) {
  const help = HELP_BY_STEP[stepId];
  if (!help) return null;
  return (
    <div className="scrim" style={{ position: 'fixed', zIndex: 100 }} onClick={onClose}>
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div style={{ fontSize: 'var(--fs-md)', fontWeight: 600, color: 'var(--fg-strong)' }}>Ajuda</div>
          <button onClick={onClose} className="btn btn-ghost btn-sm btn-icon-only" style={{ width: 28, height: 28 }} aria-label="Fechar">
            <Icon name="close" size={16} />
          </button>
        </div>
        <div className="drawer-body">
          <h3 style={{ fontSize: 'var(--fs-lg)', fontWeight: 600, marginBottom: 12 }}>{help.title}</h3>
          <p style={{ color: 'var(--fg-muted)', lineHeight: 1.6, fontSize: 'var(--fs-sm)' }}>{help.body}</p>

          <div style={{ marginTop: 24, padding: 16, background: 'var(--brand-primary-soft)', borderRadius: 'var(--radius-md)', display: 'flex', gap: 12 }}>
            <Icon name="message" size={18} color="var(--brand-primary-press)" />
            <div>
              <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--brand-primary-press)' }}>Precisa de ajuda agora?</div>
              <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--brand-primary-press)', opacity: 0.8, marginTop: 4, lineHeight: 1.5 }}>
                Fale com a gente em <strong>suporte@dichurch.app</strong> ou pelo chat (canto inferior direito).
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DevNav({ stepIdx, jumpTo, reset }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="onb-devnav">
      <button className="onb-devnav-toggle" onClick={() => setOpen(o => !o)} aria-label="Dev nav">
        <Icon name="settings" size={14} />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>DEMO · {stepIdx + 1}/5</span>
      </button>
      {open && (
        <div className="onb-devnav-panel">
          <div className="onb-devnav-label">Pular para</div>
          {STEPS.map((s, i) => (
            <button
              key={s.id}
              className="onb-devnav-step"
              data-active={i === stepIdx || undefined}
              onClick={() => { jumpTo(i); setOpen(false); }}
            >
              <span className="mono" style={{ fontSize: 10, color: 'var(--fg-muted)', width: 14 }}>{i + 1}</span>
              <span style={{ textTransform: 'capitalize' }}>{s.id}</span>
            </button>
          ))}
          <div className="onb-devnav-divider" />
          <button className="onb-devnav-step" onClick={() => { reset(); setOpen(false); }} style={{ color: 'var(--danger)' }}>
            <Icon name="trash" size={12} />
            <span>Recomeçar</span>
          </button>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
