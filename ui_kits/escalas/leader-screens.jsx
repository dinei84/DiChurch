/* global React, PEOPLE, SCHEDULES, CONFLICTS, Icon, Button, IconButton, Badge, Tag, Avatar, AvatarStack, Card, StatusBadge */

// =============================================================================
// DiChurch · Escalas · Leader screens (desktop)
// =============================================================================

function LeaderShell({ active = 'escalas', children, title, action }) {
  return (
    <div className="es-leader">
      <aside className="es-leader-sidebar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 8px 18px' }}>
          <svg width="28" height="28" viewBox="0 0 48 48"><rect x="2" y="2" width="44" height="44" rx="10" fill="var(--brand-primary)" /><path d="M14 13.5h11.2c6.4 0 11.3 4.6 11.3 10.5S31.6 34.5 25.2 34.5H14V13.5z" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round" /><circle cx="35.5" cy="14" r="3" fill="var(--brand-mint)"/></svg>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--fg-strong)', letterSpacing: '-0.018em' }}>Igreja Vida Nova</div>
            <div style={{ fontSize: 10.5, color: 'var(--fg-muted)' }}>Renata · admin</div>
          </div>
        </div>

        <div className="input input-sm" style={{ marginBottom: 14, background: 'var(--bg-sunken)', borderColor: 'transparent' }}>
          <Icon name="search" size={14} color="var(--fg-muted)" />
          <span style={{ flex: 1, color: 'var(--fg-muted)' }}>Buscar</span>
          <span className="kbd">⌘K</span>
        </div>

        {[
          { id: 'home', icon: 'home', label: 'Início' },
          { id: 'escalas', icon: 'calendar', label: 'Escalas', count: 12 },
          { id: 'pessoas', icon: 'users', label: 'Pessoas' },
          { id: 'mural', icon: 'message', label: 'Mural', count: 4 },
          { id: 'financeiro', icon: 'externalLink', label: 'Financeiro' },
        ].map(it => (
          <div key={it.id} className="sidebar-item" data-active={active === it.id || undefined}>
            <span className="sidebar-item-icon"><Icon name={it.icon} size={16} /></span>
            <span>{it.label}</span>
            {it.count && <span className="sidebar-item-count">{it.count}</span>}
          </div>
        ))}
      </aside>

      <div className="es-leader-main">
        <header className="es-leader-topbar">
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg-strong)' }}>{title}</div>
          <div style={{ flex: 1 }} />
          {action}
          <IconButton icon="bell" label="Notificações" badge={3} />
          <Avatar name="Renata Ferreira" color="#4F46E5" size="sm" />
        </header>

        <div className="es-leader-content">{children}</div>
      </div>
    </div>
  );
}

// ---------------- 01. Leader · Overview ----------------
function LeaderOverview() {
  return (
    <LeaderShell title="Escalas" action={<Button iconLeft="plus">Nova escala</Button>}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 18 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--fg-muted)' }}>Semana de 12 a 18 de maio</div>
          <h1 style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.028em', marginTop: 4 }}>Esta semana</h1>
        </div>
        <div className="row">
          <div className="segmented">
            <button data-active>Semana</button>
            <button>Mês</button>
            <button>Lista</button>
          </div>
          <div className="input input-sm" style={{ width: 200 }}>
            <Icon name="filter" size={14} color="var(--fg-muted)" />
            <span style={{ flex: 1, color: 'var(--fg-muted)' }}>Filtrar por ministério</span>
            <Icon name="chevronDown" size={14} color="var(--fg-muted)" />
          </div>
        </div>
      </div>

      <div className="es-kpi-row">
        <div className="es-kpi">
          <div className="es-kpi-label">Escalas na semana</div>
          <div className="es-kpi-value">7</div>
          <div className="es-kpi-meta" style={{ color: 'var(--fg-muted)' }}>4 confirmadas · 3 com pendências</div>
        </div>
        <div className="es-kpi">
          <div className="es-kpi-label">Confirmações</div>
          <div className="es-kpi-value">68<span style={{ fontSize: 16, color: 'var(--fg-muted)' }}>%</span></div>
          <div className="es-kpi-meta" style={{ color: 'var(--brand-mint-hover)' }}>↑ 12% vs. semana passada</div>
        </div>
        <div className="es-kpi" style={{ borderTop: '2px solid var(--danger)' }}>
          <div className="es-kpi-label">Conflitos abertos</div>
          <div className="es-kpi-value">2</div>
          <div className="es-kpi-meta" style={{ color: 'var(--danger)' }}>1 sem cobertura · 1 sobrecarga</div>
        </div>
        <div className="es-kpi">
          <div className="es-kpi-label">Voluntários ativos</div>
          <div className="es-kpi-value">38</div>
          <div className="es-kpi-meta" style={{ color: 'var(--fg-muted)' }}>de 142 membros · 26%</div>
        </div>
      </div>

      <table className="es-leader-table">
        <thead>
          <tr>
            <th style={{ width: 120 }}>Data</th>
            <th>Evento</th>
            <th>Ministério</th>
            <th>Equipe</th>
            <th>Status</th>
            <th style={{ width: 60 }}></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <div style={{ fontWeight: 600, color: 'var(--fg-strong)' }}>qua · 13 mai</div>
              <div className="mono" style={{ fontSize: 11, color: 'var(--fg-muted)' }}>19:30</div>
            </td>
            <td><div style={{ fontWeight: 500 }}>Reunião de oração</div><div className="muted" style={{ fontSize: 12 }}>Sala 2 · 60 min</div></td>
            <td><Tag ministry="louvor">Louvor</Tag></td>
            <td>
              <AvatarStack people={[PEOPLE.lucas, PEOPLE.andre]} size="sm" />
            </td>
            <td><Badge variant="mint"><Icon name="check" size={11} strokeWidth={2.5} />Tudo certo</Badge></td>
            <td><IconButton icon="chevronRight" label="Abrir" size="sm" /></td>
          </tr>
          <tr style={{ background: 'rgba(245,158,11,0.04)' }}>
            <td>
              <div style={{ fontWeight: 600, color: 'var(--fg-strong)' }}>dom · 17 mai</div>
              <div className="mono" style={{ fontSize: 11, color: 'var(--fg-muted)' }}>19:00</div>
            </td>
            <td><div style={{ fontWeight: 500 }}>Culto da família</div><div className="muted" style={{ fontSize: 12 }}>Salão principal · 120 min</div></td>
            <td><Tag ministry="louvor">Louvor</Tag></td>
            <td>
              <AvatarStack people={[PEOPLE.andre, PEOPLE.lucas, PEOPLE.carla, PEOPLE.felipe, PEOPLE.pedro, PEOPLE.thiago]} size="sm" max={5} />
            </td>
            <td><Badge variant="warm"><Icon name="clock" size={11} />2 pendentes</Badge></td>
            <td><IconButton icon="chevronRight" label="Abrir" size="sm" /></td>
          </tr>
          <tr style={{ background: 'rgba(224,62,62,0.04)' }}>
            <td>
              <div style={{ fontWeight: 600, color: 'var(--fg-strong)' }}>sex · 22 mai</div>
              <div className="mono" style={{ fontSize: 11, color: 'var(--fg-muted)' }}>20:00</div>
            </td>
            <td><div style={{ fontWeight: 500 }}>Culto de jovens</div><div className="muted" style={{ fontSize: 12 }}>Salão principal · 120 min</div></td>
            <td><Tag ministry="jovens">Jovens</Tag></td>
            <td>
              <AvatarStack people={[PEOPLE.andre, PEOPLE.julia, PEOPLE.lucas]} size="sm" />
            </td>
            <td><Badge variant="danger"><Icon name="warning" size={11} />Conflito</Badge></td>
            <td><IconButton icon="chevronRight" label="Abrir" size="sm" /></td>
          </tr>
          <tr>
            <td>
              <div style={{ fontWeight: 600, color: 'var(--fg-strong)' }}>sáb · 23 mai</div>
              <div className="mono" style={{ fontSize: 11, color: 'var(--fg-muted)' }}>09:00</div>
            </td>
            <td><div style={{ fontWeight: 500 }}>Encontro Kids</div><div className="muted" style={{ fontSize: 12 }}>Sala kids · 90 min</div></td>
            <td><Tag ministry="kids">Kids</Tag></td>
            <td>
              <AvatarStack people={[PEOPLE.mariana, PEOPLE.carla]} size="sm" />
            </td>
            <td><Badge variant="mint"><Icon name="check" size={11} strokeWidth={2.5} />Tudo certo</Badge></td>
            <td><IconButton icon="chevronRight" label="Abrir" size="sm" /></td>
          </tr>
        </tbody>
      </table>
    </LeaderShell>
  );
}

// ---------------- 02. Leader · Schedule detail ----------------
function LeaderScheduleDetail() {
  const sch = SCHEDULES[0];
  return (
    <LeaderShell title="Escalas / Culto da família" action={<>
      <Button variant="ghost" iconLeft="copy">Duplicar</Button>
      <Button variant="secondary" iconLeft="edit">Editar</Button>
    </>}>
      <div className="breadcrumbs" style={{ marginBottom: 8 }}>
        <a>Escalas</a>
        <span className="crumb-sep">/</span>
        <span className="crumb-current">Culto da família · 17 mai</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.028em' }}>{sch.title}</h1>
          <div className="muted" style={{ fontSize: 14, marginTop: 4 }}>{sch.fullDate} · {sch.time} · {sch.location}</div>
        </div>
        <div className="row">
          <Tag ministry="louvor">Louvor</Tag>
          <Badge variant="warm"><Icon name="clock" size={11} />2 pendentes</Badge>
        </div>
      </div>

      <div className="es-leader-split">
        <div className="es-leader-panel">
          <div className="es-leader-panel-head">
            <div className="es-leader-panel-title">Equipe escalada</div>
            <Button variant="ghost" size="sm" iconLeft="plus">Adicionar</Button>
          </div>
          <div>
            {sch.team.map((t, i) => {
              const p = PEOPLE[t.person];
              return (
                <div key={i} className="es-team-row" style={{ padding: '14px 18px' }}>
                  <Avatar name={p.name} color={p.color} size="md" />
                  <div className="es-team-row-info">
                    <div className="es-team-row-name">{p.name}</div>
                    <div className="es-team-row-role">{t.role}</div>
                  </div>
                  {t.status && <StatusBadge status={t.status} />}
                  <IconButton icon="more" label="Ações" size="sm" />
                </div>
              );
            })}
          </div>
        </div>

        <div className="stack-md">
          <div className="es-leader-panel">
            <div className="es-leader-panel-head">
              <div className="es-leader-panel-title">Detalhes</div>
            </div>
            <div className="stack-sm" style={{ padding: 16 }}>
              <DetailRow label="Local" value={sch.location} icon="home" />
              <DetailRow label="Chegada" value={`${sch.callTime} (30 min antes)`} icon="clock" />
              <DetailRow label="Repertório" value={`${sch.repertoire.length} músicas`} icon="music" />
              <DetailRow label="Líder" value={PEOPLE[sch.leadBy].name} icon="user" />
            </div>
          </div>

          <div className="es-leader-panel" style={{ borderColor: 'var(--brand-warm)', background: 'var(--brand-warm-soft)' }}>
            <div style={{ padding: 16 }}>
              <div className="row" style={{ alignItems: 'flex-start', gap: 10 }}>
                <span style={{ width: 32, height: 32, borderRadius: 10, background: 'var(--brand-warm)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon name="zap" size={16} />
                </span>
                <div style={{ flex: 1, color: '#5C3A07' }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700 }}>Sugestão automática</div>
                  <div style={{ fontSize: 12.5, marginTop: 4, lineHeight: 1.5 }}>Lucas ainda não confirmou — você quer enviar um lembrete agora ou já buscar substituto?</div>
                  <div className="row row-tight" style={{ marginTop: 10 }}>
                    <Button variant="secondary" size="sm" iconLeft="bell">Enviar lembrete</Button>
                    <Button variant="warm" size="sm" iconLeft="users">Sugerir substituto</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="es-leader-panel">
            <div className="es-leader-panel-head">
              <div className="es-leader-panel-title">Histórico</div>
            </div>
            <div style={{ padding: '12px 18px' }}>
              <div className="es-timeline">
                <div className="es-timeline-item" data-status="done">
                  <div className="es-timeline-time">HÁ 2 DIAS · 16:20</div>
                  <div className="es-timeline-title">Carla confirmou presença</div>
                </div>
                <div className="es-timeline-item" data-status="done">
                  <div className="es-timeline-time">HÁ 3 DIAS · 09:14</div>
                  <div className="es-timeline-title">Felipe confirmou presença</div>
                </div>
                <div className="es-timeline-item" data-status="done">
                  <div className="es-timeline-time">HÁ 4 DIAS · 21:05</div>
                  <div className="es-timeline-title">Renata criou a escala</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LeaderShell>
  );
}

function DetailRow({ label, value, icon }) {
  return (
    <div className="row">
      <span style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--bg-sunken)', color: 'var(--fg-muted)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon name={icon} size={14} />
      </span>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--fg-muted)' }}>{label}</div>
        <div style={{ fontSize: 13, color: 'var(--fg-strong)', fontWeight: 500 }}>{value}</div>
      </div>
    </div>
  );
}

// ---------------- 03. Leader · Conflicts panel ----------------
function LeaderConflicts() {
  return (
    <LeaderShell title="Conflitos" action={<Button variant="secondary" iconLeft="filter">Filtrar</Button>}>
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--danger)' }}>Atenção necessária</div>
        <h1 style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.028em', marginTop: 4 }}>4 itens nesta semana</h1>
        <p className="muted" style={{ fontSize: 14, marginTop: 6, maxWidth: 580, lineHeight: 1.5 }}>
          Detectamos automaticamente situações que podem comprometer o domingo. Cada uma tem uma sugestão pronta — você só precisa aprovar.
        </p>
      </div>

      <div className="row" style={{ marginBottom: 16 }}>
        <Chip active>Todos (4)</Chip>
        <Chip>Sem cobertura (1)</Chip>
        <Chip>Sobrecarga (1)</Chip>
        <Chip>Pendência (1)</Chip>
        <Chip>Sugestão (1)</Chip>
      </div>

      <div>
        {CONFLICTS.map(c => (
          <div key={c.id} className={`es-conflict-card ${c.severity}`}>
            <span className="es-conflict-icon">
              <Icon name={c.severity === 'danger' ? 'warning' : c.severity === 'warning' ? 'clock' : 'info'} size={18} strokeWidth={2} />
            </span>
            <div className="es-conflict-info">
              <div className="es-conflict-title">{c.title}</div>
              <div className="es-conflict-desc">{c.desc}</div>
              {c.suggestion && (
                <div className="es-conflict-suggest">
                  <Icon name="zap" size={12} strokeWidth={2.5} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                  {c.suggestion}
                </div>
              )}
              <div className="es-conflict-actions">
                <Button variant="primary" size="sm" iconLeft="check">{c.action}</Button>
                <Button variant="ghost" size="sm">Ver detalhes</Button>
                <Button variant="ghost" size="sm">Ignorar</Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 32, padding: 20, background: 'var(--brand-primary-soft)', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--brand-primary)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon name="zap" size={22} strokeWidth={2} />
        </span>
        <div style={{ flex: 1, color: 'var(--brand-primary-press)' }}>
          <div style={{ fontSize: 14, fontWeight: 700 }}>Resolver tudo de uma vez</div>
          <div style={{ fontSize: 12.5, opacity: 0.85, marginTop: 4 }}>Aplique as 3 sugestões pendentes em um clique. Você revisa cada mudança antes de salvar.</div>
        </div>
        <Button>Aplicar sugestões</Button>
      </div>
    </LeaderShell>
  );
}

Object.assign(window, {
  LeaderShell, LeaderOverview, LeaderScheduleDetail, LeaderConflicts,
});
