/* global React, Icon, MAv, MTag, MBtn, MTopBar, MSection, MCard, MFAB, MSheet, MToast, MNotificationBanner, MEMBERS, EVENTS, SCHEDULES, MINISTRY_TONE */

// =============================================================================
// Mobile · ESCALAS flow
// 1. List        — your schedules + pending invites
// 2. Detail      — event + your role + team + actions
// 3. Confirm     — bottom sheet w/ optional note
// 4. Decline+sub — bottom sheet w/ reason + auto-suggested substitute
// 5. Conflict    — leader-side smart conflict view
// =============================================================================

// ────────────── 1. LIST ──────────────
function ScheduleList({ onTap, showNotification }) {
  return (
    <>
      <MTopBar
        title="Suas escalas"
        action={<button style={iconBtnStyle()}><Icon name="filter" size={18} /></button>}
        leftAction={<button style={iconBtnStyle()}><Icon name="calendar" size={18} /></button>}
      />
      <div style={{ flex: 1, overflow: 'auto' }}>
        {/* Status banner */}
        <div style={{ padding: '12px 16px 0' }}>
          <div style={{
            padding: 12, borderRadius: 14, background: '#FDF1DD', display: 'flex',
            alignItems: 'center', gap: 10,
          }}>
            <span style={{ width: 32, height: 32, borderRadius: 8, background: '#fff', color: '#D97706', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon name="alert" size={16} />
            </span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: '#92450C' }}>1 convite aguardando</div>
              <div style={{ fontSize: 11, color: '#92450C' }}>Responda antes de sexta às 18h</div>
            </div>
          </div>
        </div>

        {/* This week */}
        <MSection title="Esta semana" style={{ marginTop: 18 }} action={<span style={{ fontSize: 12, color: '#4F46E5', fontWeight: 600 }}>Ver tudo</span>} />
        <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
          <ScheduleCard
            date={{ wd: 'qui', d: 14 }}
            title="Ensaio do louvor"
            role="Vocal principal"
            time="19:30 – 21:30"
            ministry="Louvor"
            status="confirmed"
          />
          <ScheduleCard
            date={{ wd: 'dom', d: 17 }}
            title="Culto da família"
            role="Vocal principal · 3ª música"
            time="19:00 – 21:00"
            ministry="Louvor"
            status={window.demoScheduleStatus || "pending"}
            highlight
            onTap={onTap}
          />
        </div>

        <MSection title="Convites do líder" style={{ marginTop: 22 }} />
        <div style={{ padding: '0 16px', marginTop: 8 }}>
          <MCard style={{ padding: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <MAv name="Lucas Almeida" color="#7C3AED" size={32} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12.5, color: '#1F2433' }}><strong>Lucas Almeida</strong> te convidou para</div>
              </div>
              <span style={{ fontSize: 11, color: '#6E7689' }}>há 2 h</span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#0B1020' }}>Backing vocal · Culto da família</div>
            <div style={{ display: 'flex', gap: 6, marginTop: 4, alignItems: 'center', fontSize: 11.5, color: '#6E7689' }}>
              <Icon name="clock" size={12} /> dom 17 · 19h
              <MTag tone="louvor" size="sm" dot>Louvor</MTag>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <MBtn variant="secondary" size="sm" style={{ flex: 1 }}>Recusar</MBtn>
              <MBtn variant="primary" size="sm" style={{ flex: 1 }} icon="check">Confirmar</MBtn>
            </div>
          </MCard>
        </div>

        <MSection title="Próximas semanas" style={{ marginTop: 22 }} />
        <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8, paddingBottom: 24 }}>
          <ScheduleCard date={{ wd: 'qua', d: 21 }} title="Curso para batismo" role="Auxiliar" time="20:00" ministry="Ensino" status="confirmed" muted />
          <ScheduleCard date={{ wd: 'dom', d: 24 }} title="Culto da família" role="Vocal principal" time="19:00" ministry="Louvor" status="confirmed" muted />
        </div>
      </div>
    </>
  );
}

function ScheduleCard({ date, title, role, time, ministry, status, highlight, muted, onTap }) {
  const statusMap = {
    confirmed: { tone: 'success', label: 'Confirmado', icon: 'check' },
    pending:   { tone: 'warning', label: 'Aguardando resposta', icon: 'clock' },
    declined:  { tone: 'danger',  label: 'Recusou', icon: 'x' },
  };
  const s = statusMap[status];
  return (
    <div onClick={onTap} style={{
      padding: 12, borderRadius: 14, background: '#fff', cursor: onTap ? 'pointer' : 'default',
      border: highlight ? '1.5px solid #4F46E5' : '1px solid rgba(15,23,42,0.05)',
      opacity: muted ? 0.7 : 1,
      display: 'flex', alignItems: 'center', gap: 12,
    }}>
      <div style={{ width: 46, height: 46, borderRadius: 10, background: highlight ? '#4F46E5' : '#F7F8FB', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <div style={{ fontSize: 9, fontWeight: 700, color: highlight ? '#fff' : '#4F46E5', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{date.wd}</div>
        <div style={{ fontSize: 18, fontWeight: 700, color: highlight ? '#fff' : '#0B1020', lineHeight: 1 }}>{date.d}</div>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#0B1020', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{title}</div>
        <div style={{ fontSize: 11.5, color: '#6E7689', marginTop: 2 }}>{role}</div>
        <div style={{ display: 'flex', gap: 6, marginTop: 6, alignItems: 'center' }}>
          <MTag tone={MINISTRY_TONE[ministry] || 'info'} size="sm" dot>{ministry}</MTag>
          <span style={{ fontSize: 11, color: '#6E7689', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
            <Icon name="clock" size={11} /> {time}
          </span>
        </div>
      </div>
      <span style={{
        width: 28, height: 28, borderRadius: 999, flexShrink: 0,
        background: s.tone === 'success' ? '#E4F6EC' : s.tone === 'warning' ? '#FDF1DD' : '#FBE5E5',
        color: s.tone === 'success' ? '#16A364' : s.tone === 'warning' ? '#D97706' : '#DC2626',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon name={s.icon} size={14} />
      </span>
    </div>
  );
}

// ────────────── 2. DETAIL ──────────────
function ScheduleDetail({ onBack, onConfirm, onDecline }) {
  return (
    <>
      <div style={{ height: 180, background: 'linear-gradient(135deg, #4F46E5, #818CF8)', position: 'relative', padding: '8px 12px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={onBack} style={{ ...iconBtnStyle(), background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', color: '#fff' }}><Icon name="chevronL" size={20} /></button>
          <div style={{ display: 'flex', gap: 6 }}>
            <button style={{ ...iconBtnStyle(), background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', color: '#fff' }}><Icon name="message" size={18} /></button>
            <button style={{ ...iconBtnStyle(), background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', color: '#fff' }}><Icon name="more" size={18} /></button>
          </div>
        </div>
        <div style={{ position: 'absolute', left: 16, right: 16, bottom: 14, color: '#fff' }}>
          <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
            <MTag tone="louvor" dot>Louvor</MTag>
            <span style={{ padding: '2px 8px', background: 'rgba(255,255,255,0.2)', borderRadius: 999, fontSize: 11, fontWeight: 600 }}>★ destaque</span>
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', margin: 0, lineHeight: 1.2 }}>Culto da família</h1>
          <div style={{ fontSize: 13, opacity: 0.9, marginTop: 4 }}>Domingo · 17 de maio · 19:00</div>
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '14px 16px 100px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Your invite */}
        {(window.demoScheduleStatus || 'pending') === 'pending' && (
          <MCard style={{ padding: 16, background: '#FDF1DD', border: 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
              <Icon name="clock" size={14} style={{ color: '#D97706' }} />
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#92450C' }}>Aguardando sua resposta</span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#0B1020' }}>Você foi convidada para tocar como vocal principal — 3ª música.</div>
            <div style={{ fontSize: 12, color: '#92450C', marginTop: 4 }}>Convite enviado por Lucas Almeida há 2 horas</div>
          </MCard>
        )}
        {window.demoScheduleStatus === 'confirmed' && (
          <MCard style={{ padding: 16, background: '#E4F6EC', border: 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
              <Icon name="check" size={14} style={{ color: '#16A364' }} />
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#10B981' }}>Presença Confirmada</span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#0B1020' }}>Sua presença está confirmada na escala. O líder foi avisado.</div>
          </MCard>
        )}
        {window.demoScheduleStatus === 'declined' && (
          <MCard style={{ padding: 16, background: '#FBE5E5', border: 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
              <Icon name="x" size={14} style={{ color: '#DC2626' }} />
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#E03E3E' }}>Convite Recusado</span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#0B1020' }}>Você recusou este convite e sugeriu Rafael Ferreira como substituto.</div>
          </MCard>
        )}

        {/* Quick info */}
        <MCard padded={false}>
          <Row icon="pin2"     label="Salão principal"    sub="Av. das Acácias, 1280 · SP" arrow />
          <Row icon="clock"    label="19:00 – 21:00"      sub="Chegar 30 min antes para passagem de som" />
          <Row icon="users"    label="142 pessoas confirmadas" sub="38 voluntários escalados" />
        </MCard>

        {/* Repertoire */}
        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 8 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, margin: 0, color: '#0B1020' }}>Repertório</h3>
            <a style={{ fontSize: 12, color: '#4F46E5', fontWeight: 600 }}>Ver letras</a>
          </div>
          <MCard padded={false}>
            {['Tua Graça Me Basta · A', 'Templo do Espírito Santo · G', 'Em Espírito · D'].map((t, i, arr) => (
              <div key={t} style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: i < arr.length - 1 ? '1px solid #EFF1F6' : 'none' }}>
                <span style={{ width: 22, height: 22, borderRadius: 999, background: '#F1ECFE', color: '#5B27B5', fontSize: 11, fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
                <span style={{ flex: 1, fontSize: 13, color: '#0B1020' }}>{t}</span>
                <Icon name="music" size={14} style={{ color: '#6E7689' }} />
              </div>
            ))}
          </MCard>
        </div>

        {/* Team */}
        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 8 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, margin: 0, color: '#0B1020' }}>Equipe escalada</h3>
            <span style={{ fontSize: 12, color: '#6E7689' }}>5 de 7 confirmados</span>
          </div>
          <MCard padded={false}>
            {MEMBERS.slice(0, 5).map((m, i, arr) => (
              <div key={m.id} style={{ padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: i < arr.length - 1 ? '1px solid #EFF1F6' : 'none' }}>
                <MAv name={m.name} color={m.color} size={32} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#0B1020' }}>{m.name}</div>
                  <div style={{ fontSize: 11, color: '#6E7689' }}>{m.role}</div>
                </div>
                {i === 0 && <MTag tone="warning" dot>Você</MTag>}
                {i === 4 && <MTag tone="warning" dot>Pendente</MTag>}
                {(i === 1 || i === 2 || i === 3) && <span style={{ color: '#16A364' }}><Icon name="check" size={16} /></span>}
              </div>
            ))}
          </MCard>
        </div>
      </div>

      {/* Sticky footer */}
      {(window.demoScheduleStatus || 'pending') === 'pending' ? (
        <div style={{
          position: 'absolute', left: 0, right: 0, bottom: 0,
          padding: '12px 16px 28px', background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(12px)', borderTop: '1px solid rgba(0,0,0,0.06)',
          display: 'flex', gap: 8, zIndex: 5,
        }}>
          <MBtn variant="secondary" style={{ flex: 1 }} onClick={onDecline}>Recusar</MBtn>
          <MBtn variant="primary" icon="check" style={{ flex: 2 }} onClick={onConfirm}>Confirmar presença</MBtn>
        </div>
      ) : (
        <div style={{
          position: 'absolute', left: 0, right: 0, bottom: 0,
          padding: '12px 16px 28px', background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(12px)', borderTop: '1px solid rgba(0,0,0,0.06)',
          display: 'flex', gap: 8, zIndex: 5,
        }}>
          <MBtn variant="secondary" style={{ width: '100%' }} onClick={() => window.updateDemoScheduleStatus('pending')}>Alterar resposta (Resetar escala)</MBtn>
        </div>
      )}
    </>
  );
}

function Row({ icon, label, sub, arrow }) {
  return (
    <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid #EFF1F6' }}>
      <span style={{ width: 36, height: 36, borderRadius: 10, background: '#EAF0FE', color: '#4F46E5', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon name={icon} size={16} />
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: '#0B1020' }}>{label}</div>
        {sub && <div style={{ fontSize: 11.5, color: '#6E7689', marginTop: 2 }}>{sub}</div>}
      </div>
      {arrow && <Icon name="chevronR" size={16} style={{ color: '#9BA2B5' }} />}
    </div>
  );
}

// ────────────── 3. CONFIRM SHEET ──────────────
function ConfirmSheet({ open, onClose, onConfirm }) {
  const [note, setNote] = React.useState('');
  return (
    <MSheet open={open} onClose={onClose} title="Confirmar presença"
      footer={<MBtn variant="primary" icon="check" style={{ width: '100%' }} onClick={onConfirm}>Confirmar e avisar o líder</MBtn>}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ padding: 14, borderRadius: 14, background: '#F7F8FB', display: 'flex', alignItems: 'center', gap: 10 }}>
          <MAv name="Patricia Lima" color="#7C3AED" size={40} />
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#0B1020' }}>Culto da família</div>
            <div style={{ fontSize: 11.5, color: '#6E7689' }}>Vocal principal · domingo, 17 de maio · 19h</div>
          </div>
        </div>

        <div>
          <label style={{ fontSize: 12, fontWeight: 600, color: '#0B1020', marginBottom: 6, display: 'block' }}>Observação para o líder (opcional)</label>
          <textarea
            value={note} onChange={e => setNote(e.target.value)}
            placeholder="Ex.: chego direto para a passagem de som, pode contar comigo."
            style={{
              width: '100%', minHeight: 80, padding: 12, fontFamily: 'inherit', fontSize: 13.5,
              background: '#F7F8FB', color: '#0B1020', border: '1px solid #E3E6EE',
              borderRadius: 12, outline: 'none', resize: 'vertical',
            }}
          />
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 12, borderRadius: 12, background: '#F7F8FB' }}>
          <input type="checkbox" defaultChecked style={{ accentColor: '#4F46E5', width: 18, height: 18 }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#0B1020' }}>Adicionar ao meu calendário</div>
            <div style={{ fontSize: 11, color: '#6E7689' }}>Lembrete 1 dia antes</div>
          </div>
        </label>
      </div>
    </MSheet>
  );
}

// ────────────── 4. DECLINE + SUGGESTION SHEET ──────────────
function DeclineSheet({ open, onClose, onConfirm }) {
  const [reason, setReason] = React.useState('travel');
  const reasons = [
    { id: 'travel', label: 'Vou estar viajando', icon: 'globe' },
    { id: 'work',   label: 'Compromisso de trabalho', icon: 'doc' },
    { id: 'health', label: 'Problema de saúde', icon: 'heart' },
    { id: 'other',  label: 'Outro motivo', icon: 'message' },
  ];
  return (
    <MSheet open={open} onClose={onClose} title="Recusar convite"
      footer={
        <div style={{ display: 'flex', gap: 8 }}>
          <MBtn variant="ghost" style={{ flex: 1 }} onClick={onClose}>Cancelar</MBtn>
          <MBtn variant="dangerSoft" style={{ flex: 2 }} onClick={onConfirm}>Recusar e sugerir substituto</MBtn>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={{ fontSize: 12, fontWeight: 600, color: '#0B1020', marginBottom: 8, display: 'block' }}>Por quê?</label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {reasons.map(r => (
              <button key={r.id} onClick={() => setReason(r.id)} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '12px 14px', borderRadius: 12, cursor: 'pointer',
                background: reason === r.id ? '#EAF0FE' : '#F7F8FB',
                border: reason === r.id ? '1.5px solid #4F46E5' : '1.5px solid transparent',
                fontFamily: 'inherit', textAlign: 'left', width: '100%',
              }}>
                <span style={{ width: 32, height: 32, borderRadius: 8, background: reason === r.id ? '#fff' : '#fff', color: '#4F46E5', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name={r.icon} size={15} />
                </span>
                <span style={{ flex: 1, fontSize: 13.5, fontWeight: 500, color: '#0B1020' }}>{r.label}</span>
                {reason === r.id && <Icon name="check" size={16} style={{ color: '#4F46E5' }} />}
              </button>
            ))}
          </div>
        </div>

        {/* Smart suggestion */}
        <div>
          <div className="t-eyebrow" style={{ marginBottom: 8, color: '#0B1020', fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            ★ Sugestão automática
          </div>
          <MCard style={{ padding: 14, border: '1px solid #F59E0B', background: '#FEF6E0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <MAv name="Rafael Ferreira" color="#4F46E5" size={40} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: '#0B1020' }}>Rafael Ferreira</div>
                <div style={{ fontSize: 11.5, color: '#92450C' }}>Disponível · canta como vocal · nas últimas 4 escalas</div>
              </div>
              <label style={{ display: 'flex', alignItems: 'center' }}>
                <input type="checkbox" defaultChecked style={{ accentColor: '#4F46E5', width: 18, height: 18 }} />
              </label>
            </div>
          </MCard>
          <button style={{ marginTop: 8, fontSize: 12, color: '#4F46E5', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', padding: 0 }}>
            Sugerir outra pessoa…
          </button>
        </div>
      </div>
    </MSheet>
  );
}

// ────────────── 5. LEADER CONFLICT VIEW ──────────────
function ConflictView({ onBack }) {
  return (
    <>
      <MTopBar title="Resolver conflitos" subtitle="Culto da família · domingo, 19h" onBack={onBack} />
      <div style={{ flex: 1, overflow: 'auto', padding: '14px 16px 80px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ padding: 14, borderRadius: 14, background: 'linear-gradient(135deg, #FBE5E5, #FDF1DD)', display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ width: 40, height: 40, borderRadius: 12, background: '#fff', color: '#DC2626', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon name="alert" size={20} />
          </span>
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: '#A11919' }}>3 conflitos detectados</div>
            <div style={{ fontSize: 12, color: '#92450C', marginTop: 2 }}>Resolva antes de enviar os convites</div>
          </div>
        </div>

        <ConflictItem
          tone="danger"
          icon="users"
          severity="alta"
          name="Rafael Ferreira"
          summary="Já está em outra escala às 19h"
          detail="Encontro de jovens · sex 16 a dom 17, das 18h às 22h"
          actions={['Trocar', 'Sugerir substituto']}
        />
        <ConflictItem
          tone="warning"
          icon="alert"
          severity="média"
          name="Patricia Lima"
          summary="3ª semana seguida escalada"
          detail="Risco de sobrecarga. Última folga: 26 de abril."
          actions={['Manter mesmo assim', 'Trocar de pessoa']}
        />
        <ConflictItem
          tone="warning"
          icon="clock"
          severity="média"
          name="Camila Nogueira"
          summary="Não respondeu o último convite"
          detail="Última escala recusada em 4 de maio. Considere uma conversa antes."
          actions={['Cobrar resposta', 'Sugerir substituto']}
        />

        <div style={{ padding: 12, borderRadius: 14, background: '#EAF0FE', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <span style={{ color: '#4F46E5', marginTop: 2 }}><Icon name="info" size={16} /></span>
          <div style={{ flex: 1, fontSize: 12.5, color: '#1F2433', lineHeight: 1.5 }}>
            Você ainda pode salvar a escala com pendências. <strong>Os conflitos ficarão visíveis</strong> até serem resolvidos.
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '12px 16px 28px', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)', borderTop: '1px solid rgba(0,0,0,0.06)', display: 'flex', gap: 8, zIndex: 5 }}>
        <MBtn variant="secondary" style={{ flex: 1 }}>Salvar com pendências</MBtn>
        <MBtn variant="primary" icon="check" style={{ flex: 1.4 }}>Resolver tudo</MBtn>
      </div>
    </>
  );
}

function ConflictItem({ tone, icon, severity, name, summary, detail, actions }) {
  const palette = tone === 'danger'
    ? { iconBg: '#FBE5E5', iconFg: '#DC2626', sevBg: '#FBE5E5', sevFg: '#A11919' }
    : { iconBg: '#FDF1DD', iconFg: '#D97706', sevBg: '#FDF1DD', sevFg: '#92450C' };
  return (
    <MCard style={{ padding: 14 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <span style={{ width: 36, height: 36, borderRadius: 10, background: palette.iconBg, color: palette.iconFg, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon name={icon} size={16} />
        </span>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#0B1020' }}>{name}</span>
            <span style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', padding: '2px 6px', borderRadius: 4, background: palette.sevBg, color: palette.sevFg }}>{severity}</span>
          </div>
          <div style={{ fontSize: 13, color: '#0B1020', marginTop: 4 }}>{summary}</div>
          <div style={{ fontSize: 12, color: '#6E7689', marginTop: 4, lineHeight: 1.45 }}>{detail}</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
        {actions.map((a, i) => (
          <button key={a} style={{
            flex: 1, padding: '8px 10px', borderRadius: 8, fontFamily: 'inherit', fontSize: 12, fontWeight: 600,
            background: i === actions.length - 1 ? '#4F46E5' : 'transparent',
            color: i === actions.length - 1 ? '#fff' : '#1F2433',
            border: i === actions.length - 1 ? 'none' : '1px solid #E3E6EE',
            cursor: 'pointer',
          }}>{a}</button>
        ))}
      </div>
    </MCard>
  );
}

Object.assign(window, { ScheduleList, ScheduleDetail, ConfirmSheet, DeclineSheet, ConflictView });
