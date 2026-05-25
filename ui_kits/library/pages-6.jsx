/* global React, Icon, Button, IconButton, Field, Input, Badge, Tag, Chip, Avatar, AvatarStack, Card, Alert, Skeleton, Spinner, Progress, EmptyState, Divider, Kbd, DocSection, DocBlock, DocAnatomy, DocDo, DocDont */

// =============================================================================
// PAGE · TABLES & LISTS
// =============================================================================
function PageTables() {
  const rows = [
    { name: 'Lucas Almeida',   ministry: 'louvor',   last: '11/05', status: 'mint',   statusLabel: 'Confirmado' },
    { name: 'Mariana Costa',   ministry: 'recepcao', last: '04/05', status: 'neutral', statusLabel: 'Pendente' },
    { name: 'Felipe Souza',    ministry: 'midia',    last: '27/04', status: 'warm',   statusLabel: 'Aniversário' },
    { name: 'Renata Ferreira', ministry: 'ensino',   last: '11/05', status: 'mint',   statusLabel: 'Confirmado' },
    { name: 'Pedro Oliveira',  ministry: 'kids',     last: '—',     status: 'danger', statusLabel: 'Conflito' },
  ];

  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>10 · Dados</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Tables &amp; lists</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        A estrutura padrão para dados. Tabela quando há colunas comparáveis, lista quando há fluxo vertical com hierarquia.
      </p>

      <DocSection title="Tabela · padrão" lead="Sticky header, hover row, sort por coluna, last-column sem borda.">
        <DocBlock title="Membros · 5 colunas com ações ao fim" fullBleed>
          <div className="card card-flat" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', padding: '12px 14px', borderBottom: '1px solid var(--border-subtle)', gap: 8 }}>
              <Input size="sm" leadingIcon="search" placeholder="Buscar membros…" style={{ width: 280 }} />
              <Chip leading="plus">Filtrar</Chip>
              <span className="spacer" />
              <span className="muted" style={{ fontSize: 'var(--fs-xs)' }}>5 de 142</span>
              <IconButton icon="download" size="sm" />
              <IconButton icon="more" size="sm" />
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th style={{ width: 30 }}><input type="checkbox" style={{ accentColor: 'var(--brand-primary)' }} /></th>
                  <th>Nome <Icon name="chevronDown" size={11} style={{ verticalAlign: 'middle', marginLeft: 4 }} /></th>
                  <th>Ministério</th>
                  <th>Última escala</th>
                  <th>Status</th>
                  <th style={{ width: 40 }}></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.name}>
                    <td><input type="checkbox" style={{ accentColor: 'var(--brand-primary)' }} /></td>
                    <td className="td-strong">
                      <div className="row"><Avatar name={r.name} size="sm" />{r.name}</div>
                    </td>
                    <td><Tag ministry={r.ministry}>{r.ministry === 'louvor' ? 'Louvor' : r.ministry === 'recepcao' ? 'Recepção' : r.ministry === 'midia' ? 'Mídia' : r.ministry === 'ensino' ? 'Ensino' : 'Kids'}</Tag></td>
                    <td className="mono muted">{r.last}</td>
                    <td><Badge variant={r.status} dot={r.status === 'mint'}>{r.statusLabel}</Badge></td>
                    <td><IconButton icon="more" size="sm" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ display: 'flex', alignItems: 'center', padding: '10px 14px', borderTop: '1px solid var(--border-subtle)', gap: 8, fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)' }}>
              <span>Página 1 de 29</span>
              <span className="spacer" />
              <Button size="sm" variant="ghost" iconLeft="arrowLeft" disabled>Anterior</Button>
              <Button size="sm" variant="ghost" iconRight="arrowRight">Próxima</Button>
            </div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Tabela · densidade compacta" lead="Para listas longas onde a leitura horizontal é prioridade.">
        <DocBlock title="Histórico financeiro · valores tabular-nums">
          <div className="card card-flat" style={{ padding: 0, overflow: 'hidden' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Descrição</th>
                  <th>Categoria</th>
                  <th style={{ textAlign: 'right' }}>Valor</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['11 mai 2026', 'Dízimo · Lucas Almeida',         'Entrada · dízimo', '+450,00', 'mint'],
                  ['11 mai 2026', 'Oferta · Culto manhã',            'Entrada · oferta', '+2.840,00', 'mint'],
                  ['09 mai 2026', 'Material de louvor · cabos',     'Saída · louvor',   '-180,50', 'danger'],
                  ['07 mai 2026', 'Aluguel · maio',                  'Saída · operacional', '-3.200,00', 'danger'],
                  ['04 mai 2026', 'Doação anônima',                  'Entrada · doação', '+1.000,00', 'mint'],
                ].map((row, i) => (
                  <tr key={i}>
                    <td className="mono muted">{row[0]}</td>
                    <td className="td-strong">{row[1]}</td>
                    <td><span className="muted">{row[2]}</span></td>
                    <td className="td-numeric" style={{ color: row[4] === 'mint' ? 'var(--brand-mint-hover)' : 'var(--danger)', fontWeight: 600 }}>R$ {row[3]}</td>
                  </tr>
                ))}
                <tr style={{ background: 'var(--bg-sunken)' }}>
                  <td colSpan="3" className="td-strong">Saldo de maio</td>
                  <td className="td-numeric" style={{ color: 'var(--brand-mint-hover)', fontWeight: 700 }}>R$ +909,50</td>
                </tr>
              </tbody>
            </table>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Lista rica" lead="Linhas com avatar + título + meta + ação. Usada quando colunas seriam exageradas.">
        <DocBlock title="Conversas recentes">
          <div className="card card-flat" style={{ padding: 0 }}>
            {[
              { name: 'Time de louvor',     last: 'Mariana: domingo está confirmado',  time: '14:32', unread: 3,  pinned: true },
              { name: 'Equipe administrativa', last: 'Pedro: enviei o relatório',       time: '11:18', unread: 0 },
              { name: 'Renata Ferreira',    last: 'Você: posso passar o material hoje?', time: 'ontem', unread: 0 },
              { name: 'Voluntários · kids', last: 'Luciana adicionou 2 fotos',         time: 'ontem', unread: 12, pinned: false },
              { name: 'Lucas Almeida',      last: 'Lucas: obrigado!',                  time: '08/05', unread: 0 },
            ].map((c, i, arr) => (
              <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderBottom: i < arr.length - 1 ? '1px solid var(--border-subtle)' : 'none', cursor: 'pointer' }}>
                <Avatar name={c.name} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="row" style={{ gap: 6 }}>
                    <span style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--fg-strong)' }}>{c.name}</span>
                    {c.pinned && <Icon name="pin" size={12} color="var(--fg-muted)" />}
                  </div>
                  <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: 2 }}>{c.last}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                  <span className="mono" style={{ fontSize: 'var(--fs-2xs)', color: 'var(--fg-muted)' }}>{c.time}</span>
                  {c.unread > 0 && <span className="badge badge-solid-primary" style={{ fontSize: 10 }}>{c.unread}</span>}
                </div>
              </div>
            ))}
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Estados">
        <DocBlock title="Loading · 4 linhas pulsando · empty · zero">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <Card flat>
              <div className="muted" style={{ fontSize: 'var(--fs-xs)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>Loading</div>
              <table className="table">
                <thead><tr><th>Nome</th><th>Min.</th><th>Status</th></tr></thead>
                <tbody>{[1,2,3,4].map((i) => (
                  <tr key={i}>
                    <td><div className="row"><Skeleton w={24} h={24} circle /><Skeleton w={100} h={12} /></div></td>
                    <td><Skeleton w={50} h={16} style={{ borderRadius: 999 }} /></td>
                    <td><Skeleton w={70} h={16} style={{ borderRadius: 999 }} /></td>
                  </tr>
                ))}</tbody>
              </table>
            </Card>
            <Card flat style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
              <EmptyState icon="filter" title="Nenhum membro corresponde" body="3 filtros ativos." actions={<Button size="sm" variant="ghost">Limpar filtros</Button>} />
            </Card>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Currency e datas alinhados à direita com tabular-nums.</DocDo>
          <DocDont>Currency centralizada — vira papinha.</DocDont>
          <DocDo>Sticky header em tabelas longas.</DocDo>
          <DocDont>Header rolando junto, sumindo no scroll.</DocDont>
          <DocDo>Última coluna de ações sem borda à direita (col estreita).</DocDo>
          <DocDont>"Mais" como célula visível em cada linha do mobile.</DocDont>
          <DocDo>Em mobile, table vira lista rica (cards verticais).</DocDo>
          <DocDont>Tabela com scroll horizontal em mobile.</DocDont>
        </div>
      </DocSection>
    </div>
  );
}

// =============================================================================
// PAGE · KPI WIDGETS
// =============================================================================
function PageKPI() {
  const Sparkline = ({ data, color = 'var(--brand-primary)', height = 28 }) => {
    const max = Math.max(...data), min = Math.min(...data);
    const range = max - min || 1;
    const pts = data.map((v, i) => `${(i / (data.length - 1)) * 100},${100 - ((v - min) / range) * 100}`).join(' ');
    return (
      <svg width="100%" height={height} viewBox="0 0 100 100" preserveAspectRatio="none" style={{ display: 'block' }}>
        <polyline points={pts} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <polygon points={`0,100 ${pts} 100,100`} fill={color} opacity="0.10" />
      </svg>
    );
  };

  const KPI = ({ label, value, delta, deltaPositive, sub, spark, sparkColor }) => (
    <Card flat>
      <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
      <div className="row" style={{ alignItems: 'baseline', marginTop: 8 }}>
        <span style={{ fontSize: 'var(--fs-3xl)', fontWeight: 700, letterSpacing: '-0.022em', fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums', color: 'var(--fg-strong)' }}>{value}</span>
        {delta && (
          <span className="row row-tight" style={{ fontSize: 'var(--fs-xs)', fontWeight: 600, color: deltaPositive ? 'var(--brand-mint-hover)' : 'var(--danger)' }}>
            <Icon name={deltaPositive ? 'chevronUp' : 'chevronDown'} size={12} />{delta}
          </span>
        )}
      </div>
      {sub && <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)', marginTop: 4 }}>{sub}</div>}
      {spark && <div style={{ marginTop: 14 }}><Sparkline data={spark} color={sparkColor} /></div>}
    </Card>
  );

  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>10 · Dados</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>KPI widgets</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        Cartões que mostram um número-chave + delta + tendência. Mora em dashboards e em headers de relatórios.
      </p>

      <DocSection title="KPI row · 4 em fileira" lead="Padrão de dashboard. Cada um respira: 1 label, 1 valor, 1 delta, 1 spark.">
        <DocBlock title="Dashboard topo">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
            <KPI label="Membros ativos" value="142" delta="+8 este mês" deltaPositive sub="3 visitantes a confirmar" spark={[8,9,10,12,14,18,22]} />
            <KPI label="Escalas próximas" value="8" delta="2 sem voluntários" deltaPositive={false} sub="próximas 2 semanas" spark={[3,5,4,6,7,9,8]} sparkColor="var(--brand-warm)" />
            <KPI label="Doações de maio" value="R$ 4.250" delta="+12% vs abril" deltaPositive sub="Meta R$ 6.000 (71%)" spark={[1.2,1.8,2.1,2.6,3.2,3.8,4.25]} sparkColor="var(--brand-mint)" />
            <KPI label="Mensagens não lidas" value="23" delta="–4 vs ontem" deltaPositive sub="Comunicação geral" spark={[35,40,32,28,25,23,23]} sparkColor="var(--neutral-500)" />
          </div>
        </DocBlock>

        <DocBlock title="2 em fileira · mais respiração">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
            <KPI label="Frequência média" value="78%" delta="+3,2% vs trimestre" deltaPositive sub="Domingo manhã · últimos 3 cultos" spark={[70,72,74,76,75,78,78]} />
            <KPI label="Taxa de retenção" value="92%" delta="estável" deltaPositive sub="Membros ativos há 90+ dias" spark={[88,90,92,91,92,93,92]} sparkColor="var(--brand-mint)" />
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="KPI · single hero" lead="Quando o número é A MÉTRICA da página. Mais respiração, mais peso tipográfico.">
        <Card flat style={{ padding: 28 }}>
          <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Doações de maio</div>
          <div className="row" style={{ alignItems: 'baseline', marginTop: 12, gap: 16 }}>
            <span style={{ fontSize: 56, fontWeight: 700, letterSpacing: '-0.028em', fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums', color: 'var(--fg-strong)', lineHeight: 1 }}>R$ 4.250,00</span>
            <Badge variant="mint" dot>+12% vs abril</Badge>
          </div>
          <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--fg-muted)', marginTop: 8 }}>Meta R$ 6.000,00 · 71% concluído</div>
          <div style={{ marginTop: 16, maxWidth: 480 }}><Progress value={4250} max={6000} variant="mint" /></div>
        </Card>
      </DocSection>

      <DocSection title="KPI · com comparação" lead="Quando você quer mostrar o número atual ao lado do anterior.">
        <Card flat>
          <div className="row" style={{ alignItems: 'flex-start' }}>
            <div style={{ flex: 1, paddingRight: 16, borderRight: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Esta semana</div>
              <div style={{ fontSize: 'var(--fs-3xl)', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--fg-strong)', marginTop: 6 }}>142</div>
              <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)', marginTop: 4 }}>presenças confirmadas</div>
            </div>
            <div style={{ flex: 1, paddingLeft: 16 }}>
              <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Semana passada</div>
              <div style={{ fontSize: 'var(--fs-3xl)', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--fg-muted)', marginTop: 6 }}>128</div>
              <div className="row row-tight" style={{ fontSize: 'var(--fs-xs)', color: 'var(--brand-mint-hover)', marginTop: 4, fontWeight: 600 }}>
                <Icon name="chevronUp" size={12} />+11% esta semana
              </div>
            </div>
          </div>
        </Card>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Currency: R$ 1.234,56 · vírgula decimal, ponto milhares.</DocDo>
          <DocDont>$1,234.56 · padrão US.</DocDont>
          <DocDo>Delta com cor + ícone (verde p/ bom, vermelho p/ ruim).</DocDo>
          <DocDont>Cor sem contexto — verde quando a queda era boa.</DocDont>
          <DocDo>Sparkline mostra a tendência, não o valor exato.</DocDo>
          <DocDont>Sparkline com eixo Y, grid e tooltip — vira gráfico.</DocDont>
          <DocDo>Tabular nums em valores: alinhamento por dígito.</DocDo>
          <DocDont>Fonte com variantes proporcionais — 1 dança de uma linha pra outra.</DocDont>
        </div>
      </DocSection>
    </div>
  );
}

// =============================================================================
// PAGE · TIMELINE & FEED
// =============================================================================
function PageTimeline() {
  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>10 · Dados</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Timeline &amp; feed</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        Para mostrar o que aconteceu, em ordem. Timeline é estruturada com dot+linha; activity feed é mais conversacional.
      </p>

      <DocSection title="Timeline · histórico de uma escala" lead="Dot na esquerda, linha conectando, conteúdo à direita. Newest first ou oldest first — escolha uma.">
        <DocBlock title="Verticalmente conectada">
          <div style={{ position: 'relative', paddingLeft: 24, maxWidth: 540 }}>
            <div style={{ position: 'absolute', left: 7, top: 8, bottom: 8, width: 1, background: 'var(--border-subtle)' }} />
            {[
              { dot: 'var(--brand-mint)', icon: 'check', who: 'Renata', what: 'publicou a escala', when: 'há 5 min', detail: '"Louvor — culto manhã" · 4 voluntários convidados.' },
              { dot: 'var(--brand-primary)', icon: 'message', who: 'Lucas', what: 'confirmou presença', when: 'há 2 h', detail: null },
              { dot: 'var(--brand-warm)', icon: 'warning', who: 'Sistema', what: 'detectou conflito', when: 'há 3 h', detail: 'Mariana já tem outra escala no mesmo horário.' },
              { dot: 'var(--neutral-400)', icon: 'edit', who: 'Renata', what: 'editou a escala', when: 'ontem', detail: 'Trocou o horário de 09:00 para 08:00.' },
              { dot: 'var(--neutral-400)', icon: 'plus', who: 'Renata', what: 'criou a escala', when: '13/05', detail: 'Domingo 18/05 · 08:00 – 10:00 · culto manhã.' },
            ].map((ev, i) => (
              <div key={i} style={{ position: 'relative', paddingBottom: 18 }}>
                <span style={{ position: 'absolute', left: -22, top: 1, width: 16, height: 16, borderRadius: 999, background: ev.dot, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name={ev.icon} size={9} strokeWidth={3} color="#fff" />
                </span>
                <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--fg-default)' }}>
                  <strong style={{ color: 'var(--fg-strong)' }}>{ev.who}</strong> {ev.what} <span className="muted" style={{ fontSize: 'var(--fs-xs)' }}>· {ev.when}</span>
                </div>
                {ev.detail && <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)', marginTop: 3, lineHeight: 1.5 }}>{ev.detail}</div>}
              </div>
            ))}
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Activity feed · página da igreja" lead="Lista de eventos com avatar + verbo. Mais leve, sem dot/linha conectando.">
        <Card flat>
          <div className="stack-md">
            {[
              { name: 'Mariana Costa',  verb: 'confirmou presença em',  obj: 'Louvor — culto manhã (18/05)', when: 'há 12 min' },
              { name: 'Lucas Almeida',  verb: 'publicou no mural',       obj: 'Foto do ensaio de ontem', when: 'há 1 h', preview: '"Que noite incrível com a galera 🙌"' },
              { name: 'Renata Ferreira', verb: 'criou o evento',          obj: 'Encontro de jovens 24/05', when: 'há 2 h' },
              { name: 'Pedro Oliveira', verb: 'editou o perfil de',      obj: 'Felipe Souza', when: 'há 3 h' },
              { name: 'Luciana Rocha',  verb: 'enviou mensagem em',      obj: 'Equipe administrativa', when: 'ontem', preview: '"Pessoal, lembrete: reunião amanhã às 19h."' },
            ].map((a, i, arr) => (
              <div key={i} style={{ display: 'flex', gap: 12, paddingBottom: 16, borderBottom: i < arr.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                <Avatar name={a.name} size="sm" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--fg-default)' }}>
                    <strong style={{ color: 'var(--fg-strong)' }}>{a.name}</strong> {a.verb} <a href="#" style={{ color: 'var(--brand-primary)', fontWeight: 500 }}>{a.obj}</a>
                  </div>
                  {a.preview && <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)', marginTop: 4, fontStyle: 'italic' }}>{a.preview}</div>}
                  <div style={{ fontSize: 'var(--fs-2xs)', color: 'var(--fg-subtle)', marginTop: 4, fontFamily: 'var(--font-mono)' }}>{a.when}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </DocSection>

      <DocSection title="Timeline horizontal · etapas">
        <DocBlock title="Onboarding · 4 passos">
          <div className="row" style={{ alignItems: 'center', gap: 0, padding: '8px 0' }}>
            {[
              { label: 'Igreja', done: true },
              { label: 'Equipe', done: true },
              { label: 'Ministérios', done: false, current: true },
              { label: 'Pronto', done: false },
            ].map((s, i, arr) => (
              <React.Fragment key={s.label}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <span style={{
                    width: 28, height: 28, borderRadius: 999,
                    background: s.done ? 'var(--brand-mint)' : s.current ? 'var(--brand-primary)' : 'var(--bg-sunken)',
                    color: s.done || s.current ? '#fff' : 'var(--fg-muted)',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, fontSize: 'var(--fs-xs)',
                    border: s.current ? '3px solid var(--brand-primary-soft)' : 'none',
                  }}>{s.done ? <Icon name="check" size={14} strokeWidth={3} /> : i + 1}</span>
                  <span style={{ fontSize: 'var(--fs-xs)', fontWeight: 600, color: s.done || s.current ? 'var(--fg-strong)' : 'var(--fg-muted)' }}>{s.label}</span>
                </div>
                {i < arr.length - 1 && <div style={{ flex: 1, height: 2, background: s.done ? 'var(--brand-mint)' : 'var(--bg-sunken)', margin: '0 8px', borderRadius: 1, marginBottom: 18 }} />}
              </React.Fragment>
            ))}
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Cor do dot codifica o tipo: mint = sucesso, warm = atenção, neutro = info.</DocDo>
          <DocDont>Todos os dots iguais. Vira lista monótona.</DocDont>
          <DocDo>Tempo relativo ("há 2 h"). Absoluto no hover/tooltip.</DocDo>
          <DocDont>Apenas "13/05/2026 14:32:08" sem contexto.</DocDont>
          <DocDo>Newer first em activity feeds (consumo passivo).</DocDo>
          <DocDont>Mesclar ordens entre seções da mesma tela.</DocDont>
        </div>
      </DocSection>
    </div>
  );
}

// =============================================================================
// PAGE · CALENDAR
// =============================================================================
function PageCalendar() {
  const today = 14;
  const days = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>10 · Dados</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Calendar &amp; agenda</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        Visualização temporal. Mês completo para planejar, agenda linear para acompanhar.
      </p>

      <DocSection title="Mês · grid 7×6" lead="Tons de fundo no dia que tem evento. Hoje em destaque.">
        <Card flat>
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 12 }}>
            <div className="row row-tight">
              <IconButton icon="chevronLeft" size="sm" />
              <span style={{ fontSize: 'var(--fs-md)', fontWeight: 700, color: 'var(--fg-strong)' }}>Maio · 2026</span>
              <IconButton icon="chevronRight" size="sm" />
            </div>
            <div className="tabs tabs-pills">
              <button className="tab">Dia</button>
              <button className="tab">Semana</button>
              <button className="tab" data-active>Mês</button>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 1, background: 'var(--border-subtle)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
            {days.map((d) => (
              <div key={d + Math.random()} style={{ background: 'var(--bg-surface)', padding: '8px 10px', fontSize: 'var(--fs-2xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--fg-muted)' }}>{d}</div>
            ))}
            {Array.from({ length: 35 }).map((_, i) => {
              const day = i - 4; // May starts on Friday (offset 5)
              const inMonth = day >= 1 && day <= 31;
              const events = {
                3:  [{ kind: 'louvor', label: 'Culto manhã' }],
                7:  [{ kind: 'jovens', label: 'Jovens 19:30' }],
                10: [{ kind: 'louvor', label: 'Culto manhã' }, { kind: 'kids', label: 'Kids · sala 2' }],
                11: [{ kind: 'ensino', label: 'Reunião líderes' }],
                14: [{ kind: 'midia', label: 'Ensaio de mídia' }],
                17: [{ kind: 'louvor', label: 'Culto manhã' }, { kind: 'kids', label: 'Kids' }],
                18: [{ kind: 'jovens', label: 'Encontro 19:00' }],
                24: [{ kind: 'louvor', label: 'Culto manhã' }],
              }[day] || [];

              return (
                <div key={i} style={{
                  background: 'var(--bg-surface)',
                  padding: '6px 8px',
                  minHeight: 76,
                  fontSize: 'var(--fs-xs)',
                  color: inMonth ? 'var(--fg-default)' : 'var(--fg-subtle)',
                  opacity: inMonth ? 1 : 0.5,
                  cursor: inMonth ? 'pointer' : 'default',
                }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: 999,
                    background: day === today ? 'var(--brand-primary)' : 'transparent',
                    color: day === today ? '#fff' : 'inherit',
                    fontWeight: day === today ? 700 : 500,
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 'var(--fs-xs)',
                  }}>{inMonth ? day : day <= 0 ? 30 + day : day - 31}</div>
                  <div style={{ marginTop: 4, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {events.map((e, j) => (
                      <div key={j} style={{
                        fontSize: 10,
                        padding: '1px 6px',
                        borderRadius: 4,
                        background: `var(--tag-${e.kind}-soft)`,
                        color: `var(--tag-${e.kind})`,
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}>{e.label}</div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </DocSection>

      <DocSection title="Agenda · lista linear" lead="Agrupada por dia. Padrão de visualização mobile.">
        <Card flat>
          <div className="stack-md">
            {[
              { date: 'Hoje · qui 14', items: [
                { time: '19:30', ministry: 'midia', title: 'Ensaio de mídia', sub: 'Estúdio · 4 voluntários' },
              ]},
              { date: 'Domingo 18/05', items: [
                { time: '08:00', ministry: 'louvor', title: 'Louvor · culto manhã', sub: 'Confirmados: 3 de 4' },
                { time: '08:00', ministry: 'kids', title: 'Kids · sala 2', sub: 'Confirmados: 2 de 2' },
                { time: '19:00', ministry: 'jovens', title: 'Encontro de jovens', sub: 'Sala 3 · 12 confirmados' },
              ]},
              { date: 'Quarta 21/05', items: [
                { time: '19:30', ministry: 'ensino', title: 'Reunião de líderes', sub: 'Pauta: orçamento de junho' },
              ]},
            ].map((g) => (
              <div key={g.date}>
                <div className="muted" style={{ fontSize: 'var(--fs-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>{g.date}</div>
                <div className="stack-sm">
                  {g.items.map((it, i) => (
                    <div key={i} className="row" style={{ gap: 14, padding: '10px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                      <span className="mono" style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--fg-strong)', width: 50 }}>{it.time}</span>
                      <Tag ministry={it.ministry}>{it.ministry === 'louvor' ? 'Louvor' : it.ministry === 'kids' ? 'Kids' : it.ministry === 'jovens' ? 'Jovens' : it.ministry === 'ensino' ? 'Ensino' : 'Mídia'}</Tag>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--fg-strong)' }}>{it.title}</div>
                        <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)' }}>{it.sub}</div>
                      </div>
                      <Icon name="chevronRight" size={14} color="var(--fg-subtle)" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Hoje sempre destacado (círculo no número).</DocDo>
          <DocDont>Hoje implícito — usuário tem que contar dias.</DocDont>
          <DocDo>Eventos no mês usam a cor do ministério.</DocDo>
          <DocDont>Eventos todos cinza — perde a informação.</DocDont>
          <DocDo>Mês para planejar, agenda para acompanhar dia-a-dia.</DocDo>
          <DocDont>Mês em mobile — quadros ficam ilegíveis.</DocDont>
        </div>
      </DocSection>
    </div>
  );
}

// =============================================================================
// PAGE · CHAT BUBBLES
// =============================================================================
function PageChat() {
  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>11 · Comunicação</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Chat &amp; bubbles</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        Mensagens entre líderes, voluntários, ministérios. Bubble simples sem efeitos, agrupada por autor.
      </p>

      <DocSection title="Bubble" lead="Cantos suaves, mas o canto adjacente ao 'rabo' fica em 4 px para parecer ancorado.">
        <DocBlock title="Self (eu) · other (alguém)">
          <div className="stack-sm" style={{ maxWidth: 480 }}>
            <div className="row" style={{ justifyContent: 'flex-end' }}>
              <div className="chat-bubble chat-bubble-self">Pessoal, fechamos a escala de domingo. Confirmem por aqui ou no app.</div>
            </div>
            <div className="row" style={{ alignItems: 'flex-end' }}>
              <Avatar name="Lucas Almeida" size="sm" />
              <div className="chat-bubble chat-bubble-other">Estou dentro. Vou de baixo na primeira.</div>
            </div>
            <div className="row" style={{ alignItems: 'flex-end' }}>
              <Avatar name="Mariana Costa" size="sm" />
              <div className="chat-bubble chat-bubble-other">Confirmo. Posso passar antes às 7h pra ajudar com som.</div>
            </div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Conversa de grupo" lead="Header com nome + membros, body com mensagens, footer com composer.">
        <Card flat style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 12 }}>
            <Avatar name="Time de louvor" />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--fg-strong)' }}>Time de louvor</div>
              <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)' }}>8 membros · Mariana, Lucas, Felipe e +5</div>
            </div>
            <IconButton icon="bell" size="sm" />
            <IconButton icon="more" size="sm" />
          </div>

          <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10, background: 'var(--bg-canvas)', minHeight: 320 }}>
            <div className="muted" style={{ textAlign: 'center', fontSize: 'var(--fs-2xs)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Ontem</div>
            <div className="row" style={{ alignItems: 'flex-end', maxWidth: 480 }}>
              <Avatar name="Renata Ferreira" size="sm" />
              <div>
                <div style={{ fontSize: 'var(--fs-2xs)', color: 'var(--fg-muted)', marginBottom: 4, marginLeft: 4 }}>Renata · 19:42</div>
                <div className="chat-bubble chat-bubble-other">Pessoal, escala de domingo está no ar.</div>
                <div className="chat-bubble chat-bubble-other" style={{ marginTop: 4 }}>Confirmem assim que puderem.</div>
              </div>
            </div>
            <div className="row" style={{ alignItems: 'flex-end', maxWidth: 480 }}>
              <Avatar name="Lucas Almeida" size="sm" />
              <div>
                <div style={{ fontSize: 'var(--fs-2xs)', color: 'var(--fg-muted)', marginBottom: 4, marginLeft: 4 }}>Lucas · 21:08</div>
                <div className="chat-bubble chat-bubble-other">Confirmo. Baixo na primeira, certo?</div>
              </div>
            </div>

            <div className="muted" style={{ textAlign: 'center', fontSize: 'var(--fs-2xs)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: 8 }}>Hoje</div>
            <div className="row" style={{ justifyContent: 'flex-end' }}>
              <div style={{ textAlign: 'right' }}>
                <div className="chat-bubble chat-bubble-self">Isso! Você na 1ª e Felipe na 2ª.</div>
                <div style={{ fontSize: 'var(--fs-2xs)', color: 'var(--fg-muted)', marginTop: 4 }}>Você · 08:14 · <Icon name="check" size={11} strokeWidth={2.5} color="var(--brand-mint)" /></div>
              </div>
            </div>
            <div className="row" style={{ alignItems: 'flex-end' }}>
              <Avatar name="Felipe Souza" size="sm" />
              <div>
                <div style={{ fontSize: 'var(--fs-2xs)', color: 'var(--fg-muted)', marginBottom: 4, marginLeft: 4 }}>Felipe · 09:31</div>
                <div className="chat-bubble chat-bubble-other">Combinado 🙌</div>
                <div className="row row-tight" style={{ marginTop: 6, marginLeft: 4 }}>
                  <span className="reaction" data-reacted="true">🎸<span className="reaction-count">2</span></span>
                  <span className="reaction">🙏<span className="reaction-count">3</span></span>
                </div>
              </div>
            </div>
          </div>

          <div style={{ padding: 12, borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <IconButton icon="plus" size="sm" />
            <Input placeholder="Mensagem para o time…" />
            <Button iconRight="arrowRight">Enviar</Button>
          </div>
        </Card>
      </DocSection>

      <DocSection title="Direct message · 1:1">
        <Card flat style={{ padding: 0, overflow: 'hidden', maxWidth: 460 }}>
          <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 12 }}>
            <Avatar name="Mariana Costa" status="online" />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--fg-strong)' }}>Mariana Costa</div>
              <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--brand-mint-hover)' }}>online</div>
            </div>
          </div>
          <div style={{ padding: 16, background: 'var(--bg-canvas)', minHeight: 200, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="row" style={{ alignItems: 'flex-end' }}>
              <Avatar name="Mariana Costa" size="sm" />
              <div className="chat-bubble chat-bubble-other">Posso ir mais cedo no domingo pra ajudar com o som?</div>
            </div>
            <div className="row" style={{ justifyContent: 'flex-end' }}>
              <div className="chat-bubble chat-bubble-self">Claro, te encontro 7h.</div>
            </div>
            <div className="row" style={{ alignItems: 'flex-end' }}>
              <Avatar name="Mariana Costa" size="sm" />
              <div className="chat-bubble chat-bubble-other" style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}>
                <span className="badge-dot" style={{ background: 'var(--fg-subtle)', animation: 'shimmer 1.4s infinite' }} />
                <span className="badge-dot" style={{ background: 'var(--fg-subtle)' }} />
                <span className="badge-dot" style={{ background: 'var(--fg-subtle)' }} />
              </div>
            </div>
          </div>
        </Card>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Agrupe mensagens consecutivas do mesmo autor.</DocDo>
          <DocDont>Mostrar avatar + nome + hora em cada bubble seguida.</DocDont>
          <DocDo>Separadores de dia ("Hoje", "Ontem") em ALL CAPS.</DocDo>
          <DocDont>Repetir a data completa em cada mensagem.</DocDont>
          <DocDo>Lido com ícone de check (1 entregue, 2 lido).</DocDo>
          <DocDont>"Visto às 14:32 por Mariana" verboso em cada msg.</DocDont>
        </div>
      </DocSection>
    </div>
  );
}

// =============================================================================
// PAGE · REACTIONS
// =============================================================================
function PageReactions() {
  const [reactions, setReactions] = React.useState({ '🙏': { count: 8, mine: true }, '❤️': { count: 3, mine: false }, '🎸': { count: 2, mine: false } });
  const toggle = (emoji) => setReactions((r) => {
    const cur = r[emoji] || { count: 0, mine: false };
    return { ...r, [emoji]: { count: cur.count + (cur.mine ? -1 : 1), mine: !cur.mine } };
  });

  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>11 · Comunicação</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Reactions</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        Reações emoji em mensagens e no mural. O único lugar onde o emoji entra no produto — porque vem do usuário, não da UI.
      </p>

      <DocSection title="Chip de reação" lead="Emoji + contador. Toggle ao clicar. Border destacada quando você reagiu.">
        <DocBlock title="3 reações em uma mensagem">
          <div className="row row-tight" style={{ flexWrap: 'wrap' }}>
            <span className="reaction" data-reacted="true">🙏<span className="reaction-count">8</span></span>
            <span className="reaction">❤️<span className="reaction-count">3</span></span>
            <span className="reaction">🎸<span className="reaction-count">2</span></span>
            <span className="reaction" style={{ padding: '4px 8px' }}><Icon name="plus" size={12} /></span>
          </div>
        </DocBlock>

        <DocBlock title="Ao vivo · clique para reagir">
          <div className="row row-tight" style={{ flexWrap: 'wrap' }}>
            {Object.entries(reactions).map(([emoji, r]) => (
              <span key={emoji} className="reaction" data-reacted={r.mine || undefined} onClick={() => toggle(emoji)} style={{ cursor: 'pointer' }}>
                {emoji}<span className="reaction-count">{r.count}</span>
              </span>
            ))}
          </div>
          <div className="muted" style={{ fontSize: 'var(--fs-xs)', marginTop: 10 }}>Toggle: clique novamente para desfazer a sua.</div>
        </DocBlock>
      </DocSection>

      <DocSection title="Reaction picker" lead="Popover com 8 reações canônicas. Mais opções no botão expandir.">
        <Card flat style={{ width: 'fit-content', padding: 12, boxShadow: 'var(--shadow-lg)' }}>
          <div className="row row-tight">
            {['👍', '❤️', '😂', '🎉', '🙏', '🔥', '🎸', '👏'].map((e) => (
              <button key={e} style={{ width: 32, height: 32, borderRadius: 999, border: 'none', background: 'transparent', cursor: 'pointer', fontSize: 18, transition: 'background var(--dur-fast) var(--ease-out)' }} onMouseEnter={(ev) => ev.currentTarget.style.background = 'var(--bg-hover)'} onMouseLeave={(ev) => ev.currentTarget.style.background = 'transparent'}>
                {e}
              </button>
            ))}
            <Divider vertical style={{ margin: '0 4px' }} />
            <IconButton icon="plus" size="sm" />
          </div>
        </Card>
      </DocSection>

      <DocSection title="Composição · bubble com reações">
        <div className="card" style={{ maxWidth: 380 }}>
          <div className="row" style={{ marginBottom: 8 }}>
            <Avatar name="Renata Ferreira" size="sm" />
            <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--fg-strong)' }}>Renata Ferreira</div>
            <span className="spacer" />
            <span className="mono muted" style={{ fontSize: 'var(--fs-2xs)' }}>14:32</span>
          </div>
          <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--fg-default)', lineHeight: 1.55 }}>
            Pessoal, deu certo a programação de domingo. Obrigada a cada um que ajudou — foi lindo de ver.
          </div>
          <div className="row row-tight" style={{ marginTop: 12, flexWrap: 'wrap' }}>
            <span className="reaction" data-reacted="true">🙏<span className="reaction-count">12</span></span>
            <span className="reaction">❤️<span className="reaction-count">8</span></span>
            <span className="reaction">👏<span className="reaction-count">5</span></span>
            <span className="reaction" style={{ padding: '4px 8px' }}><Icon name="plus" size={12} /></span>
          </div>
        </div>
      </DocSection>

      <DocSection title="Lista de quem reagiu" lead="Hover/tap no chip abre tooltip com avatares.">
        <Card flat style={{ width: 'fit-content', padding: 12, boxShadow: 'var(--shadow-lg)' }}>
          <div className="row row-tight" style={{ marginBottom: 8 }}>
            <span style={{ fontSize: 18 }}>🙏</span>
            <span style={{ fontSize: 'var(--fs-sm)', fontWeight: 600 }}>8 pessoas reagiram</span>
          </div>
          <div className="stack-sm">
            {['Lucas Almeida', 'Mariana Costa', 'Felipe Souza', 'Luciana Rocha', 'Pedro Oliveira'].map((n) => (
              <div key={n} className="row" style={{ gap: 8 }}>
                <Avatar name={n} size="sm" />
                <span style={{ fontSize: 'var(--fs-sm)', color: 'var(--fg-default)' }}>{n}</span>
              </div>
            ))}
            <div className="muted" style={{ fontSize: 'var(--fs-xs)', paddingTop: 4 }}>+3 outros</div>
          </div>
        </Card>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Reactions = sentimento do usuário, vem dele.</DocDo>
          <DocDont>Usar emoji em copy de UI (botões, alerts, vazios).</DocDont>
          <DocDo>8 reações canônicas no picker — não 200.</DocDo>
          <DocDont>Picker com biblioteca completa (paralisia).</DocDont>
          <DocDo>Toggle: 2º clique remove sua reação.</DocDo>
          <DocDont>Sumir o feedback de "você já reagiu".</DocDont>
        </div>
      </DocSection>
    </div>
  );
}

// =============================================================================
// PAGE · NOTIFICATIONS
// =============================================================================
function PageNotifications() {
  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>11 · Comunicação</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Notifications</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        O centro de notificações. Dispara do sino na topbar. Agrupado por dia, com filtro de não-lidas.
      </p>

      <DocSection title="Item de notificação" lead="Avatar + texto + tempo + dot unread. Click leva para o objeto referenciado.">
        <Card flat style={{ padding: 0 }}>
          {[
            { who: 'Lucas Almeida',  what: 'confirmou presença na', obj: 'escala de domingo', when: 'há 12 min', unread: true,  icon: 'check', iconBg: 'var(--brand-mint)' },
            { who: 'Mariana Costa',  what: 'enviou uma mensagem em', obj: 'Time de louvor',    when: 'há 1 h', unread: true,  icon: 'message', iconBg: 'var(--brand-primary)' },
            { who: 'Sistema',         what: 'detectou conflito em',  obj: 'Mariana · 18/05',   when: 'há 2 h', unread: true,  icon: 'warning', iconBg: 'var(--brand-warm)' },
            { who: 'Felipe Souza',   what: 'completa 30 anos',       obj: 'amanhã',             when: 'há 5 h', unread: false, icon: 'cake',    iconBg: 'var(--brand-warm)' },
            { who: 'Renata Ferreira', what: 'criou o evento',        obj: 'Encontro de jovens 24/05', when: 'ontem', unread: false, icon: 'calendar', iconBg: 'var(--neutral-500)' },
          ].map((n, i, arr) => (
            <div key={i} style={{
              display: 'flex',
              gap: 12,
              padding: '14px 16px',
              borderBottom: i < arr.length - 1 ? '1px solid var(--border-subtle)' : 'none',
              background: n.unread ? 'var(--brand-primary-soft)' : 'transparent',
              cursor: 'pointer',
              transition: 'background var(--dur-fast) var(--ease-out)',
            }}>
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <Avatar name={n.who} size="md" />
                <span style={{ position: 'absolute', right: -2, bottom: -2, width: 20, height: 20, borderRadius: 999, background: n.iconBg, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--bg-surface)' }}>
                  <Icon name={n.icon} size={10} strokeWidth={2.5} color="#fff" />
                </span>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--fg-default)' }}>
                  <strong style={{ color: 'var(--fg-strong)' }}>{n.who}</strong> {n.what} <a href="#" style={{ color: 'var(--brand-primary)', fontWeight: 500 }}>{n.obj}</a>
                </div>
                <div className="mono muted" style={{ fontSize: 'var(--fs-2xs)', marginTop: 4 }}>{n.when}</div>
              </div>
              {n.unread && <span className="badge-dot" style={{ background: 'var(--brand-primary)', marginTop: 6, flexShrink: 0 }} />}
            </div>
          ))}
        </Card>
      </DocSection>

      <DocSection title="Inbox · dropdown do sino" lead="Aberto a partir da topbar. Header com filtro, lista, footer com 'ver todas'.">
        <Card flat style={{ width: 380, padding: 0, boxShadow: 'var(--shadow-lg)' }}>
          <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 'var(--fs-sm)', fontWeight: 700, color: 'var(--fg-strong)' }}>Notificações</span>
            <Button size="sm" variant="ghost">Marcar tudo como lido</Button>
          </div>
          <div style={{ padding: '8px 14px 4px', display: 'flex', gap: 4 }}>
            <button className="tab" data-active style={{ height: 28, padding: '0 10px', fontSize: 'var(--fs-xs)' }}>Todas <span className="tab-count">12</span></button>
            <button className="tab" style={{ height: 28, padding: '0 10px', fontSize: 'var(--fs-xs)' }}>Não lidas <span className="tab-count">3</span></button>
            <button className="tab" style={{ height: 28, padding: '0 10px', fontSize: 'var(--fs-xs)' }}>Menções</button>
          </div>
          <div style={{ maxHeight: 380, overflow: 'auto', borderTop: '1px solid var(--border-subtle)' }}>
            {[
              { who: 'Lucas Almeida', text: 'confirmou presença', when: '12 min', unread: true },
              { who: 'Mariana Costa', text: 'mencionou você em Time de louvor', when: '1 h', unread: true },
              { who: 'Sistema',       text: 'conflito de horário detectado',     when: '2 h', unread: true },
              { who: 'Felipe Souza',  text: 'reagiu 🙏 à sua mensagem',           when: '5 h', unread: false },
            ].map((n, i) => (
              <div key={i} className="row" style={{ padding: '10px 14px', gap: 10, borderBottom: '1px solid var(--border-subtle)', cursor: 'pointer', background: n.unread ? 'var(--brand-primary-soft)' : 'transparent' }}>
                <Avatar name={n.who} size="sm" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-default)' }}><strong style={{ color: 'var(--fg-strong)' }}>{n.who}</strong> {n.text}</div>
                  <div className="mono muted" style={{ fontSize: 10, marginTop: 2 }}>há {n.when}</div>
                </div>
                {n.unread && <span className="badge-dot" style={{ background: 'var(--brand-primary)' }} />}
              </div>
            ))}
          </div>
          <div style={{ padding: 10, borderTop: '1px solid var(--border-subtle)', textAlign: 'center' }}>
            <a href="#" style={{ fontSize: 'var(--fs-xs)', fontWeight: 600, color: 'var(--brand-primary)' }}>Ver todas as notificações →</a>
          </div>
        </Card>
      </DocSection>

      <DocSection title="Badge no sino · indicador de unread">
        <DocBlock title="Contagem (≥1) · ponto · zero">
          <div className="row row-loose" style={{ padding: 12 }}>
            <div style={{ position: 'relative' }}>
              <IconButton icon="bell" />
              <span className="badge badge-solid-primary" style={{ position: 'absolute', top: -2, right: -2, fontSize: 9, padding: '0 4px', height: 14, lineHeight: '14px', border: '2px solid var(--bg-surface)' }}>3</span>
            </div>
            <div style={{ position: 'relative' }}>
              <IconButton icon="bell" />
              <span className="badge-dot" style={{ position: 'absolute', top: 4, right: 4, background: 'var(--brand-primary)', width: 8, height: 8, border: '2px solid var(--bg-surface)' }} />
            </div>
            <div style={{ position: 'relative' }}>
              <IconButton icon="bell" />
              <span className="muted" style={{ marginLeft: 8, fontSize: 'var(--fs-xs)' }}>limpo · 0 não lidas</span>
            </div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Tipos de notificação · canônicos">
        <Card flat>
          <table className="table">
            <thead><tr><th>Tipo</th><th>Quando dispara</th><th>Para quem</th><th>Ícone</th></tr></thead>
            <tbody>
              <tr><td className="td-strong">Confirmação de escala</td><td>Voluntário aceita</td><td>Líder do ministério</td><td><Icon name="check" size={14} color="var(--brand-mint-hover)" /></td></tr>
              <tr><td className="td-strong">Conflito de horário</td><td>Sistema detecta</td><td>Líder + voluntário</td><td><Icon name="warning" size={14} color="var(--brand-warm-hover)" /></td></tr>
              <tr><td className="td-strong">Menção</td><td>@você em mensagem/comentário</td><td>Você</td><td><Icon name="message" size={14} color="var(--brand-primary)" /></td></tr>
              <tr><td className="td-strong">Aniversário</td><td>Dia anterior</td><td>Equipe administrativa</td><td><Icon name="cake" size={14} color="var(--brand-warm-hover)" /></td></tr>
              <tr><td className="td-strong">Novo evento</td><td>Evento criado</td><td>Membros do ministério</td><td><Icon name="calendar" size={14} color="var(--fg-muted)" /></td></tr>
              <tr><td className="td-strong">Reação</td><td>Alguém reage à sua msg</td><td>Você</td><td><Icon name="smile" size={14} color="var(--fg-muted)" /></td></tr>
            </tbody>
          </table>
        </Card>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Linha do tempo relativa ("há 12 min", "ontem").</DocDo>
          <DocDont>Timestamp absoluto verboso em cada linha.</DocDont>
          <DocDo>Dot na linha = não lido. Sumir após click.</DocDo>
          <DocDont>Marcar tudo como lido automaticamente ao abrir.</DocDont>
          <DocDo>Filtro "Menções" — pra você ver só o que pediu sua atenção.</DocDo>
          <DocDont>Inbox flat — usuário se afoga em 200 itens.</DocDont>
          <DocDo>Click leva direto ao objeto referenciado.</DocDo>
          <DocDont>Click abre só um modal com a notificação repetida.</DocDont>
        </div>
      </DocSection>
    </div>
  );
}

window.Pages = window.Pages || {};
Object.assign(window.Pages, {
  tables: PageTables,
  kpi: PageKPI,
  timeline: PageTimeline,
  calendar: PageCalendar,
  chat: PageChat,
  reactions: PageReactions,
  notifications: PageNotifications,
});
