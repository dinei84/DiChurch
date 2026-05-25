/* global React, Icon, Button, IconButton, Field, Input, Badge, Tag, Chip, Avatar, AvatarStack, Card, Alert, Skeleton, Spinner, Progress, EmptyState, Divider, Kbd, DocSection, DocBlock, DocAnatomy, DocDo, DocDont */

// =============================================================================
// PAGE · FEEDBACK (toast · alert · banner)
// =============================================================================
function PageFeedback() {
  const [toasts, setToasts] = React.useState([]);
  const push = (toast) => {
    const id = Math.random().toString(36).slice(2, 8);
    setToasts((ts) => [...ts, { id, ...toast }]);
    setTimeout(() => setToasts((ts) => ts.filter((t) => t.id !== id)), 4200);
  };

  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>08 · Feedback</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Toast · alert · banner</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        Como o sistema responde. Cada formato tem urgência e ciclo de vida próprios:
        toast some sozinho, alert pede atenção contextual, banner persiste até resolver.
      </p>

      <DocSection title="Quando usar cada um">
        <Card flat>
          <table className="table">
            <thead>
              <tr><th>Tipo</th><th>Onde</th><th>Dura</th><th>Ação</th><th>Exemplo</th></tr>
            </thead>
            <tbody>
              <tr><td className="td-strong">Toast</td><td>Bottom-right</td><td className="td-numeric">4s</td><td>Opcional ("Desfazer")</td><td>"Escala salva."</td></tr>
              <tr><td className="td-strong">Alert</td><td>Inline na página</td><td>Até dismissar</td><td>Opcional</td><td>"3 voluntários pendentes"</td></tr>
              <tr><td className="td-strong">Banner</td><td>Topo da página</td><td>Persistente</td><td>Geralmente sim</td><td>"Faltam 12 dias do trial"</td></tr>
              <tr><td className="td-strong">Inline</td><td>Junto ao campo</td><td>Até corrigir</td><td>—</td><td>"E-mail inválido"</td></tr>
            </tbody>
          </table>
        </Card>
      </DocSection>

      <DocSection title="Toast · efêmero" lead="Bottom-right. Auto-dismiss em 4s. Stackável. Idêntico em mobile (bottom safe-area).">
        <DocBlock title="Variantes semânticas">
          <div className="stack-md" style={{ maxWidth: 380 }}>
            <div className="toast toast-success">
              <span className="toast-icon"><Icon name="success" size={18} /></span>
              <div style={{ flex: 1 }}>
                <div className="toast-title">Escala salva.</div>
                <div className="toast-body">3 voluntários receberão convite por e-mail.</div>
              </div>
              <span className="toast-close"><Icon name="close" size={14} /></span>
            </div>
            <div className="toast toast-warning">
              <span className="toast-icon"><Icon name="warning" size={18} /></span>
              <div style={{ flex: 1 }}>
                <div className="toast-title">Conflito de horário</div>
                <div className="toast-body">Lucas já tem outra escala no mesmo dia.</div>
              </div>
              <span className="toast-close"><Icon name="close" size={14} /></span>
            </div>
            <div className="toast toast-danger">
              <span className="toast-icon"><Icon name="danger" size={18} /></span>
              <div style={{ flex: 1 }}>
                <div className="toast-title">Falha ao sincronizar</div>
                <div className="toast-body">Verifique sua conexão e tente novamente.</div>
              </div>
              <span className="toast-close"><Icon name="close" size={14} /></span>
            </div>
            <div className="toast">
              <span className="toast-icon"><Icon name="info" size={18} /></span>
              <div style={{ flex: 1 }}>
                <div className="toast-title">5 convites enviados</div>
                <div className="toast-body">Você pode acompanhar as confirmações em Comunicação.</div>
              </div>
              <span className="toast-close"><Icon name="close" size={14} /></span>
            </div>
          </div>
        </DocBlock>

        <DocBlock title="Com ação · undo pattern">
          <div className="toast" style={{ maxWidth: 380 }}>
            <span className="toast-icon"><Icon name="trash" size={18} /></span>
            <div style={{ flex: 1 }}>
              <div className="toast-title">Mariana removida da escala</div>
              <div className="toast-body">Você tem 4 segundos para desfazer.</div>
            </div>
            <button className="btn btn-ghost btn-sm" style={{ marginLeft: 6 }}>Desfazer</button>
          </div>
        </DocBlock>

        <DocBlock title="Trigger ao vivo · bottom-right">
          <div className="row row-wrap">
            <Button variant="mint" iconLeft="check" onClick={() => push({ variant: 'success', title: 'Escala salva.', body: 'Convites serão enviados em alguns segundos.' })}>Disparar success</Button>
            <Button variant="warm" onClick={() => push({ variant: 'warning', title: 'Conflito detectado', body: 'Lucas já tem escala neste horário.' })}>Disparar warning</Button>
            <Button variant="danger" onClick={() => push({ variant: 'danger', title: 'Falha ao sincronizar', body: 'Tentaremos novamente em 30s.' })}>Disparar danger</Button>
            <Button variant="secondary" onClick={() => push({ variant: 'info', title: 'Tudo certo', body: '5 convites enviados.' })}>Disparar info</Button>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Alert · contextual e inline" lead="Aparece ao lado do conteúdo relacionado, NÃO em overlay.">
        <div className="stack-md">
          <Alert variant="info" title="Sua igreja está em período de avaliação">
            Faltam 12 dias do trial gratuito. <a href="#" style={{ fontWeight: 600 }}>Conheça os planos.</a>
          </Alert>
          <Alert variant="success" title="Backup automático ativado">
            Todos os seus dados são salvos diariamente.
          </Alert>
          <Alert variant="warning" title="3 escalas com voluntários pendentes">
            Lembretes serão enviados automaticamente em 24h.
          </Alert>
          <Alert variant="danger" title="Falha ao sincronizar com o Google Calendar">
            Verifique as permissões da conta integrada. Última tentativa há 2h.
          </Alert>
        </div>
      </DocSection>

      <DocSection title="Banner · persistente, topo da página" lead="Sempre full-width. Bom para trial, manutenção, comunicado global.">
        <DocBlock title="Variantes">
          <div className="stack-md">
            <div className="banner banner-mint">
              <Icon name="check" size={16} />
              <span><strong>Plano atualizado.</strong> Aproveite os novos recursos.</span>
              <button className="btn btn-ghost btn-sm banner-action" style={{ color: '#fff' }}>Ver o que mudou</button>
            </div>
            <div className="banner banner-warm">
              <Icon name="warning" size={16} />
              <span><strong>Faltam 12 dias do trial.</strong> Escolha um plano para continuar.</span>
              <button className="btn btn-secondary btn-sm banner-action">Ver planos</button>
            </div>
            <div className="banner banner-neutral">
              <Icon name="info" size={16} />
              <span><strong>Manutenção programada</strong> · domingo 18/05, 02:00 – 04:00. Acesso pode oscilar.</span>
              <button className="btn btn-ghost btn-sm banner-action" style={{ color: '#fff' }}>Detalhes</button>
            </div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Inline · erro junto ao campo">
        <DocBlock title="Validação local — sempre próxima do erro">
          <div style={{ maxWidth: 360 }}>
            <Field label="E-mail" error="Esse e-mail já está em uso por outro membro." required>
              <Input defaultValue="lucas@familia.com" leadingIcon="mail" error />
            </Field>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Toast para confirmação rápida de ação ("Salvo", "Enviado").</DocDo>
          <DocDont>Toast para erros bloqueantes — esses pedem modal ou alert.</DocDont>
          <DocDo>Alert quando a info contextualiza o conteúdo da página.</DocDo>
          <DocDont>Alert no topo da página descolado do conteúdo.</DocDont>
          <DocDo>Banner persistente para condições globais (trial, manutenção).</DocDo>
          <DocDont>Banner para sucesso de ação isolada — isso é toast.</DocDont>
          <DocDo>Copy: 1 frase no título, 1 frase no body. Imperativa ou descritiva.</DocDo>
          <DocDont>"Tudo certo! 🎉🎉 Sua ação foi concluída com sucesso totalmente."</DocDont>
        </div>
      </DocSection>

      {/* Live toast stack (bottom-right) */}
      <div style={{ position: 'fixed', right: 24, bottom: 24, display: 'flex', flexDirection: 'column', gap: 8, zIndex: 1000, pointerEvents: 'none' }}>
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.variant === 'info' ? '' : t.variant}`.trim()} style={{ minWidth: 320, pointerEvents: 'auto' }}>
            <span className="toast-icon"><Icon name={t.variant === 'success' ? 'success' : t.variant === 'warning' ? 'warning' : t.variant === 'danger' ? 'danger' : 'info'} size={18} /></span>
            <div style={{ flex: 1 }}>
              <div className="toast-title">{t.title}</div>
              <div className="toast-body">{t.body}</div>
            </div>
            <span className="toast-close" onClick={() => setToasts((ts) => ts.filter((x) => x.id !== t.id))}><Icon name="close" size={14} /></span>
          </div>
        ))}
      </div>
    </div>
  );
}

// =============================================================================
// PAGE · LOADING & SKELETONS
// =============================================================================
function PageLoading() {
  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>08 · Feedback</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Loading &amp; skeletons</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        Quando o sistema pensa, ele mostra. Skeleton é o padrão — preserva layout.
        Spinner só onde skeleton não cabe. Nada de animações decorativas.
      </p>

      <DocSection title="Skeleton · shape-aware" lead="Tem que parecer com o conteúdo final. Não use um único bloco genérico.">
        <DocBlock title="Linha de texto · 3 tamanhos">
          <div className="stack-sm" style={{ maxWidth: 460 }}>
            <Skeleton w="40%" h={11} />
            <Skeleton w="80%" h={14} />
            <Skeleton w="60%" h={18} />
          </div>
        </DocBlock>

        <DocBlock title="Avatar + texto · padrão lista de membros">
          <div style={{ maxWidth: 460 }} className="stack-md">
            {[1, 2, 3].map((i) => (
              <div key={i} className="row" style={{ alignItems: 'center' }}>
                <Skeleton w={40} h={40} circle />
                <div style={{ flex: 1 }}>
                  <Skeleton w="50%" h={14} />
                  <Skeleton w="30%" h={11} style={{ marginTop: 6 }} />
                </div>
                <Skeleton w={64} h={20} style={{ borderRadius: 'var(--radius-md)' }} />
              </div>
            ))}
          </div>
        </DocBlock>

        <DocBlock title="Card · escala carregando">
          <div className="card" style={{ maxWidth: 360 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <Skeleton w={110} h={14} />
              <Skeleton w={50} h={18} style={{ borderRadius: 999 }} />
            </div>
            <Skeleton w="100%" h={1} style={{ margin: '14px 0' }} />
            <Skeleton w="100%" h={14} />
            <Skeleton w="85%" h={14} style={{ marginTop: 6 }} />
            <Skeleton w="60%" h={14} style={{ marginTop: 6 }} />
            <div className="row" style={{ marginTop: 16 }}>
              <Skeleton w={28} h={28} circle />
              <Skeleton w={28} h={28} circle style={{ marginLeft: -8 }} />
              <Skeleton w={28} h={28} circle style={{ marginLeft: -8 }} />
              <span className="spacer" />
              <Skeleton w={80} h={28} style={{ borderRadius: 'var(--radius-md)' }} />
            </div>
          </div>
        </DocBlock>

        <DocBlock title="Tabela · linhas pulsando">
          <div className="card card-flat" style={{ padding: 0, overflow: 'hidden' }}>
            <table className="table">
              <thead>
                <tr><th>Nome</th><th>Ministério</th><th>Última escala</th><th style={{ textAlign: 'right' }}>Status</th></tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4].map((i) => (
                  <tr key={i}>
                    <td><div className="row"><Skeleton w={28} h={28} circle /><Skeleton w={120} h={12} /></div></td>
                    <td><Skeleton w={70} h={18} style={{ borderRadius: 999 }} /></td>
                    <td><Skeleton w={90} h={12} /></td>
                    <td style={{ textAlign: 'right' }}><Skeleton w={70} h={18} style={{ borderRadius: 999, display: 'inline-block' }} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Spinner · pontual" lead="Quando há mudança rápida (<1s) e o skeleton seria visualmente exagerado.">
        <DocBlock title="3 tamanhos">
          <div className="row row-loose">
            <div className="row row-tight"><Spinner size="sm" /><span style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-xs)' }}>sm · 12px</span></div>
            <div className="row row-tight"><Spinner /><span style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-xs)' }}>md · 16px</span></div>
            <div className="row row-tight"><Spinner size="lg" /><span style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-xs)' }}>lg · 24px</span></div>
          </div>
        </DocBlock>

        <DocBlock title="Dentro de botão · loading inline">
          <div className="row row-wrap">
            <Button loading>Salvando</Button>
            <Button variant="secondary" loading>Importando…</Button>
            <Button variant="mint" loading>Confirmando</Button>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Progress · com fim conhecido" lead="Para uploads, importações, onboarding. Sempre com valor numérico ao lado.">
        <DocBlock title="Determinado · 3 estados">
          <div className="stack-md" style={{ maxWidth: 460 }}>
            <div>
              <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 'var(--fs-sm)', fontWeight: 600 }}>Importando membros</span>
                <span className="mono muted" style={{ fontSize: 'var(--fs-xs)' }}>23 / 142</span>
              </div>
              <Progress value={23} max={142} />
            </div>
            <div>
              <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 'var(--fs-sm)', fontWeight: 600 }}>Meta de doações de maio</span>
                <span className="mono muted" style={{ fontSize: 'var(--fs-xs)' }}>R$ 4.250 / R$ 6.000 · 71%</span>
              </div>
              <Progress value={4250} max={6000} variant="mint" />
            </div>
            <div>
              <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 'var(--fs-sm)', fontWeight: 600 }}>Configuração da igreja</span>
                <span className="mono muted" style={{ fontSize: 'var(--fs-xs)' }}>3 / 3 ✓</span>
              </div>
              <Progress value={100} variant="mint" />
            </div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Skeleton com a forma do conteúdo (avatar, texto, ações).</DocDo>
          <DocDont>Bloco genérico que não lembra o resultado final.</DocDont>
          <DocDo>Skeleton aparece em &lt; 300ms; se for instantâneo, sem skeleton.</DocDo>
          <DocDont>Skeleton piscando em loads de 50ms — flicker.</DocDont>
          <DocDo>Spinner em botão durante mutação (POST, salvar).</DocDo>
          <DocDont>Spinner cobrindo a página inteira como única feedback.</DocDont>
          <DocDo>Progress com valor numérico exato ao lado.</DocDo>
          <DocDont>Progress indeterminado quando você sabe o total.</DocDont>
        </div>
      </DocSection>
    </div>
  );
}

// =============================================================================
// PAGE · EMPTY STATES
// =============================================================================
function PageEmpty() {
  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>08 · Feedback</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Empty &amp; error states</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        O vazio também é design. Cada empty state tem ícone, copy clara e — quando faz sentido — uma ação.
      </p>

      <DocSection title="First-run · convite a criar" lead="Nunca foi populado. Aponte o caminho.">
        <DocBlock title="Membros · ainda sem cadastros">
          <EmptyState
            icon="users"
            title="Nenhum membro cadastrado ainda"
            body="Adicione o primeiro membro da sua igreja para começar. Você pode convidar por e-mail ou importar CSV."
            actions={<>
              <Button iconLeft="plus">Adicionar membro</Button>
              <Button variant="secondary" iconLeft="upload">Importar CSV</Button>
            </>}
          />
        </DocBlock>
        <DocBlock title="Escalas · primeira vez">
          <EmptyState
            icon="calendar"
            title="Comece criando sua primeira escala"
            body="Defina o evento, escolha o ministério e o sistema sugere os voluntários."
            actions={<Button iconLeft="plus">Nova escala</Button>}
          />
        </DocBlock>
      </DocSection>

      <DocSection title="Filtro/busca · sem resultados" lead="Existe conteúdo, mas a query não bateu. Ofereça correção ou limpar filtros.">
        <DocBlock title="Busca · sugestão de correção">
          <EmptyState
            icon="search"
            title="Nada encontrado"
            body='Tentamos por "lucassss" — talvez você quis dizer "Lucas".'
            actions={<Button variant="secondary">Limpar busca</Button>}
          />
        </DocBlock>
        <DocBlock title="Filtros aplicados · zero match">
          <EmptyState
            icon="filter"
            title="Nenhum membro corresponde aos filtros"
            body="Você tem 3 filtros ativos: Louvor, Confirmado, esta semana."
            actions={<Button variant="ghost">Limpar filtros</Button>}
          />
        </DocBlock>
      </DocSection>

      <DocSection title="Erro · não foi possível carregar" lead="Mostre o que falhou e ofereça reload.">
        <DocBlock title="Falha de rede / servidor">
          <EmptyState
            icon="warning"
            title="Não foi possível carregar"
            body="Verifique sua conexão e tente novamente. Se persistir, fale com o suporte."
            actions={<>
              <Button iconLeft="loader">Tentar novamente</Button>
              <Button variant="ghost">Contatar suporte</Button>
            </>}
          />
        </DocBlock>
        <DocBlock title="Sem permissão">
          <EmptyState
            icon="lock"
            title="Você não tem acesso a esta área"
            body="Peça ao administrador da sua igreja para liberar a aba Financeiro."
            actions={<Button variant="secondary">Voltar ao início</Button>}
          />
        </DocBlock>
      </DocSection>

      <DocSection title="Celebratório · concluiu uma fase" lead="O único momento em que o tom pode esquentar.">
        <DocBlock title="Inbox zero">
          <div className="empty-state">
            <span className="empty-state-icon" style={{ background: 'var(--brand-mint-soft)', color: 'var(--brand-mint-hover)' }}><Icon name="check" size={24} /></span>
            <div className="empty-state-title">Tudo em dia.</div>
            <div className="empty-state-body">Nenhuma pendência. Você pode respirar.</div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Inline · empty pequeno" lead="Dentro de um widget. Sem grande ilustração.">
        <DocBlock title="Card sem dados">
          <Card flat style={{ maxWidth: 320 }}>
            <div className="card-title">Aniversariantes da semana</div>
            <div style={{ padding: '20px 0 8px', textAlign: 'center', color: 'var(--fg-muted)', fontSize: 'var(--fs-sm)' }}>
              <Icon name="cake" size={20} color="var(--fg-subtle)" />
              <div style={{ marginTop: 4 }}>Nenhum aniversário nos próximos 7 dias.</div>
            </div>
          </Card>
        </DocBlock>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Sempre 3 elementos: ícone, título, body.</DocDo>
          <DocDont>"Vazio." sem contexto nem ação.</DocDont>
          <DocDo>Ação primária quando faz sentido criar/recarregar.</DocDo>
          <DocDont>2 ações primárias — escolha uma.</DocDont>
          <DocDo>Copy descritiva, sem culpar o usuário.</DocDo>
          <DocDont>"Ops! Você ainda não tem nada aqui 😢"</DocDont>
          <DocDo>Em first-run, mostre o caminho: "comece criando…".</DocDo>
          <DocDont>Apenas "Nenhum dado encontrado." em first-run.</DocDont>
        </div>
      </DocSection>
    </div>
  );
}

// =============================================================================
// PAGE · MODAL & DRAWER
// =============================================================================
function PageModal() {
  const [open, setOpen] = React.useState(null);
  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>09 · Overlay</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Modal &amp; drawer</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        Sobreposições com fluxo dedicado. Modal trava o usuário em uma decisão.
        Drawer roda em paralelo — você consulta detalhes sem perder o contexto.
      </p>

      <DocSection title="Modal · confirm destrutivo" lead="Center, scrim, max-width 480. O padrão para 'tem certeza?'.">
        <DocBlock title="Estrutura: header + body + footer">
          <div style={{ position: 'relative', height: 340, background: 'var(--bg-canvas)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'var(--scrim)' }} />
            <div className="modal" style={{ position: 'absolute', top: 50, left: '50%', transform: 'translateX(-50%)', width: 440, animation: 'none' }}>
              <div className="modal-header">
                <div className="modal-title">Remover Mariana da escala?</div>
              </div>
              <div className="modal-body">
                Esta ação não pode ser desfeita. Ela será notificada por e-mail e a vaga ficará aberta para outro voluntário.
              </div>
              <div className="modal-footer">
                <Button variant="ghost">Cancelar</Button>
                <Button variant="danger" iconLeft="trash">Remover</Button>
              </div>
            </div>
          </div>
        </DocBlock>

        <DocBlock title="Modal · formulário">
          <div style={{ position: 'relative', height: 480, background: 'var(--bg-canvas)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'var(--scrim)' }} />
            <div className="modal" style={{ position: 'absolute', top: 40, left: '50%', transform: 'translateX(-50%)', width: 460, animation: 'none' }}>
              <div className="modal-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="modal-title">Adicionar membro</div>
                <IconButton icon="close" size="sm" />
              </div>
              <div className="modal-body">
                <div className="stack-md">
                  <Field label="Nome completo" required>
                    <Input placeholder="Mariana Costa" />
                  </Field>
                  <Field label="E-mail" helper="Para enviar o convite.">
                    <Input placeholder="mariana@email.com" leadingIcon="mail" />
                  </Field>
                  <Field label="Ministério">
                    <Input placeholder="Selecione…" trailingIcon="chevronDown" />
                  </Field>
                </div>
              </div>
              <div className="modal-footer">
                <Button variant="ghost">Cancelar</Button>
                <Button>Adicionar &amp; convidar</Button>
              </div>
            </div>
          </div>
        </DocBlock>

        <DocBlock title="Triggers ao vivo">
          <div className="row row-wrap">
            <Button variant="danger" iconLeft="trash" onClick={() => setOpen('destructive')}>Excluir escala…</Button>
            <Button iconLeft="plus" onClick={() => setOpen('form')}>Adicionar membro…</Button>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Drawer · slide-in lateral" lead="Para detalhes contextuais — você não perde a lista de origem.">
        <DocBlock title="Detalhe de membro · 420 px de largura">
          <div style={{ position: 'relative', height: 460, background: 'var(--bg-canvas)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, padding: 16 }}>
              {[1, 2, 3, 4, 5].map((i) => <div key={i} style={{ height: 28, borderRadius: 6, background: 'var(--bg-sunken)', marginBottom: 8 }} />)}
            </div>
            <div style={{ position: 'absolute', inset: 0, background: 'var(--scrim)' }} />
            <div className="drawer" style={{ width: 380 }}>
              <div className="drawer-header">
                <div className="row">
                  <Avatar name="Lucas Almeida" />
                  <div>
                    <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--fg-strong)' }}>Lucas Almeida</div>
                    <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)' }}>Louvor · membro desde 2021</div>
                  </div>
                </div>
                <IconButton icon="close" size="sm" />
              </div>
              <div className="drawer-body">
                <div className="stack-md">
                  <div>
                    <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--fg-muted)', marginBottom: 6 }}>Contato</div>
                    <div style={{ fontSize: 'var(--fs-sm)' }}>lucas@familia.com</div>
                    <div style={{ fontSize: 'var(--fs-sm)' }}>(11) 9 9876-5432</div>
                  </div>
                  <Divider />
                  <div>
                    <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--fg-muted)', marginBottom: 8 }}>Próximas escalas</div>
                    <div className="stack-sm">
                      <div className="row" style={{ justifyContent: 'space-between' }}>
                        <span style={{ fontSize: 'var(--fs-sm)' }}>Domingo 18/05 · 08:00</span>
                        <Badge variant="mint" dot>Confirmado</Badge>
                      </div>
                      <div className="row" style={{ justifyContent: 'space-between' }}>
                        <span style={{ fontSize: 'var(--fs-sm)' }}>Quarta 21/05 · 19:30</span>
                        <Badge>Pendente</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Sheet · mobile bottom slide-up" lead="Equivalente mobile do drawer. Drag-handle no topo.">
        <DocBlock title="Ações contextuais">
          <div style={{ width: 320, margin: '0 auto', height: 420, background: 'var(--bg-canvas)', border: '1px solid var(--border-subtle)', borderRadius: 24, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,16,32,0.4)' }} />
            <div className="sheet" style={{ position: 'absolute', boxShadow: 'var(--shadow-xl)' }}>
              <div className="sheet-handle" />
              <div style={{ padding: '12px 20px 24px' }}>
                <div style={{ fontSize: 'var(--fs-md)', fontWeight: 600, color: 'var(--fg-strong)', marginBottom: 12 }}>Mariana Costa</div>
                <div className="menu" style={{ border: 'none', boxShadow: 'none', padding: 0 }}>
                  <div className="menu-item"><span className="menu-item-icon"><Icon name="message" size={16} /></span>Enviar mensagem</div>
                  <div className="menu-item"><span className="menu-item-icon"><Icon name="calendar" size={16} /></span>Ver escalas</div>
                  <div className="menu-item"><span className="menu-item-icon"><Icon name="edit" size={16} /></span>Editar membro</div>
                  <div className="menu-divider" />
                  <div className="menu-item" data-danger="true"><span className="menu-item-icon"><Icon name="trash" size={16} /></span>Remover da igreja</div>
                </div>
              </div>
            </div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Modal para decisões — confirm, formulário curto, escolha bloqueante.</DocDo>
          <DocDont>Modal para conteúdo navegável. Use uma rota.</DocDont>
          <DocDo>Drawer para detalhes que existem como objeto navegável.</DocDo>
          <DocDont>Drawer com formulário longo (use modal ou rota).</DocDont>
          <DocDo>1 modal por vez. Esc fecha. Click no scrim fecha (não destrutivo).</DocDo>
          <DocDont>Modal sobre modal. Stacks de overlays.</DocDont>
        </div>
      </DocSection>

      {/* Triggered modals */}
      {open === 'destructive' && (
        <div style={{ position: 'fixed', inset: 0, background: 'var(--scrim)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setOpen(null)}>
          <div className="modal" style={{ width: 440 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header"><div className="modal-title">Excluir escala?</div></div>
            <div className="modal-body">Esta ação não pode ser desfeita. Todos os voluntários serão notificados.</div>
            <div className="modal-footer">
              <Button variant="ghost" onClick={() => setOpen(null)}>Cancelar</Button>
              <Button variant="danger" iconLeft="trash" onClick={() => setOpen(null)}>Excluir</Button>
            </div>
          </div>
        </div>
      )}
      {open === 'form' && (
        <div style={{ position: 'fixed', inset: 0, background: 'var(--scrim)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setOpen(null)}>
          <div className="modal" style={{ width: 460 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="modal-title">Adicionar membro</div>
              <IconButton icon="close" size="sm" onClick={() => setOpen(null)} />
            </div>
            <div className="modal-body">
              <div className="stack-md">
                <Field label="Nome completo" required><Input placeholder="Ex.: Mariana Costa" autoFocus /></Field>
                <Field label="E-mail" helper="Para enviar o convite."><Input placeholder="mariana@email.com" leadingIcon="mail" /></Field>
              </div>
            </div>
            <div className="modal-footer">
              <Button variant="ghost" onClick={() => setOpen(null)}>Cancelar</Button>
              <Button onClick={() => setOpen(null)}>Adicionar</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// PAGE · DROPDOWN & MENU
// =============================================================================
function PageDropdown() {
  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>09 · Overlay</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Dropdown &amp; menu</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        Menus contextuais. Disparados por um botão ou pelo right-click. Itens com ícone, label, shortcut e (opcionalmente) divider/seção.
      </p>

      <DocSection title="Menu básico" lead="Itens com ícone, label e atalho. Hover destaca, foco com setas.">
        <DocBlock title="Menu de ações do membro">
          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
            <div className="menu" style={{ width: 220, position: 'relative' }}>
              <div className="menu-item"><span className="menu-item-icon"><Icon name="message" size={16} /></span>Enviar mensagem<span className="kbd">M</span></div>
              <div className="menu-item"><span className="menu-item-icon"><Icon name="calendar" size={16} /></span>Ver escalas</div>
              <div className="menu-item"><span className="menu-item-icon"><Icon name="edit" size={16} /></span>Editar<span className="kbd">E</span></div>
              <div className="menu-divider" />
              <div className="menu-item"><span className="menu-item-icon"><Icon name="copy" size={16} /></span>Duplicar</div>
              <div className="menu-item"><span className="menu-item-icon"><Icon name="download" size={16} /></span>Exportar</div>
              <div className="menu-divider" />
              <div className="menu-item" data-danger="true"><span className="menu-item-icon"><Icon name="trash" size={16} /></span>Remover<span className="kbd">⌘⌫</span></div>
            </div>
            <DocAnatomy items={[
              { token: '--menu width',  desc: 'Geralmente 200-240 px. Adapta ao label mais longo.' },
              { token: '--shadow-md',   desc: 'Elevação. Border 1px em --border-subtle.' },
              { token: 'Hover item',    desc: '--bg-hover, texto --fg-strong. Ícone idem.' },
              { token: 'Section label', desc: 'ALL CAPS, --fs-2xs. Para agrupar 5+ itens.' },
              { token: 'Divider',       desc: '1 px de --border-subtle, com 4 px de respiro.' },
              { token: 'Danger item',   desc: 'Texto --danger. Hover muda fundo p/ --danger-soft.' },
            ]} />
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Com seções · menu maior">
        <div className="menu" style={{ width: 240 }}>
          <div className="menu-section-label">Conta</div>
          <div className="menu-item"><span className="menu-item-icon"><Icon name="user" size={16} /></span>Meu perfil</div>
          <div className="menu-item"><span className="menu-item-icon"><Icon name="settings" size={16} /></span>Preferências<span className="kbd">⌘,</span></div>
          <div className="menu-divider" />
          <div className="menu-section-label">Igreja</div>
          <div className="menu-item"><span className="menu-item-icon"><Icon name="home" size={16} /></span>Sua igreja</div>
          <div className="menu-item"><span className="menu-item-icon"><Icon name="users" size={16} /></span>Equipe administrativa</div>
          <div className="menu-divider" />
          <div className="menu-item" data-danger="true"><span className="menu-item-icon"><Icon name="close" size={16} /></span>Sair</div>
        </div>
      </DocSection>

      <DocSection title="Menu com checkbox · seleção múltipla">
        <div className="menu" style={{ width: 240 }}>
          <div className="menu-section-label">Filtrar por ministério</div>
          {[
            { label: 'Louvor', checked: true },
            { label: 'Ensino', checked: false },
            { label: 'Kids', checked: true },
            { label: 'Jovens', checked: false },
            { label: 'Recepção', checked: false },
            { label: 'Mídia', checked: false },
          ].map((it) => (
            <label key={it.label} className="menu-item" style={{ cursor: 'pointer' }}>
              <span style={{ width: 14, height: 14, borderRadius: 4, border: '1.5px solid var(--border-default)', background: it.checked ? 'var(--brand-primary)' : 'transparent', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>
                {it.checked && <Icon name="check" size={10} strokeWidth={2.5} />}
              </span>
              {it.label}
              {it.checked && <span style={{ marginLeft: 'auto', fontSize: 'var(--fs-2xs)', color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)' }}>3</span>}
            </label>
          ))}
          <div className="menu-divider" />
          <div className="menu-item"><span className="menu-item-icon"><Icon name="filter" size={16} /></span>Limpar filtros</div>
        </div>
      </DocSection>

      <DocSection title="Trigger · botão / icon button / right-click">
        <DocBlock title="Disparado por botão · padrão">
          <div className="row row-wrap" style={{ alignItems: 'flex-start' }}>
            <div style={{ position: 'relative' }}>
              <Button variant="secondary" iconRight="chevronDown">Mais ações</Button>
              <div className="menu" style={{ position: 'absolute', top: 'calc(100% + 6px)', left: 0, width: 200 }}>
                <div className="menu-item"><span className="menu-item-icon"><Icon name="upload" size={16} /></span>Importar CSV</div>
                <div className="menu-item"><span className="menu-item-icon"><Icon name="download" size={16} /></span>Exportar CSV</div>
                <div className="menu-divider" />
                <div className="menu-item"><span className="menu-item-icon"><Icon name="settings" size={16} /></span>Configurar colunas</div>
              </div>
            </div>
            <div style={{ position: 'relative' }}>
              <IconButton icon="more" />
              <div className="menu" style={{ position: 'absolute', top: 'calc(100% + 6px)', left: -100, width: 180 }}>
                <div className="menu-item"><span className="menu-item-icon"><Icon name="edit" size={16} /></span>Editar</div>
                <div className="menu-item"><span className="menu-item-icon"><Icon name="copy" size={16} /></span>Duplicar</div>
                <div className="menu-item" data-danger="true"><span className="menu-item-icon"><Icon name="trash" size={16} /></span>Remover</div>
              </div>
            </div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Verbos no imperativo: "Enviar", "Editar", "Remover".</DocDo>
          <DocDont>Substantivos: "Mensagem", "Edição", "Remoção".</DocDont>
          <DocDo>Item destrutivo no final, com divider.</DocDo>
          <DocDont>"Remover" no meio do menu, sem cor.</DocDont>
          <DocDo>Atalhos visíveis para itens frequentes.</DocDo>
          <DocDont>Esconder atalhos só na documentação.</DocDont>
          <DocDo>Máx 8 itens por menu — agrupe com seção se passar.</DocDo>
          <DocDont>Listas de 20 itens — vire dropdown com busca.</DocDont>
        </div>
      </DocSection>
    </div>
  );
}

// =============================================================================
// PAGE · TOOLTIP & POPOVER
// =============================================================================
function PageTooltip() {
  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>09 · Overlay</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Tooltip &amp; popover</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        Informação adicional sob demanda. Tooltip é leve, só texto, ao hover. Popover é rico, ao clique, pode conter ações.
      </p>

      <DocSection title="Tooltip" lead="Aparece em 400 ms de hover. Texto curto, 1 linha. Sem ações dentro.">
        <DocBlock title="Em 4 posições">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, padding: 32 }}>
            {[
              { pos: 'top',    label: 'Notificações',  iconName: 'bell' },
              { pos: 'right',  label: 'Convidar membro', iconName: 'plus' },
              { pos: 'bottom', label: 'Configurações',  iconName: 'settings' },
              { pos: 'left',   label: 'Sair',           iconName: 'close' },
            ].map((t) => (
              <div key={t.pos} style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8 }}>
                <IconButton icon={t.iconName} />
                <div className="tooltip" style={{
                  position: 'absolute',
                  ...(t.pos === 'top'    && { bottom: 'calc(100% + 18px)' }),
                  ...(t.pos === 'bottom' && { top: 'calc(100% + 18px)' }),
                  ...(t.pos === 'left'   && { right: 'calc(100% + 18px)', top: 18 }),
                  ...(t.pos === 'right'  && { left: 'calc(100% + 18px)', top: 18 }),
                }}>{t.label}</div>
                <span className="mono muted" style={{ fontSize: 'var(--fs-2xs)', marginTop: 24 }}>{t.pos}</span>
              </div>
            ))}
          </div>
        </DocBlock>

        <DocBlock title="Com atalho · padrão de ações">
          <div style={{ display: 'flex', justifyContent: 'center', padding: 24, position: 'relative' }}>
            <Button>Salvar alterações</Button>
            <div className="tooltip" style={{ position: 'absolute', bottom: 0, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              Salvar e fechar <span className="kbd" style={{ background: 'rgba(255,255,255,0.12)', color: '#fff' }}>⌘S</span>
            </div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Popover" lead="Conteúdo rico — texto, formulário curto, ações. Dispara com clique, fecha com esc/outside-click.">
        <DocBlock title="Confirmação inline">
          <div style={{ position: 'relative', padding: 32, display: 'flex', justifyContent: 'center' }}>
            <Button variant="danger" iconLeft="trash">Remover escala</Button>
            <div className="popover" style={{ position: 'absolute', top: 80, padding: 16, width: 280, boxShadow: 'var(--shadow-lg)' }}>
              <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--fg-strong)' }}>Remover esta escala?</div>
              <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)', marginTop: 4 }}>Os voluntários serão notificados.</div>
              <div className="row" style={{ marginTop: 12, justifyContent: 'flex-end' }}>
                <Button size="sm" variant="ghost">Cancelar</Button>
                <Button size="sm" variant="danger">Remover</Button>
              </div>
            </div>
          </div>
        </DocBlock>

        <DocBlock title="Mini formulário · agendar lembrete">
          <div style={{ position: 'relative', padding: 32, display: 'flex', justifyContent: 'center' }}>
            <Button variant="secondary" iconLeft="bell">Agendar lembrete</Button>
            <div className="popover" style={{ position: 'absolute', top: 80, padding: 16, width: 320, boxShadow: 'var(--shadow-lg)' }}>
              <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--fg-strong)', marginBottom: 10 }}>Novo lembrete</div>
              <div className="stack-sm">
                <Input size="sm" placeholder="Ex.: Confirmar voluntários" />
                <div className="row" style={{ gap: 6 }}>
                  <Input size="sm" defaultValue="18/05/2026" leadingIcon="calendar" />
                  <Input size="sm" defaultValue="19:30" />
                </div>
              </div>
              <div className="row" style={{ marginTop: 12, justifyContent: 'flex-end' }}>
                <Button size="sm" variant="ghost">Cancelar</Button>
                <Button size="sm">Agendar</Button>
              </div>
            </div>
          </div>
        </DocBlock>

        <DocBlock title="Hover card · preview rico">
          <div style={{ position: 'relative', padding: 24 }}>
            <a href="#" style={{ color: 'var(--brand-primary)', fontWeight: 600 }}>@Lucas Almeida</a>
            <span style={{ marginLeft: 6, color: 'var(--fg-default)' }}>foi escalado para o louvor de domingo.</span>
            <div className="popover" style={{ position: 'absolute', top: 38, left: 0, padding: 14, width: 260, boxShadow: 'var(--shadow-lg)' }}>
              <div className="row">
                <Avatar name="Lucas Almeida" />
                <div>
                  <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--fg-strong)' }}>Lucas Almeida</div>
                  <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)' }}>Louvor · Mídia</div>
                </div>
              </div>
              <div className="row row-tight" style={{ marginTop: 10 }}>
                <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)' }}>12 escalas neste ano</span>
                <span className="badge-dot" style={{ background: 'var(--success)' }} />
                <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)' }}>online</span>
              </div>
              <Button size="sm" variant="secondary" full style={{ marginTop: 10 }}>Ver perfil</Button>
            </div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Tooltip só com texto. Curto, descritivo, 1 linha.</DocDo>
          <DocDont>Tooltip com botões ou inputs (vire popover).</DocDont>
          <DocDo>Delay de 400 ms ao entrar; 0 ms ao sair entre tooltips próximos.</DocDo>
          <DocDont>Tooltip aparece instantâneo — quebra hover-and-go.</DocDont>
          <DocDo>Popover ao clique. Esc fecha. Click fora fecha.</DocDo>
          <DocDont>Popover ao hover — perde por acidente, frustrante.</DocDont>
          <DocDo>Em mobile, substitua tooltip por label visível (sem hover).</DocDo>
          <DocDont>Tooltip-only em mobile — informação escondida.</DocDont>
        </div>
      </DocSection>
    </div>
  );
}

window.Pages = window.Pages || {};
Object.assign(window.Pages, {
  feedback: PageFeedback,
  loading: PageLoading,
  empty: PageEmpty,
  modal: PageModal,
  dropdown: PageDropdown,
  tooltip: PageTooltip,
});
