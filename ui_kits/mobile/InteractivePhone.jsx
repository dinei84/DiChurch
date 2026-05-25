/* global React, MPhone, MFAB, MToast, MNotificationBanner, DEFAULT_NAV,
   MobileHome, ScheduleList, ScheduleDetail, ConfirmSheet, DeclineSheet, ConflictView,
   CommunicationList, ChannelThread, ReactionsSheet, ReplyThread, DMThread, AttachSheet,
   MembersList, MemberProfile, OnboardingWizard */

// =============================================================================
// Top-level interactive mobile prototype + side-by-side flat canvas
// =============================================================================

function InteractivePhone() {
  const [view, setView] = React.useState({ tab: 'home', stack: [] });
  const [sheet, setSheet] = React.useState(null);   // 'confirm' | 'decline' | 'reactions' | 'attach' | null
  const [toast, setToast] = React.useState(null);
  const [notif, setNotif] = React.useState(true);
  const [reaction, setReaction] = React.useState(false);

  const top = view.stack[view.stack.length - 1];
  const push = (screen) => setView(v => ({ ...v, stack: [...v.stack, screen] }));
  const pop  = () => setView(v => ({ ...v, stack: v.stack.slice(0, -1) }));
  const goTab = (tab) => setView({ tab, stack: [] });

  const showToast = (t) => {
    setToast(t);
    setTimeout(() => setToast(null), 2600);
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
    if (top.kind === 'onboarding')      { screen = <OnboardingWizard onBack={pop} onFinish={() => { pop(); showToast({ kind: 'success', message: 'Membro adicionado.' }); }} />; label = 'Adicionar membro'; }
  } else {
    if (view.tab === 'home')           { screen = <MobileHome onScheduleTap={() => push({ kind: 'schedule-detail' })} onMuralTap={() => goTab('communication')} />; label = 'Início'; }
    if (view.tab === 'schedules')      { screen = <ScheduleList onTap={() => push({ kind: 'schedule-detail' })} />; label = 'Suas escalas'; }
    if (view.tab === 'members')        { screen = <MembersList onMemberTap={(id) => push({ kind: 'profile', memberId: id })} onAdd={() => push({ kind: 'onboarding' })} />; label = 'Pessoas'; }
    if (view.tab === 'communication')  { screen = <CommunicationList onChannelTap={(id) => push(id.startsWith('dm_') ? { kind: 'dm', memberId: id.slice(3) } : { kind: 'channel', id })} />; label = 'Comunicação'; }
    if (view.tab === 'profile')        { screen = <MemberProfile onBack={() => {}} memberId="m1" />; label = 'Meu perfil'; }
  }

  const showNav = !top; // hide bottom nav on stacked screens

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: -8 }}>
        <span style={{ width: 8, height: 8, borderRadius: 999, background: '#DC2626' }} />
        <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--fg-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Protótipo navegável</span>
      </div>
      <MPhone
        label={label}
        withNav={showNav}
        navItems={DEFAULT_NAV.map(n => ({ ...n, badge: n.id === 'communication' ? 3 : n.id === 'schedules' ? 1 : undefined }))}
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
              onConfirm={() => { setSheet(null); pop(); showToast({ kind: 'success', message: 'Presença confirmada. Lucas foi avisado.', action: { label: 'Desfazer' } }); }}
            />
            <DeclineSheet
              open={sheet === 'decline'}
              onClose={() => setSheet(null)}
              onConfirm={() => { setSheet(null); pop(); showToast({ kind: 'info', message: 'Convite recusado. Rafael foi sugerido como substituto.' }); }}
            />
            <ReactionsSheet
              open={reaction}
              onClose={() => setReaction(false)}
              onAddReaction={() => { setReaction(false); showToast({ kind: 'success', message: 'Reação 👍 adicionada' }); }}
            />
          </>
        }
        toast={toast && <MToast {...toast} />}
      />
      {/* Controls */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 380 }}>
        <Pill label="Início" onClick={() => goTab('home')} active={view.tab === 'home' && !top} />
        <Pill label="Escalas" onClick={() => goTab('schedules')} active={view.tab === 'schedules' && !top} />
        <Pill label="Conflitos (líder)" onClick={() => push({ kind: 'conflict' })} />
        <Pill label="Onboarding novo membro" onClick={() => push({ kind: 'onboarding' })} />
        <Pill label="Reset" onClick={() => { setView({ tab: 'home', stack: [] }); setNotif(true); setSheet(null); }} />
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
