/* global React, MPhone, MFAB, MToast, MNotificationBanner, DEFAULT_NAV,
   MobileHome, ScheduleList, ScheduleDetail, ConfirmSheet, DeclineSheet, ConflictView,
   CommunicationList, ChannelThread, ReactionsSheet, ReplyThread, DMThread, AttachSheet,
   MembersList, MemberProfile, OnboardingWizard */

// =============================================================================
// Top-level interactive mobile prototype + side-by-side flat canvas
// =============================================================================

// Carrega dados de membros salvos se existirem no localStorage
const savedMembers = localStorage.getItem('dichurch:demo:members');
if (savedMembers) {
  try {
    const parsed = JSON.parse(savedMembers);
    if (Array.isArray(parsed) && parsed.length > 0) {
      MEMBERS.length = 0;
      MEMBERS.push(...parsed);
    }
  } catch (e) {
    console.error("Erro ao carregar membros do cache local:", e);
  }
}

function InteractivePhone() {
  const [view, setView] = React.useState({ tab: 'home', stack: [] });
  const [sheet, setSheet] = React.useState(null);   // 'confirm' | 'decline' | 'reactions' | 'attach' | 'developer' | null
  const [toast, setToast] = React.useState(null);
  const [notif, setNotif] = React.useState(true);
  const [reaction, setReaction] = React.useState(false);
  
  // Estado persistente da escala para a demonstração
  const [scheduleStatus, setScheduleStatus] = React.useState(() => {
    return localStorage.getItem('dichurch:demo:scheduleStatus') || 'pending';
  });

  // Expõe variáveis globais para re-renderização descendente
  window.demoScheduleStatus = scheduleStatus;
  window.updateDemoScheduleStatus = (status) => {
    localStorage.setItem('dichurch:demo:scheduleStatus', status);
    setScheduleStatus(status);
  };

  const top = view.stack[view.stack.length - 1];
  const push = (screen) => setView(v => ({ ...v, stack: [...v.stack, screen] }));
  const pop  = () => setView(v => ({ ...v, stack: v.stack.slice(0, -1) }));
  const goTab = (tab) => setView({ tab, stack: [] });

  const showToast = (t) => {
    setToast(t);
    setTimeout(() => setToast(null), 2800);
  };

  const handleResetDemo = () => {
    localStorage.removeItem('dichurch:demo:scheduleStatus');
    localStorage.removeItem('dichurch:demo:members');
    showToast({ kind: 'info', message: 'Dados da demonstração resetados. Recarregando...' });
    setTimeout(() => {
      window.location.reload();
    }, 1200);
  };

  // ----- render current screen -----
  let screen, label;
  if (top) {
    if (top.kind === 'schedule-detail') { screen = <ScheduleDetail onBack={pop} onConfirm={() => setSheet('confirm')} onDecline={() => setSheet('decline')} />; label = 'Detalhe da escala'; }
    if (top.kind === 'conflict')        { screen = <ConflictView onBack={pop} />; label = 'Resolver conflitos'; }
    if (top.kind === 'channel')         { screen = <ChannelThread onBack={pop} onLongPress={() => setReaction(true)} onOpenThread={() => push({ kind: 'thread' })} />; label = '# louvor'; }
    if (top.kind === 'thread')          { screen = <ReplyThread onBack={pop} />; label = 'Thread'; }
    if (top.kind === 'dm')              { screen = <DMThread onBack={pop} memberId={top.memberId} />; label = 'Conversa direta'; }
    if (top.kind === 'profile')         { screen = <MemberProfile onBack={pop} memberId={top.memberId} />; label = 'Perfil'; }
    if (top.kind === 'onboarding')      { 
      screen = (
        <OnboardingWizard 
          onBack={pop} 
          onFinish={(newMemberData) => { 
            pop(); 
            const id = 'm' + (MEMBERS.length + 1);
            const newMember = {
              id,
              name: newMemberData.name || 'Nova Pessoa',
              role: newMemberData.tags.join(', ') || 'Voluntário',
              ministry: newMemberData.ministry || 'Geral',
              phone: newMemberData.phone || '(11) 99999-9999',
              email: newMemberData.email || 'contato@email.com',
              status: newMemberData.invite ? 'pending' : 'active',
              birthday: '25 de mai.',
              joined: new Date().toISOString().split('T')[0],
              color: '#4F46E5',
            };
            MEMBERS.push(newMember);
            localStorage.setItem('dichurch:demo:members', JSON.stringify(MEMBERS));
            showToast({ kind: 'success', message: 'Membro adicionado com sucesso.' }); 
          }} 
        />
      ); 
      label = 'Adicionar membro'; 
    }
  } else {
    if (view.tab === 'home')           { screen = <MobileHome onScheduleTap={() => push({ kind: 'schedule-detail' })} onMuralTap={() => goTab('communication')} />; label = 'Início'; }
    if (view.tab === 'schedules')      { screen = <ScheduleList onTap={() => push({ kind: 'schedule-detail' })} />; label = 'Suas escalas'; }
    if (view.tab === 'members')        { screen = <MembersList onMemberTap={(id) => push({ kind: 'profile', memberId: id })} onAdd={() => push({ kind: 'onboarding' })} />; label = 'Pessoas'; }
    if (view.tab === 'communication')  { screen = <CommunicationList onChannelTap={(id) => push(id.startsWith('dm_') ? { kind: 'dm', memberId: id.slice(3) } : { kind: 'channel', id })} />; label = 'Comunicação'; }
    if (view.tab === 'profile')        { screen = <MemberProfile onBack={() => {}} memberId="m1" />; label = 'Meu perfil'; }
  }

  const showNav = !top; // hide bottom nav on stacked screens
  const isStandalone = window.isStandaloneMobile;

  const phoneApp = (
    <MPhone
      label={isStandalone ? undefined : label}
      withNav={showNav}
      navItems={DEFAULT_NAV.map(n => ({ ...n, badge: n.id === 'communication' ? 3 : n.id === 'schedules' ? (scheduleStatus === 'pending' ? 1 : undefined) : undefined }))}
      navActive={view.tab}
      onNavChange={goTab}
      fab={view.tab === 'schedules' && !top && <MFAB icon="plus" />}
      notification={notif && view.tab === 'home' && !top && (
        <MNotificationBanner
          title="Você foi escalada"
          body="Lucas Almeida te convidou para vocal principal · domingo, 19h"
          onTap={() => { setNotif(false); push({ kind: 'schedule-detail' }); }}
        />
      )}
      sheet={
        <>
          <ConfirmSheet
            open={sheet === 'confirm'}
            onClose={() => setSheet(null)}
            onConfirm={() => { 
              setSheet(null); 
              updateScheduleStatus('confirmed');
              showToast({ kind: 'success', message: 'Presença confirmada. Lucas foi avisado.', action: { label: 'Desfazer', onClick: () => updateScheduleStatus('pending') } }); 
            }}
          />
          <DeclineSheet
            open={sheet === 'decline'}
            onClose={() => setSheet(null)}
            onConfirm={() => { 
              setSheet(null); 
              updateScheduleStatus('declined');
              showToast({ kind: 'info', message: 'Convite recusado. Rafael foi sugerido como substituto.', action: { label: 'Desfazer', onClick: () => updateScheduleStatus('pending') } }); 
            }}
          />
          <ReactionsSheet
            open={reaction}
            onClose={() => setReaction(false)}
            onAddReaction={() => { setReaction(false); showToast({ kind: 'success', message: 'Reação 👍 adicionada' }); }}
          />
          {/* Menu de Desenvolvedor para a Demonstração */}
          <MSheet
            open={sheet === 'developer'}
            onClose={() => setSheet(null)}
            title="🛠️ Painel da Demonstração"
            footer={<MBtn variant="secondary" style={{ width: '100%' }} onClick={() => setSheet(null)}>Fechar Painel</MBtn>}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginBottom: 4 }}>Simule ações em tempo real para impressionar os clientes na apresentação:</div>
              <MBtn variant="soft" icon="bell" onClick={() => { setSheet(null); goTab('home'); setNotif(true); showToast({ kind: 'success', message: 'Notificação simulada na Home.' }); }}>
                Simular Notificação de Escala
              </MBtn>
              <MBtn variant="soft" icon="message" onClick={() => { setSheet(null); showToast({ kind: 'info', message: 'Simulando webhook: Lucas confirmou presença via WhatsApp Bot.' }); }}>
                Simular Confirmação via WhatsApp
              </MBtn>
              <MBtn variant="dangerSoft" icon="trash" onClick={() => { setSheet(null); handleResetDemo(); }}>
                Resetar Dados (Limpar Cache)
              </MBtn>
            </div>
          </MSheet>
        </>
      }
      toast={toast && <MToast {...toast} />}
    >
      {screen}
    </MPhone>
  );

  if (isStandalone) {
    return (
      <div style={{ width: '100%', height: '100%', position: 'relative' }}>
        {phoneApp}
        
        {/* Botão flutuante de Engrenagem discreto no PWA para abrir o menu do apresentador */}
        <button 
          onClick={() => setSheet('developer')} 
          style={{
            position: 'fixed',
            right: 12,
            top: 'calc(env(safe-area-inset-top, 24px) + 8px)',
            width: 32,
            height: 32,
            borderRadius: 999,
            background: 'rgba(255, 255, 255, 0.45)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(15,23,42,0.08)',
            color: 'var(--fg-muted)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 9999,
            boxShadow: 'var(--shadow-xs)'
          }}
          aria-label="Developer settings"
        >
          ⚙️
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: -8 }}>
        <span style={{ width: 8, height: 8, borderRadius: 999, background: '#DC2626' }} />
        <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--fg-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Protótipo navegável</span>
      </div>
      {phoneApp}
      {/* Controls */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 380 }}>
        <Pill label="Início" onClick={() => goTab('home')} active={view.tab === 'home' && !top} />
        <Pill label="Escalas" onClick={() => goTab('schedules')} active={view.tab === 'schedules' && !top} />
        <Pill label="Conflitos (líder)" onClick={() => push({ kind: 'conflict' })} />
        <Pill label="Onboarding novo membro" onClick={() => push({ kind: 'onboarding' })} />
        <Pill label="Menu Demo" onClick={() => setSheet('developer')} />
        <Pill label="Reset Geral" onClick={handleResetDemo} />
      </div>
    </div>
  );
}

function Pill({ label, onClick, active }) {
  return (
    <button onClick={onClick} style={{
      padding: '6px 12px', borderRadius: 999,
      background: active ? 'var(--brand-primary)' : 'var(--bg-surface)',
      color: active ? '#fff' : 'var(--fg-default)',
      border: '1px solid ' + (active ? 'var(--brand-primary)' : 'var(--border-subtle)'),
      fontFamily: 'inherit', fontSize: 12, fontWeight: 600,
      cursor: 'pointer',
    }}>{label}</button>
  );
}

Object.assign(window, { InteractivePhone });
