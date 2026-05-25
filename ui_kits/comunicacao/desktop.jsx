/* global React, PEOPLE_C, CHANNELS, POSTS_LOUVOR, NOTIFS, OPS_KIND, NOTIF_KIND, Icon, Button, IconButton, Badge, Tag, Chip, Avatar, AvatarStack, formatBody, SlackMsg, PinnedMsg, OpsCard */

// =============================================================================
// DiChurch · Comunicação · Desktop screens (1280×800)
// =============================================================================

function ChannelsSidebar({ active = 'louvor' }) {
  const publicChannels = CHANNELS.filter(c => c.type === 'public' || c.type === 'announcement');
  const ministries     = CHANNELS.filter(c => c.type === 'ministry');
  const privates       = CHANNELS.filter(c => c.type === 'private' || c.type === 'project');

  const Row = ({ ch }) => (
    <div className="cm-channel-row" data-active={active === ch.id || undefined}>
      <span className="cm-channel-prefix">{ch.type === 'announcement' ? <Icon name="bell" size={12} /> : ch.type === 'private' ? <Icon name="lock" size={12} /> : '#'}</span>
      <span className="cm-channel-name">{ch.name}</span>
      {ch.mention && <span className="badge mention">@</span>}
      {ch.unread > 0 && !ch.mention && <span className="badge">{ch.unread}</span>}
    </div>
  );

  return (
    <aside className="cm-desktop-channels">
      <div className="cm-desktop-workspace">
        <svg width="32" height="32" viewBox="0 0 48 48"><rect x="2" y="2" width="44" height="44" rx="10" fill="#fff" /><path d="M14 13.5h11.2c6.4 0 11.3 4.6 11.3 10.5S31.6 34.5 25.2 34.5H14V13.5z" fill="none" stroke="#0A0B14" strokeWidth="3.5" strokeLinejoin="round" /><circle cx="35.5" cy="14" r="3" fill="#10B981"/></svg>
        <div>
          <div className="cm-desktop-workspace-name">Vida Nova</div>
          <div className="cm-desktop-workspace-sub">vidanova · 142</div>
        </div>
      </div>

      <div style={{ padding: '4px 12px 12px' }}>
        <div style={{ height: 30, padding: '0 10px', borderRadius: 6, background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.55)', fontSize: 12 }}>
          <Icon name="search" size={12} />
          <span style={{ flex: 1 }}>Buscar</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, opacity: 0.7 }}>⌘K</span>
        </div>
      </div>

      <div className="cm-channels-section-label">Canais</div>
      {publicChannels.map(c => <Row key={c.id} ch={c} />)}

      <div className="cm-channels-section-label">Ministérios</div>
      {ministries.map(c => <Row key={c.id} ch={c} />)}

      <div className="cm-channels-section-label">Privados</div>
      {privates.map(c => <Row key={c.id} ch={c} />)}

      <div className="cm-channel-row" style={{ marginTop: 10, color: 'rgba(255,255,255,0.45)' }}>
        <Icon name="plus" size={12} />
        <span>Adicionar canal</span>
      </div>

      <div style={{ flex: 1 }} />
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', marginTop: 14, paddingTop: 12, display: 'flex', alignItems: 'center', gap: 10, padding: '12px 10px 0' }}>
        <div style={{ position: 'relative' }}>
          <Avatar name="Lucas Almeida" color="#7C3AED" size="sm" />
          <span style={{ position: 'absolute', bottom: 0, right: 0, width: 8, height: 8, borderRadius: 999, background: '#10B981', border: '2px solid #0A0B14' }} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: '#fff' }}>Lucas Almeida</div>
          <div style={{ fontSize: 10.5, color: 'rgba(255,255,255,0.5)' }}>online · Louvor</div>
        </div>
        <button style={{ color: 'rgba(255,255,255,0.45)', cursor: 'pointer', padding: 4 }}><Icon name="settings" size={14} /></button>
      </div>
    </aside>
  );
}

// ---------------- 01. Channel desktop (Slack-style) ----------------
function CMDesktopChannel() {
  return (
    <div className="cm-desktop">
      <ChannelsSidebar active="louvor" />

      <div className="cm-desktop-main">
        <header className="cm-desktop-header">
          <div>
            <div className="cm-desktop-channel-title"><span style={{ color: 'var(--fg-muted)' }}>#</span> louvor</div>
            <div style={{ fontSize: 11.5, color: 'var(--fg-muted)' }}>18 membros · André é o líder · Banda de domingo + ensaios</div>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <AvatarStack people={[PEOPLE_C.andre, PEOPLE_C.lucas, PEOPLE_C.felipe, PEOPLE_C.carla, PEOPLE_C.julia]} size="sm" max={4} />
            <Button variant="secondary" size="sm" iconLeft="pin">3 fixados</Button>
            <IconButton icon="search" label="buscar" size="sm" />
            <IconButton icon="settings" label="ajustes do canal" size="sm" />
          </div>
        </header>

        <div className="cm-desktop-content">
          <div className="cm-stream-day">Hoje · qua, 13 mai</div>

          {POSTS_LOUVOR.map(p => {
            if (p.kind === 'ops_summary') return <OpsCard key={p.id} ops={p} />;
            if (p.pinned) return <PinnedMsg key={p.id} post={p} />;
            return <SlackMsg key={p.id} post={p} />;
          })}

          <div className="cm-typing" style={{ alignSelf: 'flex-start' }}>
            <Avatar name={PEOPLE_C.pedro.name} color={PEOPLE_C.pedro.color} size="xs" />
            <div className="cm-typing-dots"><span /><span /><span /></div>
            <span>Pedro está digitando…</span>
          </div>
        </div>

        <div className="cm-desktop-composer">
          <textarea placeholder="Mensagem em #louvor" defaultValue="" />
          <div className="cm-desktop-composer-toolbar">
            <IconButton icon="edit"  label="formatar" size="sm" />
            <IconButton icon="plus"  label="anexo" size="sm" />
            <IconButton icon="smile" label="emoji" size="sm" />
            <IconButton icon="message" label="mencionar" size="sm" />
            <span style={{ flex: 1 }} />
            <span style={{ fontSize: 11, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)', marginRight: 8 }}>⌘↵ enviar</span>
            <Button variant="primary" size="sm" iconRight="arrowRight">Enviar</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- 02. Compose announcement panel ----------------
function CMDesktopCompose() {
  return (
    <div className="cm-desktop">
      <ChannelsSidebar active="avisos" />

      <div className="cm-desktop-main">
        <header className="cm-desktop-header">
          <div>
            <div className="cm-desktop-channel-title"><Icon name="bell" size={16} color="var(--brand-warm-hover)" /> avisos-igreja</div>
            <div style={{ fontSize: 11.5, color: 'var(--fg-muted)' }}>142 membros · Apenas líderes podem postar · Notificações automáticas</div>
          </div>
          <div style={{ flex: 1 }} />
          <Button variant="ghost" size="sm" iconLeft="close">Cancelar</Button>
          <Button variant="primary" size="sm" iconLeft="bell">Publicar para 142 pessoas</Button>
        </header>

        <div style={{ flex: 1, overflowY: 'auto', padding: '24px 24px' }}>
          <div style={{ maxWidth: 760, margin: '0 auto' }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-warm-hover)' }}>Novo aviso · público</div>
            <h1 style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.028em', marginTop: 4 }}>Compor anúncio</h1>
            <p style={{ fontSize: 14, color: 'var(--fg-muted)', marginTop: 6, lineHeight: 1.55 }}>O aviso vai para o canal selecionado + push + e-mail dos membros que ativaram notificações.</p>

            <div style={{ marginTop: 28, background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 14, padding: 20 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--fg-muted)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>Canal</label>
                  <div className="input" style={{ marginTop: 6, position: 'relative' }}>
                    <Icon name="bell" size={14} color="var(--brand-warm-hover)" />
                    <span style={{ flex: 1, color: 'var(--fg-strong)' }}>#avisos-igreja</span>
                    <Icon name="chevronDown" size={14} color="var(--fg-muted)" />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--fg-muted)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>Prioridade</label>
                  <div className="segmented" style={{ marginTop: 6 }}>
                    <button data-active>Importante</button>
                    <button>Normal</button>
                    <button>Urgente</button>
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--fg-muted)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>Agendamento</label>
                  <div className="input" style={{ marginTop: 6, position: 'relative' }}>
                    <Icon name="clock" size={14} color="var(--fg-muted)" />
                    <span style={{ flex: 1, color: 'var(--fg-strong)' }}>Publicar agora</span>
                    <Icon name="chevronDown" size={14} color="var(--fg-muted)" />
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 18 }}>
                <input
                  type="text"
                  defaultValue="Inscrições do retiro de famílias estão abertas"
                  style={{
                    width: '100%', padding: '8px 0',
                    border: 'none', outline: 'none',
                    fontFamily: 'var(--font-sans)', fontSize: 24, fontWeight: 700,
                    color: 'var(--fg-strong)', letterSpacing: '-0.018em',
                  }}
                />
                <div style={{ height: 1, background: 'var(--border-subtle)' }} />
                <textarea
                  rows={5}
                  style={{
                    width: '100%', padding: '12px 0', minHeight: 110,
                    border: 'none', outline: 'none', resize: 'none',
                    fontFamily: 'var(--font-sans)', fontSize: 15,
                    color: 'var(--fg-default)', lineHeight: 1.55,
                  }}
                  defaultValue="Pessoal, as inscrições para o retiro de famílias abriram hoje e vão até dia 25. Vagas limitadas — 60 famílias. Link de inscrição abaixo. Vale a pena, é um momento muito especial pra fortalecer relações de casa."
                />
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, paddingTop: 6, borderTop: '1px solid var(--border-subtle)' }}>
                  <IconButton icon="edit" label="formatar" size="sm" />
                  <IconButton icon="plus" label="anexar" size="sm" />
                  <IconButton icon="smile" label="emoji" size="sm" />
                  <span style={{ flex: 1 }} />
                  <span style={{ fontSize: 11, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)' }}>248 caracteres</span>
                </div>
              </div>
            </div>

            {/* Audience */}
            <div style={{ marginTop: 16, padding: 16, background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 14 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-strong)', marginBottom: 12 }}>Para quem</div>
              <div className="row row-tight" style={{ flexWrap: 'wrap', marginBottom: 12 }}>
                <Chip active leading="users">Todos os membros (142)</Chip>
                <Chip>Apenas líderes (6)</Chip>
                <Chip>Por ministério</Chip>
                <Chip leading="plus">Personalizar</Chip>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, background: 'var(--brand-primary-soft)', borderRadius: 10 }}>
                <Icon name="info" size={16} color="var(--brand-primary-press)" />
                <div style={{ fontSize: 12.5, color: 'var(--brand-primary-press)', lineHeight: 1.5 }}>
                  Vai chegar como <strong>push notification</strong> agora, <strong>e-mail</strong> para os 87 membros com e-mail confirmado, e ficar <strong>fixado no mural</strong> por 7 dias.
                </div>
              </div>
            </div>

            {/* Preview */}
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--fg-muted)', marginBottom: 10 }}>Preview no mural</div>
              <div style={{ maxWidth: 420 }}>
                <div className="cm-post cm-post-pinned">
                  <div className="cm-post-pinned-label">
                    <Icon name="pin" size={11} strokeWidth={2} />
                    Aviso fixado pela pastora
                  </div>
                  <div className="cm-post-head">
                    <Avatar name="Renata Ferreira" color="#4F46E5" size="md" />
                    <div className="cm-post-author">
                      <div className="cm-post-name">Renata Ferreira</div>
                      <div className="cm-post-time">agora</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--fg-strong)', marginBottom: 6 }}>Inscrições do retiro de famílias estão abertas</div>
                  <div className="cm-post-body" style={{ fontSize: 13.5 }}>Pessoal, as inscrições para o retiro de famílias abriram hoje e vão até dia 25. Vagas limitadas — 60 famílias.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- 03. Notification Center (desktop) ----------------
function CMDesktopInbox() {
  const groups = [...new Set(NOTIFS.map(n => n.group))];
  return (
    <div className="cm-desktop">
      <ChannelsSidebar active="" />

      <div className="cm-desktop-main">
        <header className="cm-desktop-header">
          <div className="cm-desktop-channel-title">
            <Icon name="bell" size={16} color="var(--brand-primary)" />
            Inbox
          </div>
          <span style={{ fontSize: 12, color: 'var(--fg-muted)' }}>2 não lidas · 5 mostradas</span>
          <div style={{ flex: 1 }} />
          <Button variant="ghost" size="sm" iconLeft="check">Marcar todas como lidas</Button>
          <IconButton icon="settings" label="preferências" size="sm" />
        </header>

        <div className="cm-inbox">
          <div className="cm-inbox-list">
            <div className="cm-inbox-list-tabs">
              <span className="cm-inbox-list-tab" data-active="true">Tudo</span>
              <span className="cm-inbox-list-tab">Não lidas <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--brand-primary)' }}>2</span></span>
              <span className="cm-inbox-list-tab">Menções</span>
              <span className="cm-inbox-list-tab">Escalas</span>
            </div>
            <div className="cm-inbox-list-content">
              {groups.map(group => (
                <React.Fragment key={group}>
                  <div className="cm-notif-group-head">{group}</div>
                  {NOTIFS.filter(n => n.group === group).map(n => {
                    const actor = n.actor === 'sistema' ? null : PEOPLE_C[n.actor];
                    const kind = NOTIF_KIND[n.kind] || NOTIF_KIND.mention;
                    return (
                      <div key={n.id} className="cm-notif" data-unread={n.unread || undefined} style={{ marginBottom: 6 }}>
                        <div className="cm-notif-icon">
                          {actor ? <Avatar name={actor.name} color={actor.color} size="md" /> : (
                            <span style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--neutral-200)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--fg-muted)' }}>
                              <Icon name="settings" size={16} />
                            </span>
                          )}
                          <span className="cm-notif-icon-mini" style={{ background: kind.color }}>
                            <Icon name={kind.icon} size={9} strokeWidth={2.5} />
                          </span>
                        </div>
                        <div className="cm-notif-body">
                          <div className="cm-notif-text">
                            <strong>{actor ? actor.name : 'DiChurch'}</strong> {n.verb} <strong>{n.context}</strong>
                          </div>
                          {n.preview && <div className="cm-notif-preview">{n.preview}</div>}
                          <div className="cm-notif-meta">
                            <span className="cm-notif-time">{n.time}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="cm-inbox-empty">
            <div style={{ textAlign: 'center', maxWidth: 360 }}>
              <div style={{ width: 64, height: 64, borderRadius: 16, background: 'var(--brand-primary-soft)', color: 'var(--brand-primary)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                <Icon name="mail" size={32} strokeWidth={1.5} />
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--fg-strong)', letterSpacing: '-0.018em' }}>Selecione uma notificação</div>
              <div style={{ fontSize: 13, color: 'var(--fg-muted)', marginTop: 6, lineHeight: 1.55 }}>Você lê aqui sem perder o contexto. ↑↓ navega, ↵ abre, E arquiva.</div>
              <div style={{ marginTop: 20, display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--fg-muted)' }}>
                <span className="kbd">↑</span>
                <span className="kbd">↓</span>
                <span style={{ marginLeft: 6 }}>navegar</span>
                <span className="kbd" style={{ marginLeft: 16 }}>↵</span>
                <span>abrir</span>
                <span className="kbd" style={{ marginLeft: 16 }}>E</span>
                <span>arquivar</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  CMDesktopChannel, CMDesktopCompose, CMDesktopInbox, ChannelsSidebar,
});
