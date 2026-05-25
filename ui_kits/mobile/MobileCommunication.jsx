/* global React, Icon, MAv, MTag, MBtn, MTopBar, MSection, MCard, MFAB, MSheet, MEMBERS, ANNOUNCEMENTS, MINISTRY_TONE */

// =============================================================================
// Mobile · COMUNICAÇÃO flow
// 1. Channels list (with priority badges)
// 2. Ministry channel thread (Slack-style w/ reactions, threads, pinned banner)
// 3. Reactions sheet (long-press)
// 4. Reply thread view
// 5. DM thread
// 6. Attach sheet
// =============================================================================

function CommunicationList({ onChannelTap }) {
  return (
    <>
      <MTopBar
        title="Comunicação"
        leftAction={<button style={iconBtnStyle()}><Icon name="edit" size={18} /></button>}
        action={<button style={iconBtnStyle()}><Icon name="search" size={18} /></button>}
      />
      <div style={{ flex: 1, overflow: 'auto' }}>
        {/* Pinned banner */}
        <div style={{ padding: '12px 16px 0' }}>
          <div style={{ padding: 12, borderRadius: 14, background: '#FEF6E0', display: 'flex', alignItems: 'center', gap: 10 }}>
            <Icon name="pin" size={16} style={{ color: '#F59E0B', flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#78350F' }}>Aviso fixado</div>
              <div style={{ fontSize: 12.5, color: '#0B1020', marginTop: 2 }}>Reunião de líderes mudou para sábado às 9h.</div>
            </div>
          </div>
        </div>

        <MSection title="Avisos gerais" style={{ marginTop: 18 }} />
        <div style={{ padding: '0 8px', marginTop: 4 }}>
          <ChannelRow id="mural"   icon="pin"    label="Mural"     last="Renata: Mudança no horário do ensaio…" time="5 min" unread={3} priority="alta" onClick={() => onChannelTap('mural')} />
          <ChannelRow id="lideres" icon="shield" label="Líderes"   last="André: Vamos antecipar a reunião…"   time="1 h"   onClick={() => onChannelTap('lideres')} />
        </div>

        <MSection title="Canais de ministério" style={{ marginTop: 18 }} />
        <div style={{ padding: '0 8px', marginTop: 4 }}>
          <ChannelRow tone="louvor" label="# louvor" last="Lucas: Vamos em A. Subi o multitrack…" time="agora" unread={2} onClick={() => onChannelTap('louvor')} />
          <ChannelRow tone="kids"   label="# kids"   last="Mariana: Material chega na sexta"     time="30 min" onClick={() => onChannelTap('kids')} />
          <ChannelRow tone="midia"  label="# mídia"  last="Thiago: precisamos de mais um operador" time="ontem" unread="!" priority="alta" onClick={() => onChannelTap('midia')} />
          <ChannelRow tone="jovens" label="# jovens" last="Larissa: encontro lotou! 🎉"           time="2 d" onClick={() => onChannelTap('jovens')} />
          <ChannelRow tone="ensino" label="# ensino" last="—"  time="" onClick={() => onChannelTap('ensino')} />
        </div>

        <MSection title="Mensagens diretas" style={{ marginTop: 18 }} />
        <div style={{ padding: '0 8px', marginTop: 4, paddingBottom: 24 }}>
          {MEMBERS.slice(0, 4).map(m => (
            <DMRow key={m.id} member={m} last={dmLast(m.id)} time={dmTime(m.id)} unread={dmUnread(m.id)} onClick={() => onChannelTap('dm_' + m.id)} />
          ))}
        </div>
      </div>
    </>
  );
}
const dmLast = (id) => ({ m1: 'Beleza, anotado!', m2: 'Te mando o material amanhã.', m3: 'Foto: IMG_0421.jpg', m4: 'Obrigada 💛' }[id] || '');
const dmTime = (id) => ({ m1: 'agora', m2: 'há 1 h', m3: 'ontem', m4: '2 d' }[id] || '');
const dmUnread = (id) => ({ m1: 2 }[id]);

function ChannelRow({ id, icon, tone, label, last, time, unread, priority, onClick }) {
  return (
    <button onClick={onClick} style={{
      width: '100%', display: 'flex', alignItems: 'center', gap: 12,
      padding: '10px 12px', borderRadius: 12, background: 'transparent',
      border: 'none', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
    }}>
      {icon ? (
        <span style={{ width: 38, height: 38, borderRadius: 10, background: '#fff', color: '#4F46E5', border: '1px solid rgba(15,23,42,0.05)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon name={icon} size={16} />
        </span>
      ) : (
        <span style={{ width: 38, height: 38, borderRadius: 10, background: '#fff', color: dotForTone(tone), border: '1px solid rgba(15,23,42,0.05)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 16, fontWeight: 700 }}>
          #
        </span>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 14, fontWeight: unread ? 700 : 600, color: '#0B1020' }}>{label}</span>
          {priority === 'alta' && <span style={{ width: 6, height: 6, borderRadius: 999, background: '#DC2626' }} />}
        </div>
        <div style={{ fontSize: 12, color: unread ? '#1F2433' : '#6E7689', marginTop: 2, fontWeight: unread ? 500 : 400, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{last}</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
        <span style={{ fontSize: 10.5, color: '#6E7689' }}>{time}</span>
        {unread && (
          <span style={{
            minWidth: 18, height: 18, padding: '0 5px', borderRadius: 999,
            background: priority === 'alta' ? '#DC2626' : '#4F46E5', color: '#fff',
            fontSize: 10.5, fontWeight: 700,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          }}>{unread}</span>
        )}
      </div>
    </button>
  );
}
function dotForTone(t) { return { louvor: '#7C3AED', kids: '#DB2777', midia: '#4F46E5', jovens: '#16A364', ensino: '#0891B2', recepcao: '#D97706' }[t] || '#4F46E5'; }

function DMRow({ member, last, time, unread, onClick }) {
  return (
    <button onClick={onClick} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 12, background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left' }}>
      <MAv name={member.name} color={member.color} size={42} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: unread ? 700 : 600, color: '#0B1020' }}>{member.name}</div>
        <div style={{ fontSize: 12, color: unread ? '#1F2433' : '#6E7689', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{last}</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
        <span style={{ fontSize: 10.5, color: '#6E7689' }}>{time}</span>
        {unread && <span style={{ minWidth: 18, height: 18, padding: '0 5px', borderRadius: 999, background: '#4F46E5', color: '#fff', fontSize: 10.5, fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{unread}</span>}
      </div>
    </button>
  );
}

// ──────────── Channel thread ────────────
function ChannelThread({ onBack, onLongPress, onOpenThread }) {
  const me = { name: 'Renata Ferreira', color: '#4F46E5' };
  const msgs = [
    { who: 'm1',  text: 'Pessoal, segue o repertório para domingo:', time: '14:22' },
    { who: 'm1',  text: '1. Tua Graça Me Basta · A\n2. Templo do Espírito Santo · G\n3. Em Espírito · D', time: '14:22', grouped: true },
    { who: 'm5',  text: 'Anotei aqui. Que tom vamos fazer Tua Graça? G ou A?', time: '14:25', replyCount: 2 },
    { who: 'm1',  text: 'Vamos em A. Subi o multitrack no drive.', time: '14:26', reactions: [{ emoji: '👍', count: 3, mine: true }, { emoji: '🔥', count: 1 }] },
    { who: 'me',  text: 'Combinado, faço backing.', time: '14:28', mine: true },
    { who: 'm10', text: 'Posso fazer backing vocal mas não consigo no ensaio de quarta.', time: '14:30' },
    { who: 'm1',  text: 'Tranquilo, faz parte. Te passo o áudio das vozes antes.', time: '14:32' },
  ];
  return (
    <>
      <MTopBar
        onBack={onBack}
        title="# louvor"
        subtitle="8 membros"
        action={<button style={iconBtnStyle()}><Icon name="users" size={18} /></button>}
      />

      {/* Pinned msg banner */}
      <div style={{ padding: '8px 12px 0' }}>
        <div style={{ padding: '8px 12px', borderRadius: 10, background: '#FEF6E0', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon name="pin" size={13} style={{ color: '#F59E0B' }} />
          <span style={{ fontSize: 12, color: '#78350F', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Ensaio de quarta às 19:30 (não 20h)</span>
          <Icon name="chevronR" size={13} style={{ color: '#F59E0B' }} />
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '12px 12px 80px' }}>
        <div style={{ textAlign: 'center', marginBottom: 12 }}>
          <span style={{ padding: '4px 12px', borderRadius: 999, background: '#fff', border: '1px solid rgba(15,23,42,0.05)', fontSize: 11, color: '#6E7689', fontWeight: 600 }}>Hoje</span>
        </div>
        {msgs.map((msg, i) => (
          <Bubble key={i} msg={msg} me={me} onLongPress={onLongPress} onOpenThread={onOpenThread} />
        ))}
        {/* typing */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginTop: 4 }}>
          <MAv name="Camila Nogueira" color="#4F46E5" size={28} />
          <div style={{ padding: '10px 12px', borderRadius: 14, borderBottomLeftRadius: 4, background: '#fff', border: '1px solid rgba(15,23,42,0.05)', display: 'inline-flex', gap: 4 }}>
            {[0,1,2].map(i => <span key={i} style={{ width: 6, height: 6, borderRadius: 999, background: '#CBD0DD', animation: `pulse 1.4s ${i * 0.2}s infinite` }} />)}
          </div>
        </div>
      </div>

      <Composer placeholder="Mensagem em # louvor" />
    </>
  );
}

function Bubble({ msg, me, onLongPress, onOpenThread }) {
  const m = msg.mine ? me : MEMBERS.find(x => x.id === msg.who);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginBottom: 8, flexDirection: msg.mine ? 'row-reverse' : 'row' }}>
      {!msg.grouped && <MAv name={m.name} color={m.color} size={28} />}
      {msg.grouped && <div style={{ width: 28, flexShrink: 0 }} />}
      <div style={{ maxWidth: '78%', display: 'flex', flexDirection: 'column', alignItems: msg.mine ? 'flex-end' : 'flex-start', gap: 2 }}>
        {!msg.grouped && (
          <div style={{ fontSize: 11, color: '#6E7689', display: 'flex', alignItems: 'center', gap: 6, paddingLeft: msg.mine ? 0 : 2, paddingRight: msg.mine ? 2 : 0 }}>
            <strong style={{ color: '#0B1020', fontWeight: 600 }}>{m.name.split(' ')[0]}</strong>
            <span>{msg.time}</span>
          </div>
        )}
        <div onClick={onLongPress} style={{
          padding: '8px 12px', borderRadius: 14,
          background: msg.mine ? '#4F46E5' : '#fff',
          color: msg.mine ? '#fff' : '#0B1020',
          fontSize: 13.5, lineHeight: 1.5,
          border: msg.mine ? 'none' : '1px solid rgba(15,23,42,0.05)',
          borderBottomRightRadius: msg.mine ? 4 : 14,
          borderBottomLeftRadius:  msg.mine ? 14 : 4,
          whiteSpace: 'pre-line',
          cursor: 'pointer',
        }}>{msg.text}</div>
        {msg.reactions && (
          <div style={{ display: 'flex', gap: 4, marginTop: 2 }}>
            {msg.reactions.map((r, i) => (
              <span key={i} style={{
                padding: '2px 7px', borderRadius: 999, fontSize: 12,
                background: r.mine ? '#EAF0FE' : '#fff',
                border: '1px solid ' + (r.mine ? '#4F46E5' : 'rgba(15,23,42,0.06)'),
                color: '#0B1020', fontWeight: 600,
              }}>{r.emoji} {r.count}</span>
            ))}
          </div>
        )}
        {msg.replyCount && (
          <button onClick={onOpenThread} style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 4,
            padding: '4px 8px', borderRadius: 999, background: '#EAF0FE', color: '#3730A3',
            border: 'none', fontFamily: 'inherit', fontSize: 11, fontWeight: 600, cursor: 'pointer',
          }}>
            <Icon name="message" size={11} /> {msg.replyCount} respostas
          </button>
        )}
      </div>
    </div>
  );
}

function Composer({ placeholder }) {
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      padding: '10px 12px 28px', background: 'rgba(255,255,255,0.96)',
      backdropFilter: 'blur(12px)', borderTop: '1px solid rgba(0,0,0,0.06)', zIndex: 5,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: 6, background: '#F7F8FB', borderRadius: 14 }}>
        <button style={iconBtnStyle()}><Icon name="plus" size={20} /></button>
        <input placeholder={placeholder} style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontFamily: 'inherit', fontSize: 14, color: '#0B1020', minWidth: 0 }} />
        <button style={iconBtnStyle()}><Icon name="paperclip" size={18} /></button>
        <button style={{ width: 36, height: 36, borderRadius: 10, border: 'none', background: '#4F46E5', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Icon name="send" size={16} /></button>
      </div>
    </div>
  );
}

// ──────────── Reactions sheet (on long-press) ────────────
function ReactionsSheet({ open, onClose, onAddReaction }) {
  if (!open) return null;
  const emojis = ['👍', '❤️', '🔥', '🙏', '🎉', '👏', '💛'];
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 30 }} onClick={onClose}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,16,32,0.42)', backdropFilter: 'blur(6px)' }} />
      {/* Floating message preview */}
      <div style={{
        position: 'absolute', left: 56, right: 80, top: 220,
        padding: '8px 12px', borderRadius: 14, borderBottomLeftRadius: 4,
        background: '#fff', border: '1px solid rgba(15,23,42,0.05)',
        fontSize: 13.5, color: '#0B1020', boxShadow: '0 12px 32px rgba(0,0,0,0.18)',
        animation: 'scaleIn 240ms cubic-bezier(0.2,0.8,0.2,1)',
      }}>
        Vamos em A. Subi o multitrack no drive.
      </div>
      {/* Emoji row */}
      <div onClick={e => e.stopPropagation()} style={{
        position: 'absolute', left: 16, right: 16, top: 168,
        padding: 8, borderRadius: 999, background: '#fff',
        boxShadow: '0 12px 32px rgba(0,0,0,0.18)',
        display: 'flex', justifyContent: 'space-around',
        animation: 'slideDown 240ms cubic-bezier(0.2,0.8,0.2,1)',
      }}>
        {emojis.map(e => (
          <button key={e} onClick={onAddReaction} style={{ width: 38, height: 38, borderRadius: 999, border: 'none', background: 'transparent', fontSize: 22, cursor: 'pointer' }}>{e}</button>
        ))}
        <button style={{ width: 38, height: 38, borderRadius: 999, border: 'none', background: '#F7F8FB', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#1F2433', cursor: 'pointer' }}>
          <Icon name="plus" size={16} />
        </button>
      </div>
      {/* Action menu */}
      <div onClick={e => e.stopPropagation()} style={{
        position: 'absolute', left: 56, right: 80, top: 300,
        background: '#fff', borderRadius: 14,
        boxShadow: '0 12px 32px rgba(0,0,0,0.18)',
        overflow: 'hidden', animation: 'slideDown 320ms cubic-bezier(0.2,0.8,0.2,1)',
      }}>
        {[
          { icon: 'message', label: 'Responder em thread' },
          { icon: 'pin',     label: 'Fixar no canal' },
          { icon: 'edit',    label: 'Copiar texto' },
          { icon: 'send',    label: 'Encaminhar' },
        ].map(a => (
          <button key={a.label} style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', padding: '12px 14px', border: 'none', background: 'transparent', borderBottom: '1px solid #EFF1F6', textAlign: 'left', fontFamily: 'inherit', fontSize: 13.5, color: '#0B1020', cursor: 'pointer' }}>
            <Icon name={a.icon} size={16} style={{ color: '#6E7689' }} />
            {a.label}
          </button>
        ))}
        <button style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', padding: '12px 14px', border: 'none', background: 'transparent', textAlign: 'left', fontFamily: 'inherit', fontSize: 13.5, color: '#DC2626', cursor: 'pointer' }}>
          <Icon name="trash" size={16} /> Apagar mensagem
        </button>
      </div>
    </div>
  );
}

// ──────────── Reply thread view ────────────
function ReplyThread({ onBack }) {
  return (
    <>
      <MTopBar onBack={onBack} title="Resposta em thread" subtitle="# louvor" />
      <div style={{ flex: 1, overflow: 'auto', padding: '12px 12px 80px' }}>
        {/* Parent */}
        <div style={{ marginBottom: 14, padding: 12, borderRadius: 14, background: '#fff', border: '1px solid rgba(15,23,42,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <MAv name="Rafael Ferreira" color="#4F46E5" size={26} />
            <span style={{ fontSize: 13, fontWeight: 600, color: '#0B1020' }}>Rafael Ferreira</span>
            <span style={{ fontSize: 11, color: '#6E7689' }}>14:25</span>
          </div>
          <div style={{ fontSize: 13.5, color: '#0B1020', lineHeight: 1.5 }}>Anotei aqui. Que tom vamos fazer Tua Graça? G ou A?</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#6E7689', fontSize: 11.5, fontWeight: 600, margin: '4px 4px 12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          <span style={{ flex: 1, height: 1, background: '#E3E6EE' }} />
          2 respostas
          <span style={{ flex: 1, height: 1, background: '#E3E6EE' }} />
        </div>

        {/* Replies */}
        {[
          { who: 'm1',  text: 'Vamos em A. Mais confortável pra vocês.', time: '14:26' },
          { who: 'm10', text: 'Perfeito 🙏', time: '14:28' },
        ].map((r, i) => {
          const m = MEMBERS.find(x => x.id === r.who);
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginBottom: 8 }}>
              <MAv name={m.name} color={m.color} size={28} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: '#6E7689', marginBottom: 2 }}><strong style={{ color: '#0B1020', fontWeight: 600 }}>{m.name.split(' ')[0]}</strong> · {r.time}</div>
                <div style={{ padding: '8px 12px', borderRadius: 14, borderBottomLeftRadius: 4, background: '#fff', border: '1px solid rgba(15,23,42,0.05)', fontSize: 13.5, color: '#0B1020', display: 'inline-block', maxWidth: '90%' }}>{r.text}</div>
              </div>
            </div>
          );
        })}
      </div>
      <Composer placeholder="Responder no thread…" />
    </>
  );
}

// ──────────── DM thread ────────────
function DMThread({ onBack, memberId }) {
  const m = MEMBERS.find(x => x.id === memberId) || MEMBERS[0];
  const me = { name: 'Renata Ferreira', color: '#4F46E5' };
  const msgs = [
    { who: m.id, text: 'Oi Renata! Vou conseguir levar o material no domingo.', time: '09:12' },
    { who: 'me', mine: true, text: 'Que ótimo! Quer ajuda pra transportar?', time: '09:14', read: true },
    { who: m.id, text: 'Não precisa, vou direto com o carro.', time: '09:15' },
    { who: m.id, text: 'Foto: lista_material.pdf', time: '09:16', attach: { kind: 'pdf', name: 'lista_material.pdf', size: '142 KB' } },
    { who: 'me', mine: true, text: 'Perfeito 🙌', time: '09:18', read: true },
  ];
  return (
    <>
      <MTopBar
        onBack={onBack}
        title={m.name}
        subtitle="ativa agora"
        action={
          <div style={{ display: 'flex', gap: 4 }}>
            <button style={iconBtnStyle()}><Icon name="bell" size={18} /></button>
          </div>
        }
      />
      <div style={{ flex: 1, overflow: 'auto', padding: '12px 12px 80px' }}>
        {msgs.map((msg, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginBottom: 6, flexDirection: msg.mine ? 'row-reverse' : 'row' }}>
            <MAv name={msg.mine ? me.name : m.name} color={msg.mine ? me.color : m.color} size={24} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: msg.mine ? 'flex-end' : 'flex-start', maxWidth: '78%' }}>
              {msg.attach ? (
                <div style={{ padding: 10, borderRadius: 14, background: '#fff', border: '1px solid rgba(15,23,42,0.05)', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 36, height: 36, borderRadius: 8, background: '#FBE5E5', color: '#DC2626', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name="doc" size={16} />
                  </span>
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 600, color: '#0B1020' }}>{msg.attach.name}</div>
                    <div style={{ fontSize: 10.5, color: '#6E7689', fontFamily: 'JetBrains Mono' }}>{msg.attach.size}</div>
                  </div>
                </div>
              ) : (
                <div style={{
                  padding: '8px 12px', borderRadius: 14,
                  background: msg.mine ? '#4F46E5' : '#fff',
                  color: msg.mine ? '#fff' : '#0B1020',
                  fontSize: 13.5, lineHeight: 1.5,
                  border: msg.mine ? 'none' : '1px solid rgba(15,23,42,0.05)',
                  borderBottomRightRadius: msg.mine ? 4 : 14,
                  borderBottomLeftRadius:  msg.mine ? 14 : 4,
                }}>{msg.text}</div>
              )}
              <div style={{ fontSize: 10, color: '#6E7689', marginTop: 2, display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                {msg.time}
                {msg.mine && msg.read && (
                  <span style={{ color: '#4F46E5', display: 'inline-flex', marginLeft: 2 }}>
                    <Icon name="check" size={10} /><Icon name="check" size={10} style={{ marginLeft: -6 }} />
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <Composer placeholder={`Mensagem para ${m.name.split(' ')[0]}…`} />
    </>
  );
}

// ──────────── Attach sheet ────────────
function AttachSheet({ open, onClose }) {
  const options = [
    { icon: 'doc',     label: 'Foto ou vídeo', color: '#7C3AED' },
    { icon: 'paperclip', label: 'Arquivo',     color: '#4F46E5' },
    { icon: 'pin2',    label: 'Localização',  color: '#16A364' },
    { icon: 'calendar',label: 'Evento',       color: '#D97706' },
    { icon: 'users',   label: 'Contato',      color: '#DB2777' },
    { icon: 'check',   label: 'Enquete',      color: '#4F46E5' },
  ];
  return (
    <MSheet open={open} onClose={onClose} title="Anexar">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {options.map(o => (
          <button key={o.label} style={{
            padding: '14px 6px', borderRadius: 14, background: '#F7F8FB',
            border: 'none', cursor: 'pointer', fontFamily: 'inherit',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          }}>
            <span style={{ width: 42, height: 42, borderRadius: 12, background: o.color + '18', color: o.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name={o.icon} size={18} />
            </span>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#0B1020' }}>{o.label}</span>
          </button>
        ))}
      </div>
    </MSheet>
  );
}

Object.assign(window, { CommunicationList, ChannelThread, ReactionsSheet, ReplyThread, DMThread, AttachSheet });
