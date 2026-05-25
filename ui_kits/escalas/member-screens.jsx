/* global React, PEOPLE, SCHEDULES, SUB_SUGGESTIONS, Icon, Button, Badge, Tag, Avatar, AvatarStack, Card, Chip */

// =============================================================================
// DiChurch · Escalas · Member screens (mobile, 402x874 inside iOS frame)
// =============================================================================

const SCH = SCHEDULES[0];  // Culto da família — the canonical example

// ---------------- Shared: mobile chrome ----------------
function MobileScreen({ title, leadingIcon = 'arrowLeft', trailingIcon = 'more', children, actions, onLeading }) {
  return (
    <div className="es-screen">
      <header className="es-mobile-header">
        <button className="es-mobile-header-icon" onClick={onLeading} aria-label="voltar">
          <Icon name={leadingIcon} size={16} />
        </button>
        <div className="es-mobile-header-title">{title}</div>
        <button className="es-mobile-header-icon" aria-label="mais opções">
          <Icon name={trailingIcon} size={16} />
        </button>
      </header>

      <div className="es-mobile-body">
        {children}
      </div>

      {actions && <div className="es-mobile-actions">{actions}</div>}
    </div>
  );
}

// ---------------- Helpers ----------------
function StatusBadge({ status }) {
  const cfg = {
    confirmed: { variant: 'mint',   label: 'Confirmado',   icon: 'check' },
    pending:   { variant: 'warm',   label: 'Pendente',     icon: 'clock' },
    declined:  { variant: 'neutral',label: 'Recusou',      icon: 'close' },
    sub:       { variant: 'info',   label: 'Sub. pendente',icon: 'loader' },
  }[status] || { variant: 'neutral', label: status };
  return (
    <Badge variant={cfg.variant}>
      {cfg.icon && <Icon name={cfg.icon} size={11} strokeWidth={2.5} />}
      {cfg.label}
    </Badge>
  );
}

// ---------------- 01. List ----------------
function MemberList() {
  const userSchedules = SCHEDULES.filter(s => s.assignedTo === 'lucas');
  return (
    <div className="es-screen">
      <div style={{ height: 60 }} /> {/* room for status bar */}

      <div className="es-mobile-body">
        <div className="es-mobile-greeting">
          <div className="es-mobile-greet-eyebrow">Quinta · 14 mai</div>
          <div className="es-mobile-greet-title">Suas escalas</div>
          <div style={{ fontSize: 13, color: 'var(--fg-muted)', marginTop: 4 }}>
            <strong style={{ color: 'var(--brand-warm-hover)' }}>1 pendente</strong> · 2 confirmadas · 0 recusadas
          </div>
        </div>

        <div style={{ background: 'var(--brand-warm-soft)', borderRadius: 14, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18, color: '#5C3A07' }}>
          <span style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--brand-warm)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon name="zap" size={18} />
          </span>
          <div style={{ flex: 1, fontSize: 13, lineHeight: 1.4 }}>
            <strong>Confirme até quinta</strong><br />
            Culto da família · domingo às 19:00
          </div>
        </div>

        <div className="es-mobile-section-label">Esta semana</div>
        <ScheduleCard schedule={SCHEDULES[1]} />

        <div className="es-mobile-section-label">Próxima semana</div>
        <ScheduleCard schedule={SCHEDULES[0]} highlight />
        <ScheduleCard schedule={SCHEDULES[2]} />
      </div>

      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 64, display: 'flex', justifyContent: 'space-around', alignItems: 'center', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(14px) saturate(150%)', borderTop: '1px solid var(--border-subtle)', paddingBottom: 28 }}>
        <NavItem icon="calendar" label="Escalas" active />
        <NavItem icon="message" label="Mural" badge={3} />
        <NavItem icon="users" label="Pessoas" />
        <NavItem icon="user" label="Eu" />
      </div>
    </div>
  );
}

function NavItem({ icon, label, active, badge }) {
  return (
    <button style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, padding: '6px 14px', position: 'relative' }}>
      <span style={{ color: active ? 'var(--brand-primary)' : 'var(--fg-muted)' }}>
        <Icon name={icon} size={20} strokeWidth={active ? 2 : 1.5} />
      </span>
      <span style={{ fontSize: 10.5, fontWeight: 600, color: active ? 'var(--brand-primary)' : 'var(--fg-muted)' }}>{label}</span>
      {badge && (
        <span style={{ position: 'absolute', top: 2, right: 8, minWidth: 16, height: 16, padding: '0 4px', borderRadius: 999, background: 'var(--danger)', color: '#fff', fontSize: 9, fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 0 2px #fff' }}>{badge}</span>
      )}
    </button>
  );
}

function ScheduleCard({ schedule, highlight }) {
  const dateParts = schedule.date.split('·');
  const wd = dateParts[0].trim();
  const day = dateParts[1] ? dateParts[1].trim() : '';
  const [dayNum, monthAbbr] = day.split(' ');
  return (
    <div className="es-card" style={highlight ? { borderColor: 'var(--brand-primary)', boxShadow: '0 0 0 1px var(--brand-primary)' } : {}}>
      <div className="es-card-date" style={highlight ? { background: 'var(--brand-primary)', color: '#fff' } : {}}>
        <div className="month" style={highlight ? { color: '#fff', opacity: 0.85 } : {}}>{monthAbbr || 'mai'}</div>
        <div className="day">{dayNum || '?'}</div>
        <div className="wd" style={highlight ? { color: '#fff', opacity: 0.85 } : {}}>{wd}</div>
      </div>
      <div className="es-card-body">
        <div className="es-card-title">{schedule.title}</div>
        <div className="es-card-meta">{schedule.time} · {schedule.location}</div>
        <div className="es-card-tags">
          <Tag ministry={schedule.ministry === 'jovens' ? 'jovens' : 'louvor'}>{schedule.ministry === 'jovens' ? 'Jovens' : 'Louvor'}</Tag>
          <Badge variant="neutral">{schedule.role}</Badge>
          <StatusBadge status={schedule.status} />
        </div>
      </div>
    </div>
  );
}

// ---------------- 02. Detail · pending ----------------
function MemberDetailPending() {
  return (
    <DetailBody
      title="Culto da família"
      banner={
        <div className="es-status-banner es-status-pending">
          <span className="es-status-banner-icon"><Icon name="clock" size={18} /></span>
          <div style={{ flex: 1 }}>
            <div className="es-status-banner-title">Você é Vocal principal</div>
            <div className="es-status-banner-sub">Confirme até quinta — 13 mai · 18:00</div>
          </div>
        </div>
      }
      actions={<>
        <Button variant="secondary">Não posso</Button>
        <Button variant="mint" iconLeft="check">Confirmar</Button>
      </>}
    />
  );
}

// ---------------- 03. Confirm sheet ----------------
function MemberConfirmSheet() {
  return (
    <div style={{ height: '100%', position: 'relative' }}>
      <DetailBody title="Culto da família" banner={
        <div className="es-status-banner es-status-pending">
          <span className="es-status-banner-icon"><Icon name="clock" size={18} /></span>
          <div style={{ flex: 1 }}>
            <div className="es-status-banner-title">Você é Vocal principal</div>
            <div className="es-status-banner-sub">Confirme até quinta — 13 mai · 18:00</div>
          </div>
        </div>
      } />

      <div className="es-sheet-scrim">
        <div className="es-sheet">
          <div className="es-sheet-handle" />
          <div className="es-sheet-title">Confirmar presença?</div>
          <div className="es-sheet-sub">
            <strong>Culto da família</strong> · domingo · 19:00<br />
            Você precisa estar <strong>18:30</strong> no salão para passagem de som.
          </div>
          <div style={{ marginTop: 16, padding: 12, background: 'var(--brand-primary-soft)', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
            <Icon name="bell" size={16} color="var(--brand-primary-press)" />
            <div style={{ fontSize: 12.5, color: 'var(--brand-primary-press)', lineHeight: 1.4 }}>
              Vamos te lembrar 1h antes via push e às 17:00 via WhatsApp.
            </div>
          </div>
          <div className="es-sheet-actions">
            <Button variant="ghost" size="lg">Cancelar</Button>
            <Button variant="mint" size="lg" iconLeft="check">Confirmar</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- 04. Detail · confirmed ----------------
function MemberDetailConfirmed() {
  return (
    <DetailBody
      title="Culto da família"
      banner={
        <div className="es-status-banner es-status-confirmed">
          <span className="es-status-banner-icon"><Icon name="check" size={18} strokeWidth={2.5} /></span>
          <div style={{ flex: 1 }}>
            <div className="es-status-banner-title">Presença confirmada</div>
            <div className="es-status-banner-sub">Lembrete 1h antes · domingo às 18:00</div>
          </div>
        </div>
      }
      assignedStatusOverride="confirmed"
      actions={<>
        <Button variant="ghost" iconLeft="close">Cancelar confirmação</Button>
        <Button variant="primary" iconLeft="message">Avisar a equipe</Button>
      </>}
    />
  );
}

// ---------------- 05. Decline sheet ----------------
function MemberDeclineSheet() {
  const [reason, setReason] = React.useState('compromisso');
  const [sub, setSub] = React.useState(true);
  return (
    <div style={{ height: '100%', position: 'relative' }}>
      <DetailBody title="Culto da família" banner={
        <div className="es-status-banner es-status-pending">
          <span className="es-status-banner-icon"><Icon name="clock" size={18} /></span>
          <div style={{ flex: 1 }}>
            <div className="es-status-banner-title">Você é Vocal principal</div>
            <div className="es-status-banner-sub">Confirme até quinta — 13 mai · 18:00</div>
          </div>
        </div>
      } />

      <div className="es-sheet-scrim">
        <div className="es-sheet">
          <div className="es-sheet-handle" />
          <div className="es-sheet-title">Não pode estar?</div>
          <div className="es-sheet-sub">Sem problema — vamos avisar o líder e procurar substituto.</div>

          <div style={{ marginTop: 18, fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--fg-muted)' }}>Motivo</div>
          <div className="es-reason-chips">
            {[
              ['compromisso', 'Outro compromisso'],
              ['saude',       'Doente'],
              ['viagem',      'Viagem'],
              ['outro',       'Outro motivo'],
            ].map(([v, l]) => (
              <button key={v} className="es-reason-chip" data-active={reason === v || undefined} onClick={() => setReason(v)}>{l}</button>
            ))}
          </div>

          <textarea
            placeholder="Quer deixar uma mensagem para o André? (opcional)"
            style={{
              width: '100%', minHeight: 70, padding: 12,
              border: '1.5px solid var(--border-default)', borderRadius: 12,
              background: 'var(--bg-surface)', fontFamily: 'inherit', fontSize: 13,
              color: 'var(--fg-strong)', outline: 'none', resize: 'none', marginTop: 6,
            }}
            defaultValue="Tô com retiro de família esse fim de semana. Volto na próxima!"
          />

          <label style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '12px 14px', background: 'var(--brand-warm-soft)', borderRadius: 12, marginTop: 14, cursor: 'pointer' }}>
            <span className={`switch ${sub ? 'switch-active' : ''}`} data-checked={sub || undefined} style={{ marginTop: 2 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: '#5C3A07' }}>Sugerir um substituto?</div>
              <div style={{ fontSize: 12, color: '#5C3A07', opacity: 0.85, marginTop: 2, lineHeight: 1.4 }}>Você escolhe quem pode te substituir entre as opções sugeridas.</div>
            </div>
          </label>

          <div className="es-sheet-actions">
            <Button variant="ghost" size="lg">Cancelar</Button>
            <Button variant="danger" size="lg">Avisar líder</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- 06. Substitution picker ----------------
function MemberSubPicker() {
  const [selected, setSelected] = React.useState('julia');
  return (
    <div style={{ height: '100%', position: 'relative' }}>
      <DetailBody title="Sugerir substituto" banner={null} hideAssignedSection compact />

      <div className="es-sheet-scrim">
        <div className="es-sheet" style={{ maxHeight: '88%' }}>
          <div className="es-sheet-handle" />
          <div className="es-sheet-title">Quem pode te substituir?</div>
          <div className="es-sheet-sub">Sugestões baseadas em disponibilidade, função e histórico.</div>

          <div style={{ marginTop: 18 }}>
            {SUB_SUGGESTIONS.map(sug => {
              const person = PEOPLE[sug.person];
              const isSelected = selected === sug.person;
              return (
                <div key={sug.person} className="es-sub-card" data-selected={isSelected || undefined} onClick={() => setSelected(sug.person)}>
                  <div className="es-sub-card-head">
                    <Avatar name={person.name} color={person.color} size="md" />
                    <div className="es-sub-card-info">
                      <div className="es-sub-card-name">{person.name}</div>
                      <div className="es-sub-card-role">{person.role}</div>
                    </div>
                    <span className={`es-sub-card-score badge-${sug.fitColor}`} style={{
                      background: sug.fitColor === 'mint' ? 'var(--brand-mint-soft)' : sug.fitColor === 'warm' ? 'var(--brand-warm-soft)' : 'var(--bg-sunken)',
                      color:      sug.fitColor === 'mint' ? 'var(--brand-mint-hover)' : sug.fitColor === 'warm' ? 'var(--brand-warm-hover)' : 'var(--fg-muted)',
                    }}>
                      {sug.fit} · {sug.score}
                    </span>
                  </div>
                  <div className="es-sub-card-reasons">
                    {sug.reasons.map((r, i) => (
                      <div key={i} className="es-sub-card-reason">
                        <Icon name={r.icon} size={12} strokeWidth={2.5} color={r.icon === 'check' ? 'var(--brand-mint-hover)' : 'var(--brand-warm-hover)'} />
                        <span>{r.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
            <button style={{ width: '100%', padding: 12, background: 'transparent', border: '1.5px dashed var(--border-default)', borderRadius: 12, fontSize: 13, color: 'var(--fg-muted)', cursor: 'pointer' }}>
              <Icon name="users" size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Ver todos os vocais disponíveis (8)
            </button>
          </div>

          <div className="es-sheet-actions">
            <Button variant="ghost" size="lg">Voltar</Button>
            <Button variant="primary" size="lg" iconRight="arrowRight">Enviar pedido</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- 07. Substitution pending ----------------
function MemberSubPending() {
  return (
    <DetailBody
      title="Culto da família"
      banner={
        <div className="es-status-banner es-status-sub-pending">
          <span className="es-status-banner-icon"><Icon name="loader" size={18} /></span>
          <div style={{ flex: 1 }}>
            <div className="es-status-banner-title">Aguardando Júlia confirmar</div>
            <div className="es-status-banner-sub">Pedido enviado · 14 mai às 09:42</div>
          </div>
        </div>
      }
      extraSection={
        <div className="es-block">
          <div style={{ padding: '14px 14px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--fg-muted)' }}>Status do pedido</div>
            <button style={{ fontSize: 12, fontWeight: 600, color: 'var(--brand-primary)' }}>Atualizar</button>
          </div>
          <div style={{ padding: '0 18px 14px' }}>
            <div className="es-timeline">
              <div className="es-timeline-item" data-status="done">
                <div className="es-timeline-time">14 MAI · 09:42</div>
                <div className="es-timeline-title">Você pediu substituição</div>
                <div className="es-timeline-sub">Júlia Santos foi notificada por push e e-mail.</div>
              </div>
              <div className="es-timeline-item" data-status="active">
                <div className="es-timeline-time">14 MAI · 09:43</div>
                <div className="es-timeline-title">Aguardando resposta da Júlia</div>
                <div className="es-timeline-sub">Lembrete automático em 24h se não responder.</div>
              </div>
              <div className="es-timeline-item">
                <div className="es-timeline-time">PRÓXIMO</div>
                <div className="es-timeline-title">André (líder) é notificado</div>
                <div className="es-timeline-sub">Quando alguém confirmar — ou se passarem 48h sem resposta.</div>
              </div>
            </div>
          </div>
        </div>
      }
      actions={<>
        <Button variant="secondary" full iconLeft="close">Cancelar pedido</Button>
      </>}
    />
  );
}

// ---------------- 08. Conflict warning ----------------
function MemberConflictWarning() {
  return (
    <DetailBody
      title="Culto da família"
      banner={
        <div className="es-status-banner es-status-danger">
          <span className="es-status-banner-icon"><Icon name="warning" size={18} /></span>
          <div style={{ flex: 1 }}>
            <div className="es-status-banner-title">Conflito detectado</div>
            <div className="es-status-banner-sub">Você já está em outra escala neste horário.</div>
          </div>
        </div>
      }
      extraSection={
        <div style={{ background: 'var(--bg-surface)', border: '1.5px solid var(--danger)', borderRadius: 14, padding: 14, marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--danger)' }}>
            <Icon name="warning" size={12} strokeWidth={2.5} />
            Sobreposição de horário
          </div>
          <div style={{ marginTop: 10, fontSize: 14, fontWeight: 600, color: 'var(--fg-strong)' }}>Reunião de oração</div>
          <div style={{ fontSize: 12.5, color: 'var(--fg-muted)', marginTop: 2 }}>Domingo · 18:30 – 19:30 · Sala 2</div>
          <div style={{ marginTop: 10, padding: 10, background: 'var(--bg-canvas)', borderRadius: 8, fontSize: 12, color: 'var(--fg-default)', lineHeight: 1.5 }}>
            <strong>Sugestão:</strong> a reunião de oração tem 3 outros vocais escalados. Aqui você é o vocal principal — recomendamos manter esta.
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
            <Button variant="secondary" size="sm">Manter as duas</Button>
            <Button variant="primary" size="sm" iconLeft="check">Sair da reunião</Button>
          </div>
        </div>
      }
      actions={<>
        <Button variant="secondary">Não posso</Button>
        <Button variant="mint" iconLeft="check">Confirmar mesmo assim</Button>
      </>}
    />
  );
}

// ---------------- Shared detail body ----------------
function DetailBody({ title, banner, actions, extraSection, assignedStatusOverride, hideAssignedSection, compact }) {
  return (
    <div className="es-screen">
      <header className="es-mobile-header" style={{ marginTop: 60 }}>
        <button className="es-mobile-header-icon" aria-label="voltar"><Icon name="arrowLeft" size={16} /></button>
        <div className="es-mobile-header-title">{title}</div>
        <button className="es-mobile-header-icon" aria-label="opções"><Icon name="more" size={16} /></button>
      </header>

      <div className="es-mobile-body">
        {banner}

        {!hideAssignedSection && (
          <>
            <div className="es-block">
              <div className="es-block-row">
                <span className="es-block-row-icon"><Icon name="calendar" size={16} /></span>
                <div style={{ flex: 1 }}>
                  <div className="es-block-row-label">Quando</div>
                  <div className="es-block-row-value">{SCH.fullDate}</div>
                  <div className="es-block-row-sub">{SCH.time} · Chegar {SCH.callTime}</div>
                </div>
              </div>
              <div className="es-block-row">
                <span className="es-block-row-icon"><Icon name="home" size={16} /></span>
                <div style={{ flex: 1 }}>
                  <div className="es-block-row-label">Onde</div>
                  <div className="es-block-row-value">{SCH.location}</div>
                  <div className="es-block-row-sub">Igreja Vida Nova · Campinas</div>
                </div>
              </div>
              <div className="es-block-row">
                <span className="es-block-row-icon"><Icon name="user" size={16} /></span>
                <div style={{ flex: 1 }}>
                  <div className="es-block-row-label">Líder do dia</div>
                  <div className="es-block-row-value">{PEOPLE[SCH.leadBy].name}</div>
                </div>
                <button style={{ width: 32, height: 32, borderRadius: 999, background: 'var(--bg-sunken)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brand-primary)' }} aria-label="conversar">
                  <Icon name="message" size={14} />
                </button>
              </div>
            </div>

            <div className="es-mobile-section-label">Equipe ({SCH.team.length})</div>
            <div className="es-block">
              {SCH.team.map((t, i) => {
                const p = PEOPLE[t.person];
                const isMe = t.person === 'lucas';
                const status = isMe && assignedStatusOverride ? assignedStatusOverride : t.status;
                return (
                  <div key={i} className="es-team-row">
                    <Avatar name={p.name} color={p.color} size="md" />
                    <div className="es-team-row-info">
                      <div className="es-team-row-name">{p.name}{isMe && ' · você'}</div>
                      <div className="es-team-row-role">{t.role}</div>
                    </div>
                    {status && <StatusBadge status={status} />}
                  </div>
                );
              })}
            </div>

            {!compact && (
              <>
                <div className="es-mobile-section-label">Repertório</div>
                <div className="es-block">
                  {SCH.repertoire.map((song, i) => (
                    <div key={i} className="es-song-row">
                      <span className="es-song-num">{String(i + 1).padStart(2, '0')}</span>
                      <span className="es-song-title">{song.song}</span>
                      <span className="es-song-meta">{song.key} · {song.duration}</span>
                    </div>
                  ))}
                </div>

                <div className="es-mobile-section-label">Notas do líder</div>
                <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 14, padding: 14, fontSize: 13, color: 'var(--fg-default)', lineHeight: 1.55 }}>
                  {SCH.notes}
                </div>
              </>
            )}
          </>
        )}

        {extraSection}
      </div>

      {actions && <div className="es-mobile-actions">{actions}</div>}
    </div>
  );
}

Object.assign(window, {
  MemberList, MemberDetailPending, MemberConfirmSheet, MemberDetailConfirmed,
  MemberDeclineSheet, MemberSubPicker, MemberSubPending, MemberConflictWarning,
  StatusBadge,
});
