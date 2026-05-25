/* global React, ReactDOM, DesignCanvas, DCSection, DCArtboard, IOSDevice,
   MemberList, MemberDetailPending, MemberConfirmSheet, MemberDetailConfirmed,
   MemberDeclineSheet, MemberSubPicker, MemberSubPending, MemberConflictWarning,
   LeaderOverview, LeaderScheduleDetail, LeaderConflicts */

// =============================================================================
// DiChurch · Escalas · Design Canvas
// =============================================================================

function Phone({ children }) {
  return (
    <IOSDevice width={402} height={874}>
      {children}
    </IOSDevice>
  );
}

function App() {
  return (
    <DesignCanvas
      title="DiChurch · Escalas"
      subtitle="O fluxo central do produto. Mobile-first para membros, desktop para líderes. 8 telas de membro × 3 de líder, todas com estados reais."
    >
      <DCSection
        id="member"
        title="Visão · membro (mobile)"
        subtitle="Lucas Almeida — vocal principal. Recebe escala, decide presença, gerencia substituição. Toda interação em até 2 toques."
      >
        <DCArtboard id="m1" label="01 · Lista de escalas"          width={402} height={874}>
          <Phone><MemberList /></Phone>
        </DCArtboard>
        <DCArtboard id="m2" label="02 · Detalhe · pendente"        width={402} height={874}>
          <Phone><MemberDetailPending /></Phone>
        </DCArtboard>
        <DCArtboard id="m3" label="03 · Confirmar · bottom sheet"  width={402} height={874}>
          <Phone><MemberConfirmSheet /></Phone>
        </DCArtboard>
        <DCArtboard id="m4" label="04 · Detalhe · confirmado"      width={402} height={874}>
          <Phone><MemberDetailConfirmed /></Phone>
        </DCArtboard>
        <DCArtboard id="m5" label="05 · Recusar · com motivo"      width={402} height={874}>
          <Phone><MemberDeclineSheet /></Phone>
        </DCArtboard>
        <DCArtboard id="m6" label="06 · Sugerir substituto"        width={402} height={874}>
          <Phone><MemberSubPicker /></Phone>
        </DCArtboard>
        <DCArtboard id="m7" label="07 · Substituição pendente"     width={402} height={874}>
          <Phone><MemberSubPending /></Phone>
        </DCArtboard>
        <DCArtboard id="m8" label="08 · Conflito detectado"        width={402} height={874}>
          <Phone><MemberConflictWarning /></Phone>
        </DCArtboard>
      </DCSection>

      <DCSection
        id="leader"
        title="Visão · líder (desktop)"
        subtitle="Renata Ferreira — administradora. Vê tudo, resolve conflitos, garante que domingo aconteça. Layout amplo, dados densos, ações inline."
      >
        <DCArtboard id="l1" label="01 · Overview da semana"        width={1280} height={800}>
          <LeaderOverview />
        </DCArtboard>
        <DCArtboard id="l2" label="02 · Detalhe + sugestões"       width={1280} height={800}>
          <LeaderScheduleDetail />
        </DCArtboard>
        <DCArtboard id="l3" label="03 · Painel de conflitos"       width={1280} height={800}>
          <LeaderConflicts />
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
