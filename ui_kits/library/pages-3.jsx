/* global React, Icon, Button, IconButton, Field, Input, Badge, Tag, Chip, Avatar, AvatarStack, Card, Alert, Skeleton, Spinner, Progress, EmptyState, Divider, Kbd, DocSection, DocBlock, DocAnatomy, DocDo, DocDont */

// =============================================================================
// PAGE · DISPLAY (badges, chips, tags, alerts)
// =============================================================================
function PageDisplay() {
  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>06 · Display</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Badges &amp; chips</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        Pequenos elementos visuais que dizem muito. Badges marcam estado, chips representam filtros e tags, KBDs anunciam atalhos.
      </p>

      <DocSection title="Badge · estado e categoria" lead="O componente mais reutilizado do produto. Soft por padrão, solid só pra notificações de alta prioridade.">
        <DocBlock title="Estados semânticos · soft (padrão)">
          <div className="row row-wrap">
            <Badge variant="mint" dot>Confirmado</Badge>
            <Badge variant="warm">Aniversário hoje</Badge>
            <Badge variant="info">Próximo</Badge>
            <Badge variant="danger">Conflito de horário</Badge>
            <Badge variant="neutral">Rascunho</Badge>
            <Badge>Padrão</Badge>
          </div>
        </DocBlock>

        <DocBlock title="Solid · notificações destacadas">
          <div className="row row-wrap">
            <Badge variant="solid-primary">3 novas</Badge>
            <Badge variant="solid-mint">+8</Badge>
            <Badge variant="solid-warm">Hoje</Badge>
          </div>
        </DocBlock>

        <DocBlock title="Outline · alternativa minimalista">
          <div className="row row-wrap">
            <span className="badge badge-outline">v 2.4.1</span>
            <span className="badge badge-outline">BETA</span>
            <span className="badge badge-outline">Free</span>
          </div>
        </DocBlock>

        <DocBlock title="Com ícone · contexto adicional">
          <div className="row row-wrap">
            <Badge variant="mint"><Icon name="check" size={11} strokeWidth={2.5} />Confirmado</Badge>
            <Badge variant="warm"><Icon name="cake" size={11} />Aniversário</Badge>
            <Badge variant="danger"><Icon name="warning" size={11} />Conflito</Badge>
            <Badge variant="info"><Icon name="clock" size={11} />em 2h</Badge>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Tags de ministério" lead="Tag determinística por ministério. Cada um sempre tem a mesma cor.">
        <DocBlock title="Os 6 ministérios canônicos">
          <div className="row row-wrap">
            <Tag ministry="louvor">Louvor</Tag>
            <Tag ministry="ensino">Ensino</Tag>
            <Tag ministry="kids">Kids</Tag>
            <Tag ministry="jovens">Jovens</Tag>
            <Tag ministry="recepcao">Recepção</Tag>
            <Tag ministry="midia">Mídia</Tag>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Chip · filtro, seleção, ação" lead="Pill-shaped. Maior que badge, com peso de interação.">
        <DocBlock title="Filtros aplicados · removíveis">
          <div className="row row-wrap">
            <Chip removable>Louvor</Chip>
            <Chip removable>Esta semana</Chip>
            <Chip removable>Confirmados</Chip>
            <Chip leading="plus" onClick={() => {}}>Adicionar filtro</Chip>
          </div>
        </DocBlock>

        <DocBlock title="Seleção · toggle">
          <div className="row row-wrap">
            <Chip active onClick={() => {}}>Todos</Chip>
            <Chip onClick={() => {}}>Hoje</Chip>
            <Chip onClick={() => {}}>Esta semana</Chip>
            <Chip onClick={() => {}}>Este mês</Chip>
            <Chip onClick={() => {}}>Personalizado</Chip>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Alert · mensagens contextuais" lead="Aparece dentro da página, ao lado do conteúdo relacionado. Não é toast.">
        <div className="stack-md">
          <Alert variant="info" title="Sua igreja está em período de avaliação">
            Faltam 12 dias do trial gratuito. <strong>Conheça os planos.</strong>
          </Alert>
          <Alert variant="success" title="Backup automático ativado">
            Todos os seus dados são salvos diariamente. <a href="#" style={{ fontWeight: 600 }}>Ver histórico.</a>
          </Alert>
          <Alert variant="warning" title="3 escalas com voluntários pendentes">
            Lembretes serão enviados automaticamente em 24h.
          </Alert>
          <Alert variant="danger" title="Falha ao sincronizar com o Google Calendar">
            Verifique as permissões da conta integrada. Última tentativa há 2h.
          </Alert>
        </div>
      </DocSection>

      <DocSection title="KBD · atalhos de teclado">
        <DocBlock title="Em texto inline">
          <div style={{ color: 'var(--fg-default)', lineHeight: 1.8 }}>
            Pressione <Kbd>⌘K</Kbd> para abrir a busca. <Kbd>↵</Kbd> para confirmar. <Kbd>esc</Kbd> para sair. <Kbd>⌘</Kbd>+<Kbd>S</Kbd> para salvar.
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Divider">
        <DocBlock title="Horizontal · em listas">
          <div style={{ maxWidth: 400 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <span>Lucas Almeida</span>
              <Badge variant="mint">Confirmado</Badge>
            </div>
            <Divider />
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <span>Mariana Costa</span>
              <Badge>Pendente</Badge>
            </div>
            <Divider />
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <span>Felipe Souza</span>
              <Badge variant="warm">Aniversário</Badge>
            </div>
          </div>
        </DocBlock>
        <DocBlock title="Com label · divisor de seção">
          <div className="divider-label">OU</div>
        </DocBlock>
      </DocSection>

      <DocSection title="Skeleton · loading placeholder">
        <DocBlock title="Card de membro carregando">
          <div className="card" style={{ maxWidth: 320 }}>
            <div className="row">
              <Skeleton w={36} h={36} circle />
              <div style={{ flex: 1 }}>
                <Skeleton w="60%" h={14} />
                <Skeleton w="40%" h={11} style={{ marginTop: 6 }} />
              </div>
            </div>
            <Skeleton w="100%" h={1} style={{ margin: '14px 0' }} />
            <Skeleton w="100%" h={14} />
            <Skeleton w="80%" h={14} style={{ marginTop: 6 }} />
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Progress · andamento">
        <DocBlock title="Onboarding">
          <div className="stack-md" style={{ maxWidth: 480 }}>
            <div>
              <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 'var(--fs-sm)', fontWeight: 600 }}>Configuração</span>
                <span className="mono muted" style={{ fontSize: 'var(--fs-xs)' }}>2 / 3</span>
              </div>
              <Progress value={66} />
            </div>
            <div>
              <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 'var(--fs-sm)', fontWeight: 600 }}>Meta de doações de maio</span>
                <span className="mono muted" style={{ fontSize: 'var(--fs-xs)' }}>R$ 4.250 / R$ 6.000</span>
              </div>
              <Progress value={4250} max={6000} variant="mint" />
            </div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Empty state">
        <DocBlock title="Lista de membros vazia">
          <EmptyState
            icon="users"
            title="Nenhum membro cadastrado ainda"
            body="Adicione o primeiro membro da sua igreja para começar. Você pode convidar via e-mail ou importar uma lista de CSV."
            actions={<>
              <Button iconLeft="plus">Adicionar membro</Button>
              <Button variant="secondary" iconLeft="upload">Importar CSV</Button>
            </>}
          />
        </DocBlock>
        <DocBlock title="Sem resultados na busca">
          <EmptyState
            icon="search"
            title="Nada encontrado"
            body='Tentamos por "lucassss" — talvez você quis dizer "Lucas"?'
          />
        </DocBlock>
      </DocSection>
    </div>
  );
}

// =============================================================================
// PAGE · AVATARS
// =============================================================================
function PageAvatars() {
  const people = [
    { name: 'Renata Ferreira', color: '#4F46E5' },
    { name: 'Lucas Almeida',  color: '#7C3AED' },
    { name: 'Mariana Costa',  color: '#DB2777' },
    { name: 'Felipe Souza',   color: '#4F46E5' },
    { name: 'Thiago Barros',  color: '#6366F1' },
    { name: 'Carla Mendes',   color: '#10B981' },
  ];
  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>06 · Display</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Avatars</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        Representam pessoas. Sem foto, usamos as iniciais sobre uma cor determinística — quem se chama Lucas tem sempre a mesma cor.
      </p>

      <DocSection title="Tamanhos">
        <DocBlock title="xs · sm · md · lg · xl">
          <div className="row" style={{ alignItems: 'flex-end', gap: 20 }}>
            <div className="stack-sm" style={{ alignItems: 'center' }}><Avatar name="Renata Ferreira" size="xs" /><span className="mono muted" style={{ fontSize: 10 }}>xs · 20</span></div>
            <div className="stack-sm" style={{ alignItems: 'center' }}><Avatar name="Lucas Almeida" size="sm" /><span className="mono muted" style={{ fontSize: 10 }}>sm · 28</span></div>
            <div className="stack-sm" style={{ alignItems: 'center' }}><Avatar name="Mariana Costa" size="md" /><span className="mono muted" style={{ fontSize: 10 }}>md · 36</span></div>
            <div className="stack-sm" style={{ alignItems: 'center' }}><Avatar name="Felipe Souza" size="lg" /><span className="mono muted" style={{ fontSize: 10 }}>lg · 48</span></div>
            <div className="stack-sm" style={{ alignItems: 'center' }}><Avatar name="Renata Ferreira" size="xl" /><span className="mono muted" style={{ fontSize: 10 }}>xl · 80</span></div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Com status" lead="Indicador no canto inferior direito. Use só em contexto de chat ou presença.">
        <DocBlock title="Status disponíveis">
          <div className="row" style={{ gap: 20 }}>
            <div className="stack-sm" style={{ alignItems: 'center' }}><Avatar name="Lucas" size="lg" status="online" /><span className="mono muted" style={{ fontSize: 10 }}>online</span></div>
            <div className="stack-sm" style={{ alignItems: 'center' }}><Avatar name="Mari" size="lg" status="busy" /><span className="mono muted" style={{ fontSize: 10 }}>busy</span></div>
            <div className="stack-sm" style={{ alignItems: 'center' }}><Avatar name="Felipe" size="lg" status="offline" /><span className="mono muted" style={{ fontSize: 10 }}>offline</span></div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Avatar stack" lead="Para mostrar muita gente em pouco espaço — escalas, participantes, presença.">
        <DocBlock title="Voluntários da escala · domingo">
          <div className="row">
            <AvatarStack people={people} size="md" max={4} />
            <span className="muted" style={{ fontSize: 'var(--fs-sm)' }}>6 voluntários confirmados</span>
          </div>
        </DocBlock>
        <DocBlock title="Variações de tamanho">
          <div className="stack-md">
            <AvatarStack people={people} size="xs" max={5} />
            <AvatarStack people={people} size="sm" max={5} />
            <AvatarStack people={people} size="md" max={5} />
            <AvatarStack people={people} size="lg" max={5} />
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Cores determinísticas" lead="A função avatarColor(name) hasheia o nome em uma das 8 cores do sistema. Mesmo nome = mesma cor para sempre.">
        <DocBlock title="Paleta de avatar (sem foto)">
          <div className="row row-wrap">
            {['Renata Ferreira','Lucas Almeida','Mariana Costa','Felipe Souza','Thiago Barros','Carla Mendes','André Oliveira','Pedro Rocha','Juliana Santos','João Silva'].map(n => (
              <div key={n} className="stack-sm" style={{ alignItems: 'center', gap: 4 }}>
                <Avatar name={n} size="md" />
                <span style={{ fontSize: 10, color: 'var(--fg-muted)' }}>{n.split(' ')[0]}</span>
              </div>
            ))}
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Em contexto · perfil compacto">
        <DocBlock title="Em linha de tabela">
          <div className="card">
            <div className="list">
              {people.slice(0, 4).map(p => (
                <div key={p.name} className="list-item">
                  <Avatar name={p.name} color={p.color} size="md" status="online" />
                  <div className="list-item-content">
                    <div className="list-item-title">{p.name}</div>
                    <div className="list-item-subtitle">{p.name.split(' ')[0].toLowerCase()}@vidanova.org</div>
                  </div>
                  <Badge variant="mint">Confirmado</Badge>
                </div>
              ))}
            </div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Iniciais em maiúsculo, no máximo 2 letras.</DocDo>
          <DocDont>Iniciais com 3 letras — fica ilegível em tamanhos pequenos.</DocDont>
          <DocDo>Cor determinística pelo nome — consistente em todo o produto.</DocDo>
          <DocDont>Random color por sessão — confunde quem busca a pessoa.</DocDont>
          <DocDo>Status só onde faz sentido (chat, ao-vivo).</DocDo>
          <DocDont>Status verde permanente em todo avatar do produto.</DocDont>
          <DocDo>Stack mostra até 4-5 + contador "+N".</DocDo>
          <DocDont>Stack mostrando 12 avatares — vira ruído.</DocDont>
        </div>
      </DocSection>
    </div>
  );
}

// =============================================================================
// PAGE · CARDS
// =============================================================================
function PageCards() {
  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>06 · Display</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Cards</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        Container universal. Agrupa conteúdo relacionado com hairline border e elevação mínima — nada de sombras pesadas.
      </p>

      <DocSection title="Variantes">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
          <Card>
            <div className="card-title">Default · resting</div>
            <div className="muted" style={{ fontSize: 'var(--fs-sm)', marginTop: 6 }}>Border subtle + shadow-xs. O padrão pra quase tudo.</div>
          </Card>
          <Card elevated>
            <div className="card-title">Elevated</div>
            <div className="muted" style={{ fontSize: 'var(--fs-sm)', marginTop: 6 }}>Shadow-sm. Para destaque visual em listas neutras.</div>
          </Card>
          <Card flat>
            <div className="card-title">Flat</div>
            <div className="muted" style={{ fontSize: 'var(--fs-sm)', marginTop: 6 }}>Sem shadow. Dentro de outro card, ou em layouts densos.</div>
          </Card>
          <Card emphasis>
            <div className="card-title">Emphasis</div>
            <div className="muted" style={{ fontSize: 'var(--fs-sm)', marginTop: 6 }}>Border indigo. Para o card "ativo" ou selecionado.</div>
          </Card>
          <Card interactive onClick={() => {}}>
            <div className="card-title">Interactive · hover-me</div>
            <div className="muted" style={{ fontSize: 'var(--fs-sm)', marginTop: 6 }}>Cursor pointer + shadow cresce no hover.</div>
          </Card>
          <Card style={{ background: 'var(--brand-primary)', color: '#fff', border: 'none' }}>
            <div style={{ fontSize: 'var(--fs-md)', fontWeight: 600 }}>Brand · destaque</div>
            <div style={{ fontSize: 'var(--fs-sm)', marginTop: 6, opacity: 0.85 }}>Para anúncios e CTAs principais. Use com moderação.</div>
          </Card>
        </div>
      </DocSection>

      <DocSection title="Composição · padrões comuns">
        <DocBlock title="Card de KPI">
          <Card style={{ maxWidth: 280 }}>
            <div className="card-header">
              <div>
                <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--fg-muted)' }}>Membros ativos</div>
              </div>
              <Badge variant="mint">+8</Badge>
            </div>
            <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.028em', color: 'var(--fg-strong)', fontVariantNumeric: 'tabular-nums' }}>142</div>
            <div className="mono" style={{ fontSize: 'var(--fs-xs)', color: 'var(--brand-mint-hover)', marginTop: 4 }}>↑ 6% vs. abril</div>
          </Card>
        </DocBlock>

        <DocBlock title="Card de pessoa">
          <Card style={{ maxWidth: 320 }} interactive>
            <div className="row">
              <Avatar name="Lucas Almeida" size="lg" color="#7C3AED" />
              <div style={{ flex: 1 }}>
                <div className="card-title">Lucas Almeida</div>
                <div className="card-subtitle">Vocal principal · Louvor</div>
              </div>
              <IconButton icon="more" label="Opções" />
            </div>
            <div className="row row-tight" style={{ marginTop: 12 }}>
              <Tag ministry="louvor">Louvor</Tag>
              <Badge variant="warm"><Icon name="cake" size={11} />Em 3 dias</Badge>
            </div>
          </Card>
        </DocBlock>

        <DocBlock title="Card de evento">
          <Card style={{ maxWidth: 380 }}>
            <div className="row" style={{ alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--brand-primary-soft)', color: 'var(--brand-primary-press)', padding: '6px 10px', borderRadius: 'var(--radius-md)', textAlign: 'center', minWidth: 48 }}>
                <div className="mono" style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>MAI</div>
                <div style={{ fontSize: 18, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>18</div>
              </div>
              <div style={{ flex: 1 }}>
                <div className="card-title">Culto da família</div>
                <div className="card-subtitle">Dom · 19:00 · Salão principal</div>
              </div>
              <Badge variant="info">Próximo</Badge>
            </div>
            <Divider />
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div className="row row-tight">
                <AvatarStack people={[
                  { name: 'Lucas', color: '#7C3AED' },
                  { name: 'Mari', color: '#DB2777' },
                  { name: 'Felipe', color: '#4F46E5' },
                  { name: 'Thiago', color: '#6366F1' },
                ]} size="sm" />
                <span className="muted" style={{ fontSize: 'var(--fs-xs)' }}>+4 voluntários</span>
              </div>
              <Button size="sm" variant="ghost" iconRight="chevronRight">Ver detalhes</Button>
            </div>
          </Card>
        </DocBlock>

        <DocBlock title="Card com footer">
          <Card style={{ maxWidth: 380, padding: 0 }}>
            <div style={{ padding: 20 }}>
              <div className="card-title">Reunião de líderes</div>
              <div className="card-subtitle">Toda quarta · 19:00 · Sala 2</div>
              <div style={{ marginTop: 14, fontSize: 'var(--fs-sm)', color: 'var(--fg-default)', lineHeight: 1.55 }}>
                Pauta da semana: planejamento do retiro de junho, ofertas especiais, escala de domingo.
              </div>
            </div>
            <div className="card-footer" style={{ margin: 0, padding: '12px 20px' }}>
              <span className="muted" style={{ fontSize: 'var(--fs-xs)' }}>Atualizado há 2h</span>
              <Button size="sm" variant="ghost" iconRight="arrowRight">Abrir</Button>
            </div>
          </Card>
        </DocBlock>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Padding interno 20px (--space-5). 16px em cards densos.</DocDo>
          <DocDont>Cards aninhados com 3+ níveis — vira hierarquia confusa.</DocDont>
          <DocDo>Header com título + ação (icon-button), divider, conteúdo.</DocDo>
          <DocDont>Card sem hierarquia clara — vira blob.</DocDont>
          <DocDo>Interactive só quando o card inteiro é uma ação.</DocDo>
          <DocDont>Interactive + botões internos — não fica claro o que clicar.</DocDont>
          <DocDo>Brand card só para anúncios — máximo 1 por tela.</DocDo>
          <DocDont>Brand card em listas (vira propaganda).</DocDont>
        </div>
      </DocSection>
    </div>
  );
}

window.Pages = window.Pages || {};
Object.assign(window.Pages, { display: PageDisplay, avatars: PageAvatars, cards: PageCards });
