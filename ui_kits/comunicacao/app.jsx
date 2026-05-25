/* global React, ReactDOM, DesignCanvas, DCSection, DCArtboard, IOSDevice,
   CMFeed, CMChannelLouvor, CMThread, CMDMList, CMDMChat, CMNotifications,
   CMDesktopChannel, CMDesktopCompose, CMDesktopInbox */

function Phone({ children }) {
  return <IOSDevice width={402} height={874}>{children}</IOSDevice>;
}

function App() {
  return (
    <DesignCanvas
      title="DiChurch · Comunicação"
      subtitle="Mural, canais por ministério, threads, DMs, notificações. Mobile-first para todo mundo, desktop para líderes e admins. Cada tela carrega contexto operacional — quem confirmou, quem pediu sub, qual escala aconteceu."
    >
      <DCSection
        id="mobile"
        title="Mobile · todo mundo"
        subtitle="Domingo de manhã, no sofá, antes do culto. Pegou o celular pra ver o que tem. 6 telas que cobrem 95% do uso real."
      >
        <DCArtboard id="cm-1" label="01 · Mural / feed"           width={402} height={874}>
          <Phone><CMFeed /></Phone>
        </DCArtboard>
        <DCArtboard id="cm-2" label="02 · Canal #louvor"          width={402} height={874}>
          <Phone><CMChannelLouvor /></Phone>
        </DCArtboard>
        <DCArtboard id="cm-3" label="03 · Thread aberta"          width={402} height={874}>
          <Phone><CMThread /></Phone>
        </DCArtboard>
        <DCArtboard id="cm-4" label="04 · DMs · lista"            width={402} height={874}>
          <Phone><CMDMList /></Phone>
        </DCArtboard>
        <DCArtboard id="cm-5" label="05 · DM · André"             width={402} height={874}>
          <Phone><CMDMChat /></Phone>
        </DCArtboard>
        <DCArtboard id="cm-6" label="06 · Notificações inbox"     width={402} height={874}>
          <Phone><CMNotifications /></Phone>
        </DCArtboard>
      </DCSection>

      <DCSection
        id="desktop"
        title="Desktop · líder + admin"
        subtitle="Notebook na mesa, comunicação que vira fluxo de trabalho. Slack-style mas com consciência da operação ministerial — escalas, eventos, conflitos no mesmo lugar."
      >
        <DCArtboard id="cm-d1" label="01 · Canal #louvor"         width={1280} height={800}>
          <CMDesktopChannel />
        </DCArtboard>
        <DCArtboard id="cm-d2" label="02 · Compor anúncio"        width={1280} height={800}>
          <CMDesktopCompose />
        </DCArtboard>
        <DCArtboard id="cm-d3" label="03 · Inbox (Linear-style)"  width={1280} height={800}>
          <CMDesktopInbox />
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
