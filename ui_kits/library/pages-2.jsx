/* global React, Icon, Button, IconButton, Field, Input, Textarea, Checkbox, Radio, Switch, Segmented, Badge, Chip, Avatar, Card, Spinner, DocSection, DocBlock, DocAnatomy, DocDo, DocDont */

// =============================================================================
// PAGE · INPUTS
// =============================================================================
function PageInputs() {
  const [v1, setV1] = React.useState('');
  const [v2, setV2] = React.useState('renata@vidanova.org');
  const [v3, setV3] = React.useState('renat');
  const [search, setSearch] = React.useState('');
  const [comboOpen, setComboOpen] = React.useState(false);
  const [comboValue, setComboValue] = React.useState('');
  const [date, setDate] = React.useState('14/05/2026');
  const [datePickerOpen, setDatePickerOpen] = React.useState(false);
  const [multiSelected, setMultiSelected] = React.useState(['louvor', 'ensino']);
  const [showPass, setShowPass] = React.useState(false);

  const peopleSuggestions = [
    { name: 'Lucas Almeida', role: 'Vocal · Louvor', color: '#7C3AED' },
    { name: 'Felipe Souza',  role: 'Tecladista · Louvor', color: '#4F46E5' },
    { name: 'Mariana Costa', role: 'Recepção', color: '#DB2777' },
    { name: 'Thiago Barros', role: 'Mídia', color: '#6366F1' },
  ];

  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>04 · Controles</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Inputs</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        Tudo que recebe texto, número ou seleção do usuário. Todos os inputs compartilham o mesmo container — só muda o conteúdo interno e o estado.
      </p>

      <DocSection title="Anatomia" lead="Container único, slots dedicados. O label vive fora; helper e error compartilham o mesmo espaço vertical.">
        <DocBlock title="Field completo">
          <div style={{ maxWidth: 380 }}>
            <Field label="E-mail" required helper="Use o e-mail que sua igreja tem cadastrado.">
              <Input leadingIcon="mail" value={v2} onChange={(e) => setV2(e.target.value)} placeholder="seu@email.com" />
            </Field>
          </div>
          <DocAnatomy items={[
            { token: 'field-label',    desc: 'Sentence-case. 12px, weight 600. Asterisco em --danger quando obrigatório.' },
            { token: 'icon-leading',   desc: 'Ícone Lucide 16px em --fg-muted. Vira --brand-primary no foco.' },
            { token: 'placeholder',    desc: 'pt-BR conciso. Não duplique o label.' },
            { token: 'field-helper',   desc: 'Aparece quando NÃO há erro nem sucesso. 12px em --fg-muted.' },
            { token: 'field-error',    desc: 'Substitui o helper. 12px em --danger com ícone à esquerda.' },
            { token: ':focus-within',  desc: 'Border vira --brand-primary, ring de 3px em --border-focus.' },
          ]} />
        </DocBlock>
      </DocSection>

      <DocSection title="Tipos">
        <DocBlock title="Text · com label, helper, ícone" subtitle="O caso 95%">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, maxWidth: 720 }}>
            <Field label="Nome completo" required>
              <Input value={v3} onChange={(e) => setV3(e.target.value)} placeholder="Como você se chama?" />
            </Field>
            <Field label="WhatsApp" helper="DDD + número, só dígitos">
              <Input leadingIcon="message" value="11 99999-1234" placeholder="11 99999-9999" />
            </Field>
          </div>
        </DocBlock>

        <DocBlock title="Password · com toggle de visibilidade">
          <div style={{ maxWidth: 380 }}>
            <Field label="Senha" helper="Mínimo 8 caracteres com 1 número.">
              <div className="input" style={{ width: '100%' }}>
                <span className="icon-leading"><Icon name="lock" size={16} /></span>
                <input type={showPass ? 'text' : 'password'} defaultValue="secretpass1" style={{ flex: 1, minWidth: 0, background: 'transparent', border: 'none', outline: 'none', font: 'inherit', color: 'inherit' }} />
                <button onClick={() => setShowPass(s => !s)} style={{ color: 'var(--fg-muted)', cursor: 'pointer', display: 'inline-flex' }} aria-label="Mostrar senha">
                  <Icon name={showPass ? 'eyeOff' : 'eye'} size={16} />
                </button>
              </div>
            </Field>
          </div>
        </DocBlock>

        <DocBlock title="Email · com validação visual" subtitle="Sucesso quando o email tem formato válido">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, maxWidth: 720 }}>
            <Field label="E-mail" success={v2.includes('@') ? 'Formato válido' : null}>
              <Input leadingIcon="mail" type="email" value={v2} onChange={(e) => setV2(e.target.value)} success={v2.includes('@')} />
            </Field>
            <Field label="E-mail" error="Já existe uma conta com esse e-mail. Tente recuperar a senha.">
              <Input leadingIcon="mail" type="email" defaultValue="renata@vidanova.org" error />
            </Field>
          </div>
        </DocBlock>

        <DocBlock title="Search · com atalho ⌘K" subtitle="Background fica em sunken até receber foco, então sobe pra surface">
          <div style={{ maxWidth: 480 }}>
            <Input
              leadingIcon="search"
              kbd="⌘K"
              placeholder="Buscar pessoas, escalas, eventos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ background: 'var(--bg-sunken)', borderColor: 'transparent' }}
            />
          </div>
        </DocBlock>

        <DocBlock title="Textarea · com contagem de caracteres">
          <div style={{ maxWidth: 600 }}>
            <Field label="Recado para o mural" helper={`${v1.length} / 280 caracteres`}>
              <Textarea value={v1} onChange={(e) => setV1(e.target.value.slice(0, 280))} rows={4} placeholder="Compartilhe um aviso, agradecimento ou mudança de horário..." />
            </Field>
          </div>
        </DocBlock>

        <DocBlock title="Select · nativo estilizado">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, maxWidth: 720 }}>
            <Field label="Ministério">
              <div className="input" style={{ position: 'relative', width: '100%' }}>
                <select defaultValue="louvor" style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', appearance: 'none', font: 'inherit', color: 'inherit', cursor: 'pointer' }}>
                  <option value="louvor">Louvor</option>
                  <option value="ensino">Ensino</option>
                  <option value="kids">Kids</option>
                  <option value="recepcao">Recepção</option>
                </select>
                <span className="icon-trailing"><Icon name="chevronDown" size={16} /></span>
              </div>
            </Field>
            <Field label="Função">
              <div className="input" style={{ position: 'relative', width: '100%' }}>
                <select defaultValue="" style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', appearance: 'none', font: 'inherit', color: 'var(--fg-muted)' }}>
                  <option value="" disabled>Selecione uma função...</option>
                  <option>Vocal principal</option>
                  <option>Backing vocal</option>
                  <option>Teclado</option>
                </select>
                <span className="icon-trailing"><Icon name="chevronDown" size={16} /></span>
              </div>
            </Field>
          </div>
        </DocBlock>

        <DocBlock title="Combobox · busca com sugestões">
          <div style={{ maxWidth: 480, position: 'relative' }}>
            <Field label="Atribuir voluntário" helper="Digite o nome para filtrar pessoas">
              <Input
                leadingIcon="search"
                value={comboValue}
                onChange={(e) => { setComboValue(e.target.value); setComboOpen(true); }}
                onFocus={() => setComboOpen(true)}
                placeholder="Buscar voluntário..."
              />
            </Field>
            {comboOpen && (
              <div style={{ position: 'absolute', top: 'calc(100% - 4px)', left: 0, right: 0, marginTop: 6, padding: 4, background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)', zIndex: 5 }}>
                {peopleSuggestions
                  .filter(p => p.name.toLowerCase().includes(comboValue.toLowerCase()))
                  .map(p => (
                    <div key={p.name} className="menu-item" onClick={() => { setComboValue(p.name); setComboOpen(false); }}>
                      <Avatar name={p.name} color={p.color} size="sm" />
                      <div>
                        <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 500, color: 'var(--fg-strong)' }}>{p.name}</div>
                        <div style={{ fontSize: 'var(--fs-2xs)', color: 'var(--fg-muted)' }}>{p.role}</div>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </DocBlock>

        <DocBlock title="Date picker · com calendário inline">
          <div style={{ maxWidth: 320, position: 'relative' }}>
            <Field label="Data do evento">
              <Input
                leadingIcon="calendar"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                trailingIcon="chevronDown"
                placeholder="dd/mm/aaaa"
                onFocus={() => setDatePickerOpen(true)}
              />
            </Field>
            {datePickerOpen && (
              <div className="popover" style={{ position: 'absolute', top: 'calc(100% - 4px)', left: 0, marginTop: 6, padding: 16, width: 260, zIndex: 5 }} onMouseLeave={() => setDatePickerOpen(false)}>
                <MiniCalendar selected={14} onSelect={(d) => { setDate(`${String(d).padStart(2,'0')}/05/2026`); setDatePickerOpen(false); }} />
              </div>
            )}
          </div>
        </DocBlock>

        <DocBlock title="Multi-select · com chips">
          <div style={{ maxWidth: 600 }}>
            <Field label="Ministérios que você atende" helper="Selecione todos que se aplicam">
              <div className="input" style={{ minHeight: 36, height: 'auto', flexWrap: 'wrap', padding: 6, gap: 6, width: '100%' }}>
                {multiSelected.map(m => (
                  <Chip key={m} removable onRemove={() => setMultiSelected(s => s.filter(x => x !== m))}>
                    {m === 'louvor' && 'Louvor'}
                    {m === 'ensino' && 'Ensino'}
                    {m === 'kids' && 'Kids'}
                    {m === 'recepcao' && 'Recepção'}
                    {m === 'midia' && 'Mídia'}
                  </Chip>
                ))}
                <input
                  placeholder={multiSelected.length === 0 ? "Adicionar ministério..." : ""}
                  style={{ flex: 1, minWidth: 100, background: 'transparent', border: 'none', outline: 'none', font: 'inherit', color: 'inherit' }}
                />
              </div>
            </Field>
            <div className="row row-tight" style={{ marginTop: 10, flexWrap: 'wrap' }}>
              <span className="muted" style={{ fontSize: 'var(--fs-xs)' }}>Sugestões:</span>
              {['louvor','ensino','kids','recepcao','midia'].filter(m => !multiSelected.includes(m)).map(m => (
                <Chip key={m} leading="plus" onClick={() => setMultiSelected(s => [...s, m])}>
                  {m === 'louvor' && 'Louvor'}
                  {m === 'ensino' && 'Ensino'}
                  {m === 'kids' && 'Kids'}
                  {m === 'recepcao' && 'Recepção'}
                  {m === 'midia' && 'Mídia'}
                </Chip>
              ))}
            </div>
          </div>
        </DocBlock>

        <DocBlock title="Input com prefix / suffix · máscara visual">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            <Field label="Valor da oferta">
              <Input prefix="R$" defaultValue="1.250,00" />
            </Field>
            <Field label="Subdomínio">
              <Input defaultValue="vidanova" suffix=".dichurch.app" />
            </Field>
            <Field label="Duração">
              <Input defaultValue="90" suffix="min" />
            </Field>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Estados" lead="Cada estado é um token diferente — não improvise.">
        <DocBlock title="Lado a lado">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, maxWidth: 720 }}>
            <Field label="Default">
              <Input placeholder="Digite aqui..." />
            </Field>
            <Field label="Focus" helper="Border --brand-primary + ring de 3px">
              <Input value="renata@vidanova.org" style={{ borderColor: 'var(--brand-primary)', boxShadow: 'var(--shadow-focus)' }} />
            </Field>
            <Field label="Disabled">
              <Input disabled placeholder="Não editável" defaultValue="vidanova.dichurch.app" />
            </Field>
            <Field label="Read-only" helper="Aparece como disabled mas é focável">
              <Input defaultValue="ID: ch_4f2a8d" style={{ background: 'var(--bg-sunken)', color: 'var(--fg-muted)' }} />
            </Field>
            <Field label="Erro" error="E-mail já cadastrado">
              <Input leadingIcon="mail" defaultValue="renata@vidanova.org" error />
            </Field>
            <Field label="Sucesso" success="Disponível">
              <Input defaultValue="vidanova" suffix=".dichurch.app" success />
            </Field>
            <Field label="Loading" helper="Verificando disponibilidade...">
              <div className="input">
                <input defaultValue="vidanova" style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', font: 'inherit', color: 'inherit' }} />
                <Spinner size="sm" />
              </div>
            </Field>
            <Field label="Hover">
              <Input defaultValue="hover comparison" style={{ borderColor: 'var(--border-strong)' }} />
            </Field>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Tamanhos">
        <DocBlock title="sm / md / lg">
          <div className="stack-md">
            <div className="row"><span style={{ width: 60, fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)' }}>sm · 28</span><Input size="sm" placeholder="Pequeno" /></div>
            <div className="row"><span style={{ width: 60, fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)' }}>md · 36</span><Input placeholder="Padrão" /></div>
            <div className="row"><span style={{ width: 60, fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)' }}>lg · 44</span><Input size="lg" placeholder="Grande" /></div>
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Label sempre acima, sentence-case.</DocDo>
          <DocDont>Label flutuante "à la Material" — diverge do tom.</DocDont>
          <DocDo>Placeholder é exemplo, não label.</DocDo>
          <DocDont>"Digite o e-mail" como placeholder. Use "seu@email.com".</DocDont>
          <DocDo>Helper text aparece sempre que houver erro/sucesso.</DocDo>
          <DocDont>Mensagens de erro em alert/toast separado.</DocDont>
          <DocDo>Asterisco em --danger só para required.</DocDo>
          <DocDont>"(opcional)" — todos os outros campos já são opcionais.</DocDont>
        </div>
      </DocSection>

      <DocSection title="Acessibilidade">
        <Card flat>
          <div className="stack-md">
            <div><strong>Label associado:</strong> sempre via <span className="mono">&lt;label&gt;</span> envolvendo o input ou <span className="mono">htmlFor</span>. Screen-readers anunciam o label antes do valor.</div>
            <div><strong>Erros:</strong> <span className="mono">aria-invalid="true"</span> + <span className="mono">aria-describedby</span> apontando para a mensagem de erro.</div>
            <div><strong>Required:</strong> atributo <span className="mono">required</span> nativo + <span className="mono">aria-required="true"</span>. O asterisco visual é decorativo.</div>
            <div><strong>Foco visível:</strong> ring de 3px sempre presente em <span className="mono">:focus-visible</span>. Não esconda nunca.</div>
            <div><strong>Combobox:</strong> roles ARIA: <span className="mono">role="combobox"</span>, <span className="mono">aria-expanded</span>, <span className="mono">aria-controls</span>. Navegação por ↑↓.</div>
          </div>
        </Card>
      </DocSection>
    </div>
  );
}

// Mini calendar component
function MiniCalendar({ selected, onSelect }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <button className="btn btn-ghost btn-sm btn-icon-only" style={{ width: 24, height: 24 }}><Icon name="chevronLeft" size={14} /></button>
        <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 600 }}>Maio · 2026</div>
        <button className="btn btn-ghost btn-sm btn-icon-only" style={{ width: 24, height: 24 }}><Icon name="chevronRight" size={14} /></button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2 }}>
        {['D','S','T','Q','Q','S','S'].map((d, i) => (
          <div key={i} style={{ textAlign: 'center', fontSize: 10, fontWeight: 700, color: 'var(--fg-muted)', textTransform: 'uppercase', padding: '4px 0' }}>{d}</div>
        ))}
        {[null,null,null,null,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31].map((d, i) => {
          if (d === null) return <div key={i} />;
          const active = d === selected;
          const today = d === 14;
          return (
            <button
              key={i}
              onClick={() => onSelect && onSelect(d)}
              style={{
                width: 28, height: 28, borderRadius: 'var(--radius-sm)',
                background: active ? 'var(--brand-primary)' : 'transparent',
                color: active ? '#fff' : today ? 'var(--brand-primary)' : 'var(--fg-default)',
                fontSize: 'var(--fs-xs)', fontWeight: active ? 600 : today ? 600 : 500,
                cursor: 'pointer', border: today && !active ? '1px solid var(--brand-primary)' : 'none',
              }}
            >{d}</button>
          );
        })}
      </div>
    </div>
  );
}

// =============================================================================
// PAGE · SELECTION
// =============================================================================
function PageSelection() {
  const [agreed, setAgreed] = React.useState(true);
  const [interests, setInterests] = React.useState({ louvor: true, ensino: false, kids: true });
  const [role, setRole] = React.useState('admin');
  const [notif, setNotif] = React.useState({ email: true, push: false, sms: false });
  const [view, setView] = React.useState('week');

  return (
    <div>
      <div style={{ fontSize: 'var(--fs-2xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>05 · Controles</div>
      <h1 style={{ fontSize: 'var(--fs-4xl)', fontWeight: 700, letterSpacing: '-0.032em', marginTop: 8 }}>Selection</h1>
      <p style={{ marginTop: 12, fontSize: 'var(--fs-lg)', color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 720 }}>
        Checkbox, radio, switch, segmented. Cada um responde a uma pergunta diferente — a escolha não é estética, é semântica.
      </p>

      <DocSection title="Quando usar cada um">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {[
            { c: 'Checkbox', q: '"Quais?"', a: 'Múltiplas opções independentes, ou uma única opção opt-in.' },
            { c: 'Radio',    q: '"Qual?"',   a: 'Uma opção entre 2-5 mutuamente exclusivas, todas visíveis.' },
            { c: 'Switch',   q: '"Sim/não?"',a: 'Liga/desliga imediato. Efeito instantâneo, sem botão "Salvar".' },
            { c: 'Segmented',q: '"Qual visão?"', a: 'Filtra/troca uma visualização. 2-3 opções curtas.' },
          ].map(x => (
            <Card key={x.c} flat>
              <div className="strong">{x.c}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-xs)', color: 'var(--brand-primary)', marginTop: 2 }}>{x.q}</div>
              <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)', marginTop: 8, lineHeight: 1.5 }}>{x.a}</div>
            </Card>
          ))}
        </div>
      </DocSection>

      <DocSection title="Checkbox" lead="Para múltiplas opções independentes ou um opt-in isolado.">
        <DocBlock title="Lista de checkbox · ministérios">
          <div className="stack-md">
            <Checkbox label="Louvor" hint="Equipe musical e operação do som" checked={interests.louvor} onChange={() => setInterests(i => ({...i, louvor: !i.louvor}))} />
            <Checkbox label="Ensino" hint="EBD, círculos de estudo, palavra" checked={interests.ensino} onChange={() => setInterests(i => ({...i, ensino: !i.ensino}))} />
            <Checkbox label="Kids" hint="Crianças 0-12 anos" checked={interests.kids} onChange={() => setInterests(i => ({...i, kids: !i.kids}))} />
            <Checkbox label="Recepção" hint="Boas-vindas, encaminhamento" disabled />
          </div>
        </DocBlock>

        <DocBlock title="Estados">
          <div className="row" style={{ alignItems: 'flex-start' }}>
            <Checkbox label="Default" />
            <Checkbox label="Marcado" checked />
            <Checkbox label="Indeterminado" indeterminate />
            <Checkbox label="Disabled" disabled />
            <Checkbox label="Disabled+marcado" checked disabled />
          </div>
        </DocBlock>

        <DocBlock title="Em formulário · termos">
          <Checkbox
            checked={agreed}
            onChange={() => setAgreed(a => !a)}
            label="Eu li e aceito os termos de uso"
            hint="A DiChurch nunca vai compartilhar dados da sua igreja sem autorização."
          />
        </DocBlock>
      </DocSection>

      <DocSection title="Radio" lead="Mutuamente exclusivas. 2-5 opções, todas visíveis ao mesmo tempo.">
        <DocBlock title="Lista de radio · permissões">
          <div className="stack-md">
            {[
              { v: 'admin',      l: 'Admin',      h: 'Acesso total: configurações, financeiro, todos os ministérios.' },
              { v: 'lider',      l: 'Líder',      h: 'Gerencia ministérios específicos atribuídos a você.' },
              { v: 'voluntario', l: 'Voluntário', h: 'Vê e responde às próprias escalas.' },
            ].map(r => (
              <Radio key={r.v} name="role" value={r.v} label={r.l} hint={r.h} checked={role === r.v} onChange={() => setRole(r.v)} />
            ))}
          </div>
        </DocBlock>

        <DocBlock title="Estados">
          <div className="row">
            <Radio label="Default" name="states-a" />
            <Radio label="Marcado" name="states-b" checked />
            <Radio label="Disabled" disabled />
            <Radio label="Disabled+marcado" checked disabled />
          </div>
        </DocBlock>
      </DocSection>

      <DocSection title="Switch" lead="Para configurações que mudam algo imediatamente, sem confirmação.">
        <DocBlock title="Preferências de notificação">
          <Card flat>
            <div className="stack-md">
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <div>
                  <div className="strong">E-mail</div>
                  <div className="muted" style={{ fontSize: 'var(--fs-xs)', marginTop: 2 }}>Receber resumo diário no e-mail cadastrado</div>
                </div>
                <Switch checked={notif.email} onChange={() => setNotif(n => ({...n, email: !n.email}))} />
              </div>
              <Divider />
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <div>
                  <div className="strong">Push no celular</div>
                  <div className="muted" style={{ fontSize: 'var(--fs-xs)', marginTop: 2 }}>Avisos quando alguém te marca em uma escala</div>
                </div>
                <Switch checked={notif.push} onChange={() => setNotif(n => ({...n, push: !n.push}))} />
              </div>
              <Divider />
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <div>
                  <div className="strong">SMS</div>
                  <div className="muted" style={{ fontSize: 'var(--fs-xs)', marginTop: 2 }}>Apenas para lembretes urgentes — custo extra</div>
                </div>
                <Switch checked={notif.sms} onChange={() => setNotif(n => ({...n, sms: !n.sms}))} disabled />
              </div>
            </div>
          </Card>
        </DocBlock>
      </DocSection>

      <DocSection title="Segmented control" lead="Para alternar visualizações relacionadas — calendário, filtros, modos.">
        <DocBlock title="Visualização do calendário">
          <Segmented
            value={view}
            onChange={setView}
            options={[
              { value: 'day',   label: 'Dia' },
              { value: 'week',  label: 'Semana' },
              { value: 'month', label: 'Mês' },
            ]}
          />
        </DocBlock>

        <DocBlock title="Com ícones">
          <Segmented
            value="list"
            onChange={() => {}}
            options={[
              { value: 'list', label: 'Lista' },
              { value: 'grid', label: 'Grade' },
            ]}
          />
        </DocBlock>
      </DocSection>

      <DocSection title="Regras de uso">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <DocDo>Checkbox para opt-in/múltipla. Radio para "uma de N".</DocDo>
          <DocDont>Radio para opt-in único. Use checkbox.</DocDont>
          <DocDo>Switch salva instantaneamente — confirme via toast se quiser.</DocDo>
          <DocDont>Switch num form que precisa do botão "Salvar".</DocDont>
          <DocDo>Segmented para 2-3 opções curtas, mutuamente exclusivas.</DocDo>
          <DocDont>Segmented com 5+ opções. Vire dropdown ou tabs.</DocDont>
        </div>
      </DocSection>

      <DocSection title="Acessibilidade">
        <Card flat>
          <div className="stack-md">
            <div><strong>Checkbox/Radio:</strong> input nativo escondido visualmente mas focável. O visual é decorativo — o estado vem do <span className="mono">:checked</span>.</div>
            <div><strong>Grupos de radio:</strong> mesma propriedade <span className="mono">name</span> — o teclado ↑↓ navega entre eles e Space marca.</div>
            <div><strong>Switch:</strong> role <span className="mono">switch</span> + <span className="mono">aria-checked</span>. Screen-readers anunciam "Ligado/Desligado".</div>
            <div><strong>Segmented:</strong> role <span className="mono">tablist</span> com <span className="mono">tab</span> children. Use <span className="mono">aria-selected</span>.</div>
          </div>
        </Card>
      </DocSection>
    </div>
  );
}

window.Pages = window.Pages || {};
Object.assign(window.Pages, { inputs: PageInputs, selection: PageSelection });
