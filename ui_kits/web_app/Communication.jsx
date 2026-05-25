/* global React, Icon, Card, Avatar, AvatarStack, Badge, Button, IconButton, Input, MEMBERS, ANNOUNCEMENTS, MINISTRY_TONE */

function CommunicationPage({ state = 'normal' }) {
  const [thread, setThread] = React.useState('mural');
  const [composer, setComposer] = React.useState(false);
  const [extraAnnouncements, setExtraAnnouncements] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem('dichurch:announcements:extra') || '[]'); }
    catch (e) { return []; }
  });
  const announcements = [...extraAnnouncements, ...ANNOUNCEMENTS];
  const publishAnnouncement = (announcement) => {
    const next = [announcement, ...extraAnnouncements];
    setExtraAnnouncements(next);
    try { localStorage.setItem('dichurch:announcements:extra', JSON.stringify(next)); } catch (e) {}
    setComposer(false);
    setThread('mural');
  };
  return (
    <div style={{ display: 'flex', height: '100%', minHeight: 0 }}>
      {/* Channel list */}
      <ChannelList active={thread} onSelect={setThread} />

      {/* Thread */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        {thread === 'mural'    && <MuralThread state={state} announcements={announcements} onNew={() => setComposer(true)} />}
        {thread === 'lideres'  && <DMThread title="Líderes" subtitle="Grupo restrito · 6 membros" icon="shield" iconColor="var(--brand-primary)" />}
        {thread === 'louvor'   && <MinistryChannelThread channel="louvor" />}
        {thread === 'kids'     && <MinistryChannelThread channel="kids" />}
        {thread === 'midia'    && <MinistryChannelThread channel="midia" />}
        {thread === 'jovens'   && <MinistryChannelThread channel="jovens" />}
        {thread.startsWith('dm_') && <DMThread title={MEMBERS.find(m => m.id === thread.slice(3))?.name} subtitle="Conversa direta" personal />}
      </div>

      {composer && <NewAnnouncementModal onClose={() => setComposer(false)} onPublish={publishAnnouncement} />}
    </div>
  );
}

// ---------------- Channel list (left rail) ----------------
function ChannelList({ active, onSelect }) {
  return (
    <div style={{
      width: 280, flexShrink: 0,
      borderRight: '1px solid var(--border-subtle)',
      background: 'var(--bg-surface)',
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{ padding: 16, borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 8 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, color: 'var(--fg-strong)', flex: 1 }}>Comunicação</h2>
        <IconButton icon="plus" size="sm" />
      </div>
      <div style={{ padding: 12, borderBottom: '1px solid var(--border-subtle)' }}>
        <Input icon="search" placeholder="Buscar conversas…" size="sm" />
      </div>
      <div style={{ padding: 8, overflow: 'auto', flex: 1 }}>
        <div className="t-eyebrow" style={{ padding: '8px 8px 4px' }}>Avisos</div>
        <Item id="mural" icon="pin" label="Mural geral"   subtitle="Renata · 5 min" badge="3" active={active === 'mural'} onClick={() => onSelect('mural')} priority="alta" />
        <Item id="lideres" icon="shield" label="Líderes" subtitle="André · 1 h" active={active === 'lideres'} onClick={() => onSelect('lideres')} />

        <div className="t-eyebrow" style={{ padding: '12px 8px 4px' }}>Canais de ministério</div>
        <Item id="louvor" tone="louvor" label="# louvor"  subtitle="Lucas · agora"     badge="2" active={active === 'louvor'} onClick={() => onSelect('louvor')} />
        <Item id="kids"   tone="kids"   label="# kids"    subtitle="Mariana · 30 min"           active={active === 'kids'}   onClick={() => onSelect('kids')} />
        <Item id="midia"  tone="midia"  label="# mídia"   subtitle="Thiago · ontem"   badge="!" active={active === 'midia'}  onClick={() => onSelect('midia')} priority="alta" />
        <Item id="jovens" tone="jovens" label="# jovens"  subtitle="Larissa · 2 d"              active={active === 'jovens'} onClick={() => onSelect('jovens')} />
        <Item id="ensino" tone="ensino" label="# ensino"  subtitle="" active={active === 'ensino'} onClick={() => onSelect('ensino')} />
        <Item id="recepcao" tone="recepcao" label="# recepção" subtitle="" active={active === 'recepcao'} onClick={() => onSelect('recepcao')} />

        <div className="t-eyebrow" style={{ padding: '12px 8px 4px' }}>Mensagens diretas</div>
        {MEMBERS.slice(0, 5).map(m => (
          <button
            key={m.id}
            onClick={() => onSelect('dm_' + m.id)}
            style={{
              width: '100%', padding: '6px 10px', borderRadius: 8, border: 'none',
              background: active === ('dm_' + m.id) ? 'var(--brand-primary-soft)' : 'transparent',
              display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer',
              fontFamily: 'inherit', textAlign: 'left',
            }}
          >
            <Avatar name={m.name} color={m.color} size="sm" status={m.status === 'active' ? 'online' : 'offline'} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, color: 'var(--fg-strong)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.name}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function Item({ icon, tone, label, subtitle, badge, priority, active, onClick }) {
  const [hover, setHover] = React.useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        width: '100%', padding: '8px 10px', borderRadius: 8, border: 'none',
        background: active ? 'var(--brand-primary-soft)' : hover ? 'var(--bg-hover)' : 'transparent',
        display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer',
        fontFamily: 'inherit', textAlign: 'left',
      }}
    >
      {icon ? (
        <span style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--bg-sunken)', color: 'var(--fg-muted)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon name={icon} size={14} />
        </span>
      ) : (
        <span style={{ width: 8, height: 8, borderRadius: 999, background: { louvor: '#7C3AED', kids: '#DB2777', midia: '#4F46E5', jovens: '#16A364', ensino: '#0891B2', recepcao: '#D97706' }[tone] || '#4F46E5', flexShrink: 0, marginLeft: 10, marginRight: 2 }} />
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: badge ? 700 : 500, color: active ? 'var(--brand-primary-press)' : 'var(--fg-strong)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{label}</div>
        {subtitle && <div style={{ fontSize: 11, color: 'var(--fg-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{subtitle}</div>}
      </div>
      {badge && (
        <span style={{
          fontSize: 10.5, fontWeight: 700,
          minWidth: 18, height: 18, padding: '0 5px', borderRadius: 999,
          background: priority === 'alta' ? '#DC2626' : 'var(--brand-primary)',
          color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}>{badge}</span>
      )}
    </button>
  );
}

// ---------------- Mural thread ----------------
function MuralThread({ state, announcements = ANNOUNCEMENTS, onNew }) {
  if (state === 'loading') return <MuralLoading />;
  if (state === 'empty')   return <MuralEmpty onNew={onNew} />;

  return (
    <>
      <div style={{ padding: '12px 24px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 10, background: 'var(--bg-surface)' }}>
        <Icon name="pin" size={16} style={{ color: 'var(--brand-accent)' }} />
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg-strong)' }}>Mural geral</div>
          <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>Visível para todos os 142 membros</div>
        </div>
        <div style={{ flex: 1 }} />
        <IconButton icon="bell" />
        <IconButton icon="more" />
        <Button variant="primary" size="sm" icon="plus" onClick={onNew}>Novo aviso</Button>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: 24, display: 'flex', flexDirection: 'column', gap: 14, background: 'var(--bg-canvas)' }}>
        {state === 'error' && (
          <div style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--warning-soft)', color: '#92450C', display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
            <Icon name="alert" size={16} />
            <span style={{ flex: 1, color: 'var(--fg-default)' }}>Algumas mensagens não foram sincronizadas. Tentando reconectar…</span>
          </div>
        )}
        {announcements.map((a, idx) => {
          const m = MEMBERS.find(m => m.id === a.author);
          // First one gets "alta" priority for demo
          const priority = idx === 0 ? 'alta' : idx === 1 ? 'normal' : 'baixa';
          return (
            <Card key={a.id} style={{ padding: 18, borderLeft: priority === 'alta' ? '3px solid var(--danger)' : priority === 'normal' ? 'none' : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <Avatar name={m.name} color={m.color} size="md" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-strong)' }}>{m.name}</span>
                    <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>· {a.date.split(' ')[1]}</span>
                    {priority === 'alta'   && <Badge tone="danger" dot>Urgente</Badge>}
                    {a.pinned && <Badge tone="gold" icon="pin">Fixado</Badge>}
                    <Badge tone="info">Para todos</Badge>
                  </div>
                  <h4 style={{ fontSize: 16, fontWeight: 600, color: 'var(--fg-strong)', marginTop: 8 }}>{a.title}</h4>
                  <p style={{ fontSize: 13.5, color: 'var(--fg-default)', lineHeight: 1.55, marginTop: 6 }}>{a.body}</p>
                  {/* Read receipts */}
                  <div style={{ marginTop: 12, padding: '10px 12px', borderRadius: 10, background: 'var(--bg-canvas)', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <AvatarStack members={MEMBERS.slice(0, 4)} max={4} size="sm" />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--fg-default)' }}>
                        {a.read} de {a.total} pessoas leram
                      </div>
                      <div style={{ marginTop: 4, height: 5, borderRadius: 3, background: 'var(--bg-sunken)', overflow: 'hidden' }}>
                        <div style={{ width: `${(a.read / a.total) * 100}%`, height: '100%', background: 'var(--success)', borderRadius: 3 }} />
                      </div>
                    </div>
                    <a href="#" style={{ fontSize: 12, fontWeight: 600 }}>Ver detalhes</a>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 12, fontSize: 12, color: 'var(--fg-muted)' }}>
                    <button style={navBtnStyle}><Icon name="message" size={13} /> Responder</button>
                    <button style={navBtnStyle}><Icon name="bell" size={13} /> Reenviar</button>
                    <button style={navBtnStyle}><Icon name="check" size={13} /> Marcar como concluído</button>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div style={{ padding: 16, borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}>
        <Composer placeholder="Escreva um aviso para toda a igreja…" />
      </div>
    </>
  );
}

const navBtnStyle = {
  display: 'inline-flex', alignItems: 'center', gap: 5,
  background: 'none', border: 'none', color: 'var(--fg-muted)',
  fontSize: 12, fontWeight: 500, fontFamily: 'inherit', cursor: 'pointer', padding: 0,
};

// ---------------- Ministry channel thread ----------------
function MinistryChannelThread({ channel }) {
  const channels = {
    louvor:  { name: 'louvor',  color: '#7C3AED', members: 8,  desc: 'Banda, vocais e operadores.' },
    kids:    { name: 'kids',    color: '#DB2777', members: 6,  desc: 'Professores e auxiliares.' },
    midia:   { name: 'mídia',   color: '#4F46E5', members: 5,  desc: 'Câmera, som e edição.' },
    jovens:  { name: 'jovens',  color: '#16A364', members: 14, desc: 'Líderes de jovens.' },
  };
  const c = channels[channel];
  const msgs = [
    { who: 'm1',  text: 'Pessoal, segue o repertório para domingo: 1. Tua Graça Me Basta 2. Templo do Espírito Santo 3. Em Espírito.', time: '14:22' },
    { who: 'm5',  text: 'Anotei aqui. Que tom vamos fazer Tua Graça? G ou A?', time: '14:25' },
    { who: 'm1',  text: 'Vamos em A. Subi o multitrack no drive.', time: '14:26' },
    { who: 'm10', text: 'Posso fazer backing vocal mas não consigo no ensaio de quarta.', time: '14:30' },
    { who: 'm1',  text: 'Tranquilo, faz parte. Te passo o áudio das vozes antes.', time: '14:32', reactions: ['👍 3'] },
  ];
  return (
    <>
      <div style={{ padding: '12px 24px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 10, background: 'var(--bg-surface)' }}>
        <span style={{ width: 10, height: 10, borderRadius: 999, background: c.color }} />
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg-strong)' }}># {c.name}</div>
          <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{c.members} membros · {c.desc}</div>
        </div>
        <div style={{ flex: 1 }} />
        <Button variant="secondary" size="sm" icon="pin">Fixar mensagem</Button>
        <IconButton icon="more" />
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: 24, display: 'flex', flexDirection: 'column', gap: 8, background: 'var(--bg-canvas)' }}>
        <div style={{ alignSelf: 'center', padding: '4px 12px', borderRadius: 999, background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', fontSize: 11, color: 'var(--fg-muted)', fontWeight: 600, marginBottom: 6 }}>Hoje</div>
        {msgs.map((msg, i) => {
          const m = MEMBERS.find(x => x.id === msg.who);
          const prev = msgs[i - 1];
          const grouped = prev && prev.who === msg.who;
          return (
            <div key={i} style={{ display: 'flex', gap: 10, paddingTop: grouped ? 0 : 4 }}>
              <div style={{ width: 36, flexShrink: 0 }}>
                {!grouped && <Avatar name={m.name} color={m.color} size="md" />}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                {!grouped && (
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 2 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-strong)', whiteSpace: 'nowrap' }}>{m.name}</span>
                    <span style={{ fontSize: 11, color: 'var(--fg-muted)', whiteSpace: 'nowrap' }}>{msg.time}</span>
                  </div>
                )}
                <div style={{ fontSize: 13.5, color: 'var(--fg-default)', lineHeight: 1.55 }}>{msg.text}</div>
                {msg.reactions && (
                  <div style={{ marginTop: 4, display: 'flex', gap: 4 }}>
                    {msg.reactions.map(r => (
                      <span key={r} style={{ padding: '2px 8px', borderRadius: 999, background: 'var(--brand-primary-soft)', color: 'var(--brand-primary-press)', fontSize: 11, fontWeight: 600 }}>{r}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ padding: 16, borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}>
        <Composer placeholder={`Mensagem em # ${c.name}`} compact />
      </div>
    </>
  );
}

// ---------------- DM thread ----------------
function DMThread({ title, subtitle, icon, iconColor, personal }) {
  const messages = [
    { who: 'm9',  text: 'Pessoal, vamos antecipar a reunião para sábado às 9h. Tudo bem para todos?', time: '08:42', mine: false },
    { who: 'm12', text: 'Por mim ok. Posso levar lanche.', time: '08:45', mine: false },
    { who: 'me',  text: 'Pra mim também! Aviso a recepção.', time: '08:46', mine: true, read: true },
    { who: 'm1',  text: 'Confirmo. Vou ajustar o ensaio do louvor pra sexta à noite.', time: '08:51', mine: false },
  ];
  const me = { name: 'Renata Ferreira', color: '#4F46E5' };
  return (
    <>
      <div style={{ padding: '12px 24px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 10, background: 'var(--bg-surface)' }}>
        {icon ? <Icon name={icon} size={16} style={{ color: iconColor || 'var(--brand-primary)' }} /> : <Avatar name={title} color="#16A364" size="md" />}
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg-strong)' }}>{title}</div>
          <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{subtitle}</div>
        </div>
        <div style={{ flex: 1 }} />
        {!personal && <Button variant="secondary" size="sm" icon="users">Ver membros</Button>}
      </div>
      <div style={{ flex: 1, overflow: 'auto', padding: 24, display: 'flex', flexDirection: 'column', gap: 10, background: 'var(--bg-canvas)' }}>
        {messages.map((msg, i) => {
          const m = msg.mine ? me : MEMBERS.find(m => m.id === msg.who);
          return (
            <div key={i} style={{ display: 'flex', gap: 10, flexDirection: msg.mine ? 'row-reverse' : 'row' }}>
              <Avatar name={m.name} color={m.color} size="sm" />
              <div style={{ maxWidth: 480, display: 'flex', flexDirection: 'column', alignItems: msg.mine ? 'flex-end' : 'flex-start', gap: 2 }}>
                <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{m.name.split(' ')[0]} · {msg.time}</div>
                <div style={{
                  padding: '10px 14px', borderRadius: 14,
                  background: msg.mine ? 'var(--brand-primary)' : 'var(--bg-surface)',
                  color: msg.mine ? '#fff' : 'var(--fg-default)',
                  fontSize: 13.5, lineHeight: 1.5,
                  border: msg.mine ? 'none' : '1px solid var(--border-subtle)',
                  borderBottomRightRadius: msg.mine ? 4 : 14,
                  borderBottomLeftRadius:  msg.mine ? 14 : 4,
                }}>{msg.text}</div>
                {msg.mine && msg.read && (
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 10.5, color: 'var(--brand-primary)', fontWeight: 600 }}>
                    <Icon name="check" size={10} /><Icon name="check" size={10} style={{ marginLeft: -6 }} /> Lida
                  </div>
                )}
              </div>
            </div>
          );
        })}
        {/* typing indicator */}
        <div style={{ display: 'flex', gap: 10, paddingLeft: 4 }}>
          <Avatar name="André Oliveira" color="#0891B2" size="sm" />
          <div style={{ padding: '12px 14px', borderRadius: 14, background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', display: 'inline-flex', gap: 4 }}>
            {[0,1,2].map(i => <span key={i} style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--fg-subtle)', animation: `pulse 1.4s ${i * 0.2}s infinite` }} />)}
          </div>
        </div>
      </div>
      <div style={{ padding: 16, borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}>
        <Composer placeholder="Mensagem…" compact />
      </div>
    </>
  );
}

// ---------------- Composer ----------------
function Composer({ placeholder, compact }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: 8,
      padding: 10, background: 'var(--bg-sunken)', borderRadius: 12,
      border: '1px solid transparent',
    }}>
      {!compact && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <select style={selectStyle}>
            <option>Para: Toda a igreja</option>
            <option>Para: Líderes</option>
            <option>Para: Voluntários</option>
          </select>
          <select style={selectStyle}>
            <option>Prioridade: Normal</option>
            <option>Prioridade: Alta</option>
            <option>Prioridade: Baixa</option>
          </select>
          <div style={{ flex: 1 }} />
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11.5, color: 'var(--fg-muted)' }}>
            <input type="checkbox" defaultChecked style={{ accentColor: 'var(--brand-primary)' }} /> Confirmação de leitura
          </label>
        </div>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <IconButton icon="paperclip" size="sm" />
        <input placeholder={placeholder} style={{
          flex: 1, background: 'transparent', border: 'none', outline: 'none',
          fontFamily: 'inherit', fontSize: 14, color: 'var(--fg-default)',
        }} />
        <Button variant="primary" size="sm" icon="send">{compact ? '' : 'Publicar'}</Button>
      </div>
    </div>
  );
}
const selectStyle = {
  height: 28, padding: '0 8px', borderRadius: 7,
  background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)',
  fontFamily: 'inherit', fontSize: 11.5, fontWeight: 600, color: 'var(--fg-default)',
};

// ---------------- New announcement modal ----------------
function NewAnnouncementModal({ onClose, onPublish }) {
  const [title, setTitle] = React.useState('Reunião de líderes no sábado');
  const [body, setBody] = React.useState('Vamos alinhar a escala do próximo mês e revisar os comunicados dos ministérios. Confirme sua presença até sexta.');
  const publish = () => {
    onPublish?.({
      id: 'new-' + Date.now(),
      author: 'm9',
      title,
      body,
      date: '2026-05-25 10:30',
      read: 0,
      total: 142,
      pinned: false,
    });
  };
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'var(--scrim)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 300 }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ width: 540, background: 'var(--bg-surface)', borderRadius: 16, boxShadow: 'var(--shadow-xl)' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div className="t-eyebrow">Novo aviso no mural</div>
            <h3 style={{ fontSize: 17, fontWeight: 600, color: 'var(--fg-strong)', marginTop: 2 }}>Comunicado para toda a igreja</h3>
          </div>
          <IconButton icon="x" onClick={onClose} />
        </div>
        <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Input placeholder="Título do aviso" value={title} onChange={e => setTitle(e.target.value)} style={{ height: 44 }} />
          <textarea value={body} onChange={e => setBody(e.target.value)} placeholder="Conteúdo…" style={{ width: '100%', minHeight: 120, padding: 12, fontFamily: 'inherit', fontSize: 14, background: 'var(--bg-surface)', color: 'var(--fg-default)', border: '1px solid var(--border-default)', borderRadius: 10, outline: 'none', resize: 'vertical' }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <select style={{ ...selectStyle, height: 38, fontSize: 13 }}>
              <option>Destinatários: Toda a igreja</option>
              <option>Destinatários: Líderes</option>
              <option>Destinatários: Ministério Louvor</option>
            </select>
            <select style={{ ...selectStyle, height: 38, fontSize: 13 }}>
              <option>Prioridade: Normal</option>
              <option>Prioridade: Alta (toca som no app)</option>
              <option>Prioridade: Baixa</option>
            </select>
          </div>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--fg-default)' }}>
            <input type="checkbox" defaultChecked style={{ accentColor: 'var(--brand-primary)' }} />
            Pedir confirmação de leitura
          </label>
        </div>
        <div style={{ padding: '14px 20px', borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Button variant="ghost" size="sm" icon="paperclip">Anexar</Button>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button variant="ghost" onClick={onClose}>Cancelar</Button>
            <Button variant="primary" icon="send" onClick={publish}>Publicar</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- Loading & empty states ----------------
function MuralLoading() {
  return (
    <>
      <div style={{ padding: '12px 24px', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}>
        <Skel h={14} w={120} /><div style={{ height: 4 }} /><Skel h={10} w={180} />
      </div>
      <div style={{ flex: 1, padding: 24, display: 'flex', flexDirection: 'column', gap: 14, background: 'var(--bg-canvas)' }}>
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i} style={{ padding: 18 }}>
            <div style={{ display: 'flex', gap: 12 }}>
              <Skel h={36} w={36} round />
              <div style={{ flex: 1 }}>
                <Skel h={12} w="35%" /><div style={{ height: 6 }} />
                <Skel h={14} w="60%" /><div style={{ height: 6 }} />
                <Skel h={10} w="90%" /><div style={{ height: 4 }} />
                <Skel h={10} w="80%" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
function Skel({ h = 12, w = '100%', round }) {
  return <span style={{
    display: 'inline-block', height: h, width: w, borderRadius: round ? 999 : 6,
    background: 'linear-gradient(90deg, var(--bg-sunken) 0%, var(--bg-hover) 50%, var(--bg-sunken) 100%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.4s infinite',
  }} />;
}

function MuralEmpty({ onNew }) {
  return (
    <>
      <div style={{ padding: '12px 24px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 10, background: 'var(--bg-surface)' }}>
        <Icon name="pin" size={16} style={{ color: 'var(--brand-accent)' }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg-strong)' }}>Mural geral</div>
          <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>Visível para todos os membros</div>
        </div>
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-canvas)', padding: 40 }}>
        <div style={{ textAlign: 'center', maxWidth: 380, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: 'var(--brand-primary-soft)', color: 'var(--brand-primary)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="pin" size={32} />
          </div>
          <h2 style={{ fontSize: 18, fontWeight: 600, color: 'var(--fg-strong)' }}>Comece a comunicar sua igreja</h2>
          <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', lineHeight: 1.5 }}>
            Crie o primeiro aviso para que os membros saibam dos próximos eventos, escalas e novidades.
            Você pode marcar como urgente ou pedir confirmação de leitura.
          </p>
          <Button variant="primary" icon="plus" onClick={onNew}>Criar primeiro aviso</Button>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { CommunicationPage });
