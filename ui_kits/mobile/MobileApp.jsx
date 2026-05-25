/* global React, MPhone, MFAB, MSheet, MEMBERS, MobileHome, ScheduleList, ScheduleDetail, ConfirmSheet, DeclineSheet, ConflictView, CommunicationList, ChannelThread, ReactionsSheet, ReplyThread, DMThread, MembersList, MemberProfile, OnboardingWizard, DEFAULT_NAV, DesignCanvas, DCSection, DCArtboard, InteractivePhone */

function MobileApp() {
  return (
    <DesignCanvas
      title="DiChurch · Mobile"
      subtitle="Protótipo navegável + todas as telas em paralelo. Clique nos chips abaixo do telefone interativo para pular entre fluxos."
    >
      {/* Interactive prototype */}
      <DCSection id="prototype" title="Protótipo interativo" subtitle="Toque no banner de notificação para iniciar o fluxo de confirmar presença.">
        <DCArtboard id="proto" label="Protótipo navegável" width={460} height={920}>
          <InteractivePhone />
        </DCArtboard>
      </DCSection>

      {/* Member flow */}
      <DCSection id="flow-member" title="Fluxo · membro" subtitle="Da notificação à confirmação de presença.">
        <DCArtboard id="m-home"        label="01 · Início · banner"   width={460} height={920}><FrameHome /></DCArtboard>
        <DCArtboard id="m-schedules"   label="02 · Suas escalas"      width={460} height={920}><FrameSchedules /></DCArtboard>
        <DCArtboard id="m-detail"      label="03 · Detalhe da escala" width={460} height={920}><FrameDetail /></DCArtboard>
        <DCArtboard id="m-confirm"     label="04 · Confirmar"         width={460} height={920}><FrameConfirm /></DCArtboard>
        <DCArtboard id="m-decline"     label="05 · Recusar + substituto" width={460} height={920}><FrameDecline /></DCArtboard>
      </DCSection>

      {/* Leader flow */}
      <DCSection id="flow-leader" title="Fluxo · líder" subtitle="Detecção e resolução de conflitos de escala.">
        <DCArtboard id="l-conflict" label="Conflitos detectados" width={460} height={920}><FrameConflict /></DCArtboard>
      </DCSection>

      {/* Communication */}
      <DCSection id="flow-comm" title="Comunicação" subtitle="Mural, canais por ministério, threads, reações, DMs.">
        <DCArtboard id="c-list"     label="Canais"             width={460} height={920}><FrameCommList /></DCArtboard>
        <DCArtboard id="c-channel"  label="# louvor · thread"  width={460} height={920}><FrameChannel /></DCArtboard>
        <DCArtboard id="c-reaction" label="Reações (long-press)" width={460} height={920}><FrameReaction /></DCArtboard>
        <DCArtboard id="c-reply"    label="Resposta em thread" width={460} height={920}><FrameReply /></DCArtboard>
        <DCArtboard id="c-dm"       label="Mensagem direta"    width={460} height={920}><FrameDM /></DCArtboard>
      </DCSection>

      {/* Members CRM */}
      <DCSection id="flow-members" title="Pessoas (mini-CRM)" subtitle="Lista, perfil expandido, onboarding em 3 passos.">
        <DCArtboard id="p-list"   label="Lista + busca"      width={460} height={920}><FrameMembers /></DCArtboard>
        <DCArtboard id="p-prof"   label="Perfil · engajamento" width={460} height={920}><FrameProfile tab="overview" /></DCArtboard>
        <DCArtboard id="p-prof-2" label="Perfil · timeline"  width={460} height={920}><FrameProfile tab="timeline" /></DCArtboard>
        <DCArtboard id="p-onb-1"  label="Onboarding · passo 1" width={460} height={920}><FrameOnboarding step={1} /></DCArtboard>
        <DCArtboard id="p-onb-2"  label="Onboarding · passo 2" width={460} height={920}><FrameOnboarding step={2} /></DCArtboard>
        <DCArtboard id="p-onb-3"  label="Onboarding · passo 3" width={460} height={920}><FrameOnboarding step={3} /></DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

// -----------------------------------------------------------------------------
// Frame helpers — wrap each screen in a phone with the right nav state
// -----------------------------------------------------------------------------
const nav = (active) => ({
  withNav: true,
  navItems: DEFAULT_NAV.map(n => ({ ...n, badge: n.id === 'communication' ? 3 : n.id === 'schedules' ? 1 : undefined })),
  navActive: active,
  onNavChange: () => {},
});

function FrameHome() {
  return <MPhone {...nav('home')}
    notification={<MNotificationBanner title="Você foi escalada" body="Lucas Almeida te convidou para vocal principal · domingo, 19h" />}
  ><MobileHome /></MPhone>;
}
function FrameSchedules() {
  return <MPhone {...nav('schedules')} fab={<MFAB icon="plus" />}><ScheduleList /></MPhone>;
}
function FrameDetail() {
  return <MPhone><ScheduleDetail /></MPhone>;
}
function FrameConfirm() {
  return <MPhone sheet={<ConfirmSheet open onClose={() => {}} />}><ScheduleDetail /></MPhone>;
}
function FrameDecline() {
  return <MPhone sheet={<DeclineSheet open onClose={() => {}} />}><ScheduleDetail /></MPhone>;
}
function FrameConflict() {
  return <MPhone><ConflictView /></MPhone>;
}
function FrameCommList() {
  return <MPhone {...nav('communication')}><CommunicationList /></MPhone>;
}
function FrameChannel() {
  return <MPhone><ChannelThread /></MPhone>;
}
function FrameReaction() {
  return <MPhone sheet={<ReactionsSheet open onClose={() => {}} />}><ChannelThread /></MPhone>;
}
function FrameReply() {
  return <MPhone><ReplyThread /></MPhone>;
}
function FrameDM() {
  return <MPhone><DMThread memberId="m9" /></MPhone>;
}
function FrameMembers() {
  return <MPhone {...nav('members')}><MembersList /></MPhone>;
}
function FrameProfile({ tab }) {
  return <MPhone><MemberProfile memberId="m1" initialTab={tab} /></MPhone>;
}
function FrameOnboarding({ step }) {
  return <MPhone><OnboardingWizard step={step} /></MPhone>;
}

Object.assign(window, { MobileApp });
