/* global React, Icon, Button, IconButton, Field, Input, Textarea, Checkbox, Radio, Switch, Segmented, Badge, Tag, Chip, Avatar, AvatarStack, Card, Alert, Skeleton, Spinner, Progress, EmptyState, Divider, Kbd, DocSection, DocBlock, DocAnatomy, DocDo, DocDont */

// =============================================================================
// PAGE · OVERVIEW
// =============================================================================
function PageOverview() {
  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>
        Library · v1.0
      </div>
      <h1 style={{ fontSize: 'var(--fs-5xl)', fontWeight: 800, letterSpacing: '-0.038em', marginTop: 8, lineHeight: 1.0 }}>
        A fundação oficial do produto.
      </h1>
      <p style={{ marginTop: 16, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        Esta biblioteca é a tradução da identidade DiChurch em componentes reutilizáveis.
        Cada peça aqui vai entrar no produto e, daqui em diante, na engenharia. Sem
        improviso, sem cópia-cola, sem reinventar.
      </p>

      <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <span style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', background: 'var(--brand-primary-soft)', color: 'var(--brand-primary)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="zap" size={18} />
            </span>
            <div className="card-title">Component-first</div>
          </div>
          <div style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-sm)', lineHeight: 1.55 }}>
            Cada peça funciona isolada. Props claras, sem mágica. Pronto para virar pacote npm.
          </div>
        </Card>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <span style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', background: 'var(--brand-mint-soft)', color: 'var(--brand-mint-hover)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="moon" size={18} />
            </span>
            <div className="card-title">Dark mode nativo</div>
          </div>
          <div style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-sm)', lineHeight: 1.55 }}>
            Não é uma camada — é uma decisão de token. Tudo já renderiza nos dois modos.
          </div>
        </Card>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <span style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', background: 'var(--brand-warm-soft)', color: 'var(--brand-warm-hover)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="smile" size={18} />
            </span>
            <div className="card-title">Acessível por padrão</div>
          </div>
          <div style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-sm)', lineHeight: 1.55 }}>
            Foco visível, labels associados, atalhos, contraste WCAG AA mínimo.
          </div>
        </Card>
      </div>

      <DocSection title="Como ler cada página" lead="As páginas seguem todas o mesmo esqueleto. Você encontra exatamente onde olhar.">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {[
            ['01 · Anatomia', 'Quais partes compõem o componente e que token cada uma usa.'],
            ['02 · Variantes', 'Todas as variações de visual (primary, secondary, ghost, etc).'],
            ['03 · Tamanhos', 'sm / md / lg / xl onde fizer sentido.'],
            ['04 · Estados', 'Loading, disabled, error, focus — todos visíveis lado a lado.'],
            ['05 · Composição', 'Exemplos realistas do produto, não só "lorem ipsum".'],
            ['06 · Quando usar', 'Regras de uso, do\'s e don\'ts em pt-BR.'],
            ['07 · Acessibilidade', 'Roles ARIA, foco, navegação por teclado.'],
            ['08 · Mobile', 'Comportamento responsivo onde diverge do desktop.'],
          ].map(([t, b]) => (
            <Card key={t} flat style={{ background: 'var(--bg-canvas)' }}>
              <div style={{ fontSize: 'var(--fs-xs)', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>{t.split(' · ')[0]}</div>
              <div style={{ fontSize: 'var(--fs-md)', fontWeight: 600, color: 'var(--fg-strong)', marginTop: 2 }}>{t.split(' · ')[1]}</div>
              <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--fg-muted)', marginTop: 6, lineHeight: 1.5 }}>{b}</div>
            </Card>
          ))}
        </div>
      </DocSection>

      <DocSection title="Estado do roadmap" lead="O que já está pronto e o que vem em seguida.">
        <Card flat>
          <table className="table">
            <thead>
              <tr><th>#</th><th>Categoria</th><th>Componentes</th><th style={{ textAlign: 'right' }}>Status</th></tr>
            </thead>
            <tbody>
              {[
                { n: '01', cat: 'Overview', count: '—', status: 'done' },
                { n: '02', cat: 'Foundations', count: 'token recap', status: 'done' },
                { n: '03', cat: 'Buttons', count: '6 variantes · 4 sizes · 5 estados', status: 'done' },
                { n: '04', cat: 'Inputs', count: 'text, password, search, textarea, select, combobox, datepicker, multi-select', status: 'done' },
                { n: '05', cat: 'Selection', count: 'checkbox, radio, switch, segmented', status: 'done' },
                { n: '06', cat: 'Display', count: 'badge, chip, tag, divider, kbd, alert', status: 'done' },
                { n: '07', cat: 'Navigation', count: 'sidebar, topbar, bottomnav, tabs, breadcrumbs, command palette', status: 'soon' },
                { n: '08', cat: 'Feedback', count: 'toast, alert, banner, loading, skeleton, empty', status: 'soon' },
                { n: '09', cat: 'Overlay', count: 'modal, drawer, sheet, dropdown, tooltip, popover', status: 'soon' },
                { n: '10', cat: 'Data', count: 'table, list, KPI, timeline, activity, calendar', status: 'soon' },
                { n: '11', cat: 'Communication', count: 'chat, thread, reactions, mention, notification', status: 'soon' },
              ].map(r => (
                <tr key={r.n}>
                  <td className="mono muted">{r.n}</td>
                  <td className="td-strong">{r.cat}</td>
                  <td className="muted">{r.count}</td>
                  <td style={{ textAlign: 'right' }}>
                    {r.status === 'done' ? <Badge variant="mint">✓ pronto</Badge> : <Badge variant="neutral">em breve</Badge>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </DocSection>
    </div>
  );
}

// =============================================================================
// PAGE · FOUNDATIONS
// =============================================================================
function PageFoundations() {
  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>02 · Foundations</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Tokens, em formato consumível.</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        Resumo dos tokens que todos os componentes consomem. A referência completa, com construção e do/don'ts, está no <a href="../branding/CONSOLIDATED.html" style={{ fontWeight: 600 }}>brand bible</a>.
      </p>

      <DocSection title="Cores semânticas">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {[
            ['brand-primary', 'CTAs, foco, links'],
            ['brand-mint', 'Sucesso, "ao vivo"'],
            ['brand-warm', 'Acolhimento (não-CTA)'],
            ['danger', 'Destrutivo, erro'],
          ].map(([token, role]) => (
            <Card key={token} flat>
              <div style={{ height: 56, borderRadius: 'var(--radius-md)', background: `var(--${token})`, marginBottom: 10 }} />
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-xs)', color: 'var(--brand-primary)', fontWeight: 600 }}>--{token}</div>
              <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)', marginTop: 4 }}>{role}</div>
            </Card>
          ))}
        </div>
      </DocSection>

      <DocSection title="Type ramp">
        <Card flat>
          <div className="stack-md">
            <div style={{ fontSize: 38, fontWeight: 700, letterSpacing: '-0.028em', color: 'var(--fg-strong)' }}>Aniversariantes da semana</div>
            <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.018em', color: 'var(--fg-strong)' }}>Próximas escalas</div>
            <div style={{ fontSize: 20, fontWeight: 600, color: 'var(--fg-strong)' }}>Lucas Almeida</div>
            <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--fg-default)', lineHeight: 1.55 }}>Organize voluntários, eventos e comunicação da sua igreja num só lugar.</div>
            <div style={{ fontSize: 12, color: 'var(--fg-muted)' }}>Atualizado às 09:42</div>
            <div className="mono numeric" style={{ fontSize: 18, fontWeight: 500, color: 'var(--fg-strong)' }}>R$ 12.480,00 · 142 membros</div>
          </div>
        </Card>
      </DocSection>

      <DocSection title="Espaço · base 4">
        <Card flat>
          <div className="stack-sm">
            {[['1', '4'], ['2', '8'], ['3', '12'], ['4', '16'], ['5', '20'], ['6', '24'], ['8', '32'], ['10', '40']].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-xs)', color: 'var(--brand-primary)', fontWeight: 600, width: 100 }}>--space-{k}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)', width: 50 }}>{v}px</span>
                <span style={{ height: 12, background: 'var(--brand-primary)', borderRadius: 3, width: `${v}px` }} />
              </div>
            ))}
          </div>
        </Card>
      </DocSection>
    </div>
  );
}

// =============================================================================
// PAGE · BUTTONS
// =============================================================================
function PageButtons() {
  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>03 · Controles</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Buttons</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        O elemento de ação mais comum. Toda decisão visual abaixo está calibrada para a tríade indigo · mint · amber. Hierarquia visual estrita: <strong>uma única ação primária por contexto</strong>.
      </p>

      <DocSection title="Anatomia" lead="O que cada parte representa e qual token controla cada propriedade.">
        <DocBlock title="Botão primário em foco">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, background: 'var(--bg-canvas)', borderRadius: 'var(--radius-md)', position: 'relative' }}>
            <Button iconLeft="check" kbd="⌘S">Confirmar presença</Button>
            <span style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-130px, -32px)', fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--brand-primary)' }}>↓ icon-left</span>
            <span style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-40px, -32px)', fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--brand-primary)' }}>↓ label</span>
            <span style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(60px, 22px)', fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--brand-primary)' }}>↑ kbd</span>
          </div>
          <DocAnatomy items={[
            { token: '--control-h-md', desc: 'Altura padrão · 36px. Use --control-h-sm (28px) para densidade, --control-h-lg (44px) para CTAs heroicos.' },
            { token: '--radius-md',    desc: 'Cantos 8px. Pill é reservado para chips, nunca botões.' },
            { token: '--fw-semibold',  desc: 'Peso 600 do label. Manrope mantém legibilidade nesse peso em qualquer tamanho.' },
            { token: '--brand-primary', desc: 'Background do variant primary. Hover desce para --brand-primary-hover.' },
            { token: '--ease-out',     desc: 'Transição 120ms ease-out em todas as propriedades visuais (background, border, shadow).' },
          ]} />
        </DocBlock>
      </DocSection>

      <DocSection title="Variantes" lead="Seis variantes, cada uma com função semântica clara. Não invente uma sétima.">
        <DocBlock title="Variant · primary" subtitle="Ação principal. Uma única por contexto.">
          <div className="row row-wrap">
            <Button>Salvar</Button>
            <Button iconLeft="plus">Adicionar membro</Button>
            <Button iconRight="arrowRight">Próximo</Button>
            <Button kbd="⌘S">Salvar</Button>
            <Button disabled>Desabilitado</Button>
            <Button loading>Salvando</Button>
          </div>
        </DocBlock>

        <DocBlock title="Variant · secondary" subtitle="Ações de igual peso, contexto neutro. Cancelar, alternativas.">
          <div className="row row-wrap">
            <Button variant="secondary">Cancelar</Button>
            <Button variant="secondary" iconLeft="download">Exportar CSV</Button>
            <Button variant="secondary" iconRight="chevronDown">Filtros</Button>
            <Button variant="secondary" disabled>Desabilitado</Button>
          </div>
        </DocBlock>

        <DocBlock title="Variant · ghost" subtitle="Para densidade — toolbars, menus, ações secundárias dentro de cards.">
          <div className="row row-wrap">
            <Button variant="ghost">Voltar</Button>
            <Button variant="ghost" iconLeft="filter">Filtros</Button>
            <Button variant="ghost" iconLeft="edit">Editar</Button>
            <IconButton icon="more" label="Mais opções" />
            <IconButton icon="bell" label="Notificações" badge={3} />
          </div>
        </DocBlock>

        <DocBlock title="Variant · mint" subtitle="Confirmação positiva. Confirmar presença, marcar como pago.">
          <div className="row row-wrap">
            <Button variant="mint" iconLeft="check">Confirmar presença</Button>
            <Button variant="mint">Marcar como pago</Button>
          </div>
        </DocBlock>

        <DocBlock title="Variant · warm" subtitle="Momento humano. Aniversários, felicitações, primeira visita. Nunca é o CTA principal.">
          <div className="row row-wrap">
            <Button variant="warm" iconLeft="gift">Felicitar Lucas</Button>
            <Button variant="warm">Enviar mensagem</Button>
          </div>
        </DocBlock>

        <DocBlock title="Variant · danger" subtitle="Ação destrutiva. Sempre confirmada em modal.">
          <div className="row row-wrap">
            <Button variant="danger" iconLeft="trash">Remover membro</Button>
            <Button variant="danger">Excluir escala</Button>
          </div>
        </DocBlock>

        <DocBlock title="Variant · soft (brand-tinted)" subtitle="Alternativa ao ghost quando você precisa que o botão seja claramente uma ação, mas não seja a primária.">
          <div className="row row-wrap">
            <Button variant="soft" iconLeft="plus">Convidar voluntário</Button>
            <Button variant="soft">Ver detalhes</Button>
          </div>
        </DocBlock>

        <DocBlock title="Variant · link" subtitle="Para ações inline em texto corrido.">
          <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--fg-default)' }}>
            Sua igreja tem 142 membros ativos. <Button variant="link">Ver lista completa</Button>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Tamanhos" lead="Quatro tamanhos. Em dúvida, use --md.">
        <DocBlock title="sm · 28px" subtitle="Toolbars densas, filtros inline, tabelas">
          <div className="row row-wrap"><Button size="sm">Pequeno</Button><Button size="sm" variant="secondary">Filtrar</Button><Button size="sm" variant="ghost" iconLeft="plus">Adicionar</Button></div>
        </DocBlock>
        <DocBlock title="md · 36px" subtitle="Default — forms, cards, dialogs">
          <div className="row row-wrap"><Button>Padrão</Button><Button variant="secondary">Cancelar</Button><Button variant="ghost">Voltar</Button></div>
        </DocBlock>
        <DocBlock title="lg · 44px" subtitle="CTAs em hero de landing, ações destacadas">
          <div className="row row-wrap"><Button size="lg">Criar igreja</Button><Button size="lg" variant="secondary">Saber mais</Button></div>
        </DocBlock>
        <DocBlock title="xl · 52px" subtitle="Apenas em onboarding ou landing — uma por tela">
          <div className="row row-wrap"><Button size="xl" iconRight="arrowRight">Começar agora</Button></div>
        </DocBlock>
      </DocSection>

      <DocSection title="Estados" lead="Todos os estados desenhados explicitamente — nada de improvisos.">
        <DocBlock title="Estados de um botão primário">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
            <div className="stack-sm" style={{ alignItems: 'flex-start' }}>
              <Button>Default</Button>
              <span className="mono muted" style={{ fontSize: 10 }}>:rest</span>
            </div>
            <div className="stack-sm" style={{ alignItems: 'flex-start' }}>
              <Button style={{ background: 'var(--brand-primary-hover)' }}>Hover</Button>
              <span className="mono muted" style={{ fontSize: 10 }}>:hover</span>
            </div>
            <div className="stack-sm" style={{ alignItems: 'flex-start' }}>
              <Button style={{ background: 'var(--brand-primary-press)', transform: 'translateY(0.5px)' }}>Press</Button>
              <span className="mono muted" style={{ fontSize: 10 }}>:active</span>
            </div>
            <div className="stack-sm" style={{ alignItems: 'flex-start' }}>
              <Button style={{ boxShadow: 'var(--shadow-focus)' }}>Focus</Button>
              <span className="mono muted" style={{ fontSize: 10 }}>:focus-visible</span>
            </div>
            <div className="stack-sm" style={{ alignItems: 'flex-start' }}>
              <Button disabled>Disabled</Button>
              <span className="mono muted" style={{ fontSize: 10 }}>:disabled</span>
            </div>
          </div>
        </DocBlock>
        <DocBlock title="Loading" subtitle="Spinner overlay; o label some sem mudar a largura do botão.">
          <div className="row row-wrap">
            <Button loading>Salvando</Button>
            <Button variant="secondary" loading>Carregando</Button>
            <Button variant="mint" loading>Confirmando</Button>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Button group" lead="Para alternativas mutuamente exclusivas com mesmo peso — segmented funciona melhor para 2-3 opções curtas.">
        <DocBlock title="Group horizontal">
          <div className="btn-group">
            <Button variant="secondary" iconLeft="calendar">Hoje</Button>
            <Button variant="secondary">Semana</Button>
            <Button variant="secondary">Mês</Button>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Uma única primária por contexto.</DocDo>
          <DocDont>Dois "Salvar" lado a lado.</DocDont>
          <DocDo>Verbo no imperativo: "Salvar", "Adicionar", "Remover".</DocDo>
          <DocDont>"Clique aqui", "OK", "Sim".</DocDont>
          <DocDo>Mint só para confirmação ("Confirmar presença").</DocDo>
          <DocDont>Mint em CTAs genéricos ("Salvar", "Enviar").</DocDont>
          <DocDo>Amber só em momentos humanos — felicitar, fixar.</DocDo>
          <DocDont>Amber como ação primária do produto.</DocDont>
          <DocDo>Loading mantém a largura do botão (texto vira spinner).</DocDo>
          <DocDont>Trocar o label por "..." durante loading.</DocDont>
        </div>
      </DocSection>

      <DocSection title="Acessibilidade">
        <Card flat>
          <div className="stack-md">
            <div><strong>Foco visível:</strong> ring de 3px em <span className="mono">var(--border-focus)</span>, sempre presente em navegação por teclado.</div>
            <div><strong>Disabled:</strong> <span className="mono">opacity: 0.45</span> + <span className="mono">cursor: not-allowed</span>. Atributo <span className="mono">disabled</span> nativo (não pseudo-classe).</div>
            <div><strong>Icon-only:</strong> obrigatório <span className="mono">aria-label</span>. Use <span className="mono">IconButton label="..."</span>.</div>
            <div><strong>Loading:</strong> mantém foco; o botão fica não-clicável mas focável; screen-readers anunciam "Salvando, ocupado".</div>
            <div><strong>Atalhos:</strong> o chip <span className="kbd">⌘S</span> é decorativo — o atalho real deve ser registrado no nível do app, não no botão.</div>
          </div>
        </Card>
      </DocSection>
    </div>
  );
}

window.Pages = window.Pages || {};
Object.assign(window.Pages, { overview: PageOverview, foundations: PageFoundations, buttons: PageButtons });
