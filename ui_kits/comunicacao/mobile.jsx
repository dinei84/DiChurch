/* global React, PEOPLE_C, CHANNELS, POSTS_GERAL, POSTS_LOUVOR, DM_LIST, DM_THREAD, NOTIFS, OPS_KIND, NOTIF_KIND, Icon, Button, IconButton, Badge, Tag, Avatar, AvatarStack */

// =============================================================================
// DiChurch · Comunicação · Mobile screens (402×874 inside iOS frame)
// =============================================================================

// ---------------- 01. Feed/Mural ----------------
function CMFeed() {
  return (
    <div className="cm-screen">
      <div style={{ height: 56 }} />

      <header className="cm-mobile-header">
        <div className="cm-mobile-header-row">
          <div className="cm-mobile-title-large">Mural</div>
          <button className="cm-mobile-header-icon" aria-label="buscar"><Icon name="search" size={16} /></button>
          <button className="cm-mobile-header-icon" aria-label="notificações" style={{ position: 'relative' }}>
            <Icon name="bell" size={16} />
            <span style={{ position: 'absolute', top: 4, right: 4, width: 8, height: 8, borderRadius: 999, background: 'var(--brand-warm)', boxShadow: '0 0 0 2px var(--bg-surface)' }} />
          </button>
        </div>
        <div className="cm-tabs">
          <button className="cm-tab" data-active="true">Todos</button>
          <button className="cm-tab">Meus ministérios <span className="dot"></span></button>
          <button className="cm-tab">Avisos importantes</button>
          <button className="cm-tab">Mencionados</button>
        </div>
      </header>

      <div className="cm-mobile-body">
        {POSTS_GERAL.map(p => p.kind === 'message' ? <PostCard key={p.id} post={p} /> : <OpsCard key={p.id} ops={p} />)}
      </div>

      <div className="cm-composer">
        <button className="cm-composer-icon" aria-label="anexar"><Icon name="plus" size={20} /></button>
        <div className="cm-composer-input">
          <span className="placeholder">Compartilhar com a família…</span>
        </div>
        <button className="cm-composer-icon" aria-label="emoji"><Icon name="smile" size={20} /></button>
      </div>
    </div>
  );
}

function PostCard({ post }) {
  const author = PEOPLE_C[post.author];
  return (
    <div className={`cm-post ${post.pinned ? 'cm-post-pinned' : ''}`}>
      {post.pinned && (
        <div className="cm-post-pinned-label">
          <Icon name="pin" size={11} strokeWidth={2} />
          Aviso fixado pela pastora
        </div>
      )}
      <div className="cm-post-head">
        <Avatar name={author.name} color={author.color} size="md" />
        <div className="cm-post-author">
          <div className="cm-post-name">{author.name}</div>
          <div className="cm-post-time">{post.time}</div>
        </div>
        <button className="cm-post-more" aria-label="ações"><Icon name="more" size={16} /></button>
      </div>
      <div className="cm-post-body" dangerouslySetInnerHTML={{ __html: formatBody(post.content) }} />
      {post.reactions && post.reactions.length > 0 && (
        <div className="cm-reactions">
          {post.reactions.map((r, i) => (
            <span key={i} className="cm-reaction" data-mine={r.mine || undefined}>
              <span className="cm-reaction-emoji">{r.emoji}</span>
              <span className="cm-reaction-count">{r.count}</span>
            </span>
          ))}
          <button className="cm-reaction-add" aria-label="reagir"><Icon name="plus" size={12} /></button>
        </div>
      )}
      {post.replies > 0 && (
        <div className="cm-post-footer">
          <span className="cm-post-footer-action">
            <Icon name="message" size={13} />
            <span>{post.replies} {post.replies === 1 ? 'resposta' : 'respostas'}</span>
          </span>
          <span style={{ flex: 1 }} />
          <span className="cm-post-footer-action">
            <span style={{ width: 4, height: 4, borderRadius: 999, background: 'var(--brand-mint)' }} />
            Última há 8 min
          </span>
        </div>
      )}
    </div>
  );
}

function OpsCard({ ops }) {
  const kind = OPS_KIND[ops.kindType] || OPS_KIND.schedule_confirmed;
  return (
    <div className={`cm-ops ${kind.color}`}>
      <span className="cm-ops-icon"><Icon name={kind.icon} size={16} strokeWidth={2.5} /></span>
      <div className="cm-ops-body">
        {ops.summary}
        <div className="cm-ops-time">{ops.time}</div>
      </div>
      {ops.href && <span className="cm-ops-link">Ver →</span>}
    </div>
  );
}

function formatBody(text) {
  // basic markdown: **bold** + @mention + escape HTML
  const safe = String(text)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/@(\w+)/g, '<span class="cm-mention">@$1</span>');
  return safe;
}

// ---------------- 02. Channel · Louvor ----------------
function CMChannelLouvor() {
  return (
    <div className="cm-screen">
      <div style={{ height: 56 }} />

      <header className="cm-mobile-header">
        <div className="cm-mobile-header-row">
          <button className="cm-mobile-header-icon" aria-label="voltar"><Icon name="arrowLeft" size={16} /></button>
          <div style={{ flex: 1 }}>
            <div className="cm-mobile-channel-title">
              <span style={{ color: 'var(--fg-muted)' }}>#</span> louvor
            </div>
            <div className="cm-mobile-channel-sub">18 membros · André é o líder</div>
          </div>
          <button className="cm-mobile-header-icon" aria-label="opções"><Icon name="more" size={16} /></button>
        </div>
      </header>

      <div className="cm-mobile-body">
        <div className="cm-stream-day">Hoje · 13 mai</div>

        {POSTS_LOUVOR.map(p => {
          if (p.kind === 'ops_summary') return <OpsCard key={p.id} ops={p} />;
          if (p.pinned) return <PinnedMsg key={p.id} post={p} />;
          return <SlackMsg key={p.id} post={p} />;
        })}

        <div className="cm-typing">
          <Avatar name={PEOPLE_C.pedro.name} color={PEOPLE_C.pedro.color} size="xs" />
          <div className="cm-typing-dots"><span /><span /><span /></div>
          <span>Pedro está digitando…</span>
        </div>
      </div>

      <div className="cm-composer">
        <button className="cm-composer-icon" aria-label="anexar"><Icon name="plus" size={20} /></button>
        <div className="cm-composer-input">
          <span className="placeholder">Mensagem em #louvor</span>
        </div>
        <button className="cm-composer-send" aria-label="enviar"><Icon name="arrowRight" size={16} strokeWidth={2.5} /></button>
      </div>
    </div>
  );
}

function PinnedMsg({ post }) {
  const author = PEOPLE_C[post.author];
  return (
    <div className="cm-post cm-post-pinned" style={{ marginBottom: 10 }}>
      <div className="cm-post-pinned-label">
        <Icon name="pin" size={11} strokeWidth={2} />
        Fixado · repertório da semana
      </div>
      <div className="cm-post-head">
        <Avatar name={author.name} color={author.color} size="md" />
        <div className="cm-post-author">
          <div className="cm-post-name">{author.name}</div>
          <div className="cm-post-time">{post.time}</div>
        </div>
      </div>
      <div className="cm-post-body" dangerouslySetInnerHTML={{ __html: formatBody(post.content) }} />
      {post.reactions && post.reactions.length > 0 && (
        <div className="cm-reactions">
          {post.reactions.map((r, i) => (
            <span key={i} className="cm-reaction" data-mine={r.mine || undefined}>
              <span className="cm-reaction-emoji">{r.emoji}</span>
              <span className="cm-reaction-count">{r.count}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function SlackMsg({ post }) {
  const author = PEOPLE_C[post.author];
  return (
    <div className="cm-msg">
      <Avatar name={author.name} color={author.color} size="md" />
      <div className="cm-msg-body">
        <div className="cm-msg-head">
          <span className="cm-msg-name">{author.name}</span>
          <span className="cm-msg-time">{post.time}</span>
        </div>
        <div className="cm-msg-text" dangerouslySetInnerHTML={{ __html: formatBody(post.content) }} />
        {post.reactions && post.reactions.length > 0 && (
          <div className="cm-reactions">
            {post.reactions.map((r, i) => (
              <span key={i} className="cm-reaction" data-mine={r.mine || undefined}>
                <span className="cm-reaction-emoji">{r.emoji}</span>
                <span className="cm-reaction-count">{r.count}</span>
              </span>
            ))}
            <button className="cm-reaction-add" aria-label="reagir"><Icon name="plus" size={12} /></button>
          </div>
        )}
        {post.replies > 0 && (
          <div className="cm-msg-actions">
            <span className="cm-msg-action">
              <Icon name="message" size={11} />
              {post.replies} {post.replies === 1 ? 'resposta' : 'respostas'} → abrir thread
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------- 03. Thread view ----------------
function CMThread() {
  const original = POSTS_LOUVOR[3]; // André's @Júlia message
  const julia = PEOPLE_C.julia;
  const andre = PEOPLE_C.andre;
  const carla = PEOPLE_C.carla;
  return (
    <div className="cm-screen">
      <div style={{ height: 56 }} />

      <header className="cm-mobile-header">
        <div className="cm-mobile-header-row">
          <button className="cm-mobile-header-icon" aria-label="voltar"><Icon name="arrowLeft" size={16} /></button>
          <div style={{ flex: 1 }}>
            <div className="cm-mobile-channel-title">Thread</div>
            <div className="cm-mobile-channel-sub">em <span style={{ color: 'var(--fg-default)', fontWeight: 600 }}>#louvor</span> · 2 respostas</div>
          </div>
          <button className="cm-mobile-header-icon" aria-label="ações"><Icon name="more" size={16} /></button>
        </div>
      </header>

      <div className="cm-mobile-body">
        <div className="cm-thread-banner">
          <Icon name="info" size={14} />
          Threads mantêm o canal limpo. Respostas aparecem só aqui.
        </div>

        <div className="cm-thread-original">
          <div className="cm-post-head">
            <Avatar name={andre.name} color={andre.color} size="md" />
            <div className="cm-post-author">
              <div className="cm-post-name">{andre.name}</div>
              <div className="cm-post-time">{original.time}</div>
            </div>
          </div>
          <div className="cm-post-body" dangerouslySetInnerHTML={{ __html: formatBody(original.content) }} />
          <div className="cm-reactions">
            <span className="cm-reaction"><span className="cm-reaction-emoji">👀</span><span className="cm-reaction-count">2</span></span>
            <button className="cm-reaction-add" aria-label="reagir"><Icon name="plus" size={12} /></button>
          </div>
        </div>

        <div className="cm-thread-replies">
          <div className="cm-thread-reply">
            <Avatar name={julia.name} color={julia.color} size="sm" />
            <div style={{ flex: 1 }}>
              <div className="cm-msg-head"><span className="cm-msg-name">{julia.name}</span><span className="cm-msg-time">há 12m</span></div>
              <div className="cm-msg-text">Consigo sim! 🎤 Já confirmei pelo app.</div>
              <div className="cm-reactions">
                <span className="cm-reaction" data-mine="true"><span className="cm-reaction-emoji">🎉</span><span className="cm-reaction-count">6</span></span>
                <span className="cm-reaction"><span className="cm-reaction-emoji">❤️</span><span className="cm-reaction-count">4</span></span>
              </div>
            </div>
          </div>

          <div className="cm-thread-reply">
            <Avatar name={carla.name} color={carla.color} size="sm" />
            <div style={{ flex: 1 }}>
              <div className="cm-msg-head"><span className="cm-msg-name">{carla.name}</span><span className="cm-msg-time">há 8m</span></div>
              <div className="cm-msg-text">Júlia 👏 quer que eu te passe a cifra de Lugar Secreto em D? Tô com ela aqui.</div>
            </div>
          </div>
        </div>

        <div className="cm-typing">
          <Avatar name={julia.name} color={julia.color} size="xs" />
          <div className="cm-typing-dots"><span /><span /><span /></div>
          <span>Júlia está digitando…</span>
        </div>
      </div>

      <div className="cm-composer">
        <div className="cm-composer-input" style={{ background: 'var(--brand-primary-soft)' }}>
          <Icon name="message" size={14} color="var(--brand-primary-press)" />
          <span style={{ flex: 1, color: 'var(--brand-primary-press)', fontWeight: 500 }}>Responder na thread…</span>
        </div>
        <button className="cm-composer-send" aria-label="enviar"><Icon name="arrowRight" size={16} strokeWidth={2.5} /></button>
      </div>
    </div>
  );
}

// ---------------- 04. DM List ----------------
function CMDMList() {
  return (
    <div className="cm-screen">
      <div style={{ height: 56 }} />

      <header className="cm-mobile-header">
        <div className="cm-mobile-header-row">
          <div className="cm-mobile-title-large">Mensagens</div>
          <button className="cm-mobile-header-icon" aria-label="nova mensagem"><Icon name="edit" size={16} /></button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10, padding: '8px 12px', background: 'var(--bg-sunken)', borderRadius: 999 }}>
          <Icon name="search" size={14} color="var(--fg-muted)" />
          <span style={{ flex: 1, color: 'var(--fg-muted)', fontSize: 14 }}>Buscar conversas</span>
        </div>
      </header>

      <div className="cm-mobile-body">
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--fg-muted)', padding: '4px 0 8px' }}>
          5 conversas recentes
        </div>
        {DM_LIST.map(dm => {
          const person = PEOPLE_C[dm.with];
          return (
            <div key={dm.id} className="cm-dm-row">
              <div style={{ position: 'relative' }}>
                <Avatar name={person.name} color={person.color} size="lg" />
                {dm.online && (
                  <span style={{ position: 'absolute', bottom: 0, right: 0, width: 14, height: 14, borderRadius: 999, background: 'var(--brand-mint)', border: '2.5px solid var(--bg-canvas)' }} />
                )}
              </div>
              <div className="cm-dm-info">
                <div className="cm-dm-head">
                  <span className="cm-dm-name">{person.name}</span>
                  <span className="cm-dm-time">{dm.time}</span>
                </div>
                <div className="cm-dm-head" style={{ marginTop: 2 }}>
                  <span className="cm-dm-last" style={dm.unread > 0 ? { color: 'var(--fg-strong)', fontWeight: 600 } : null}>{dm.lastMessage}</span>
                  {dm.unread > 0 && <span className="cm-dm-unread">{dm.unread}</span>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------- 05. DM Conversation ----------------
function CMDMChat() {
  const andre = PEOPLE_C.andre;
  return (
    <div className="cm-screen">
      <div style={{ height: 56 }} />

      <header className="cm-mobile-header">
        <div className="cm-mobile-header-row">
          <button className="cm-mobile-header-icon" aria-label="voltar"><Icon name="arrowLeft" size={16} /></button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
            <div style={{ position: 'relative' }}>
              <Avatar name={andre.name} color={andre.color} size="md" />
              <span style={{ position: 'absolute', bottom: 0, right: 0, width: 10, height: 10, borderRadius: 999, background: 'var(--brand-mint)', border: '2px solid var(--bg-canvas)' }} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="cm-mobile-channel-title">{andre.name}</div>
              <div className="cm-mobile-channel-sub">online · Líder · Louvor</div>
            </div>
          </div>
          <button className="cm-mobile-header-icon" aria-label="chamar"><Icon name="message" size={16} /></button>
        </div>
      </header>

      <div className="cm-mobile-body" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ alignSelf: 'center', fontSize: 10.5, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--fg-muted)', padding: '8px 0' }}>
          Hoje · 13 mai
        </div>

        {DM_THREAD.messages.map((m, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: m.from === 'lucas' ? 'flex-end' : 'flex-start' }}>
            <div className={`cm-bubble ${m.from === 'lucas' ? 'cm-bubble-self' : 'cm-bubble-other'}`}>
              {m.text}
            </div>
            <span className="cm-bubble-meta">{m.time}{m.from === 'lucas' && i === DM_THREAD.messages.length - 2 ? ' · lido' : ''}</span>
          </div>
        ))}

        <div className="cm-typing" style={{ alignSelf: 'flex-start', marginLeft: 0 }}>
          <div className="cm-typing-dots"><span /><span /><span /></div>
          <span>{andre.name.split(' ')[0]} digitando…</span>
        </div>
      </div>

      <div className="cm-composer">
        <button className="cm-composer-icon" aria-label="anexar"><Icon name="plus" size={20} /></button>
        <div className="cm-composer-input">
          <span className="placeholder">Mensagem para {andre.name.split(' ')[0]}…</span>
        </div>
        <button className="cm-composer-icon" aria-label="emoji"><Icon name="smile" size={20} /></button>
      </div>
    </div>
  );
}

// ---------------- 06. Notification Inbox ----------------
function CMNotifications() {
  const groups = [...new Set(NOTIFS.map(n => n.group))];
  return (
    <div className="cm-screen">
      <div style={{ height: 56 }} />

      <header className="cm-mobile-header">
        <div className="cm-mobile-header-row">
          <button className="cm-mobile-header-icon" aria-label="voltar"><Icon name="arrowLeft" size={16} /></button>
          <div className="cm-mobile-title-large" style={{ fontSize: 22 }}>Notificações</div>
          <button className="cm-mobile-header-icon" aria-label="opções"><Icon name="settings" size={16} /></button>
        </div>
        <div className="cm-tabs">
          <button className="cm-tab" data-active="true">Tudo <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, opacity: 0.8 }}>· 2</span></button>
          <button className="cm-tab">Não lidas</button>
          <button className="cm-tab">Menções</button>
          <button className="cm-tab">Escalas</button>
        </div>
      </header>

      <div className="cm-mobile-body">
        {groups.map(group => (
          <React.Fragment key={group}>
            <div className="cm-notif-group-head">{group}</div>
            {NOTIFS.filter(n => n.group === group).map(n => {
              const actor = n.actor === 'sistema' ? null : PEOPLE_C[n.actor];
              const kind = NOTIF_KIND[n.kind] || NOTIF_KIND.mention;
              return (
                <div key={n.id} className="cm-notif" data-unread={n.unread || undefined}>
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
                      {n.action === 'reply' && <button className="cm-notif-action"><Icon name="message" size={11} /> Responder</button>}
                      {n.action === 'view' && <button className="cm-notif-action">Abrir →</button>}
                    </div>
                  </div>
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, {
  CMFeed, CMChannelLouvor, CMThread, CMDMList, CMDMChat, CMNotifications,
  PostCard, OpsCard, formatBody,
});
