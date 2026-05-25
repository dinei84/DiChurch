/* global React, Icon, Card, StatCard, Badge, Button, IconButton, SegmentedTabs, SectionHeader, TRANSACTIONS */

function FinancePage() {
  const [period, setPeriod] = React.useState('month');
  const totalIn = TRANSACTIONS.filter(t => t.type === 'in').reduce((a, t) => a + t.amount, 0);
  const totalOut = TRANSACTIONS.filter(t => t.type === 'out').reduce((a, t) => a + t.amount, 0);
  const balance = totalIn + totalOut; // out is negative

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 1440, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <div className="t-eyebrow" style={{ marginBottom: 6 }}>Finanças</div>
          <h1 style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--fg-strong)' }}>Financeiro</h1>
          <p style={{ fontSize: 13, color: 'var(--fg-muted)', marginTop: 4 }}>Maio de 2026 · todas as contas</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <SegmentedTabs value={period} onChange={setPeriod} tabs={[
            { value: 'week',  label: 'Semana' },
            { value: 'month', label: 'Mês' },
            { value: 'year',  label: 'Ano' },
          ]} />
          <Button variant="secondary" icon="download">Relatório</Button>
          <Button variant="primary" icon="plus">Lançamento</Button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        <StatCard label="Entradas"     value={fmt(totalIn)}      delta="+18% vs. abril"   icon="trending" iconBg="var(--success-soft)" iconColor="var(--success)" />
        <StatCard label="Saídas"       value={fmt(Math.abs(totalOut))} delta="-4% vs. abril" deltaTone="success" icon="money" iconBg="var(--warning-soft)" iconColor="#D97706" />
        <StatCard label="Saldo do mês" value={fmt(balance)}      delta="positivo"          icon="pie"      iconBg="var(--brand-primary-soft)" iconColor="var(--brand-primary)" />
        <StatCard label="Dízimos"      value="R$ 9.660" delta="58 contribuintes"        icon="users"    iconBg="var(--brand-accent-soft)" iconColor="var(--brand-accent)" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 14 }}>
        <FlowChart />
        <CategoryBreakdown />
      </div>

      <TransactionsTable />
    </div>
  );
}

function fmt(v) {
  return 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function FlowChart() {
  // bars per day for the month
  const data = [4.2, 6.1, 0, 0, 3.5, 0, 0, 0, 0, 0, 7.4, 2.0, 12.1, 8.8, 5.4, 9.2, 14.2, 6.0, 4.8, 7.1];
  const expense = [-0.7, -0.4, 0, 0, 0, 0, -1.2, 0, -0.4, 0, 0, -0.2, -0.7, -0.5, -0.3, 0, -1.1, -0.6, -0.4, -0.8];
  const max = 16;
  return (
    <Card padded={false}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div className="t-eyebrow" style={{ marginBottom: 4 }}>Fluxo mensal</div>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--fg-strong)' }}>Entradas e saídas · maio</h3>
        </div>
        <div style={{ display: 'flex', gap: 14, fontSize: 12, color: 'var(--fg-muted)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: '#16A364' }} />Entradas</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: '#FCA5A5' }} />Saídas</span>
        </div>
      </div>
      <div style={{ padding: 20 }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 220 }}>
          {data.map((v, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column-reverse', alignItems: 'center', gap: 2, height: '100%' }}>
              <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                <div style={{ width: '100%', height: `${(Math.abs(expense[i]) / max) * 100}%`, background: '#FCA5A5', borderRadius: '2px 2px 0 0', minHeight: expense[i] ? 2 : 0 }} />
                <div style={{ width: '100%', height: `${(v / max) * 100}%`, background: '#16A364', borderRadius: '4px 4px 0 0', minHeight: v ? 2 : 0 }} />
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--fg-muted)', marginTop: 8, fontFamily: 'JetBrains Mono' }}>
          <span>1</span><span>5</span><span>10</span><span>15</span><span>20</span>
        </div>
      </div>
    </Card>
  );
}

function CategoryBreakdown() {
  const cats = [
    { label: 'Dízimos',    pct: 48, color: '#4F46E5', val: 'R$ 9.660' },
    { label: 'Ofertas',    pct: 31, color: '#7C3AED', val: 'R$ 6.280' },
    { label: 'Doações',    pct: 12, color: '#16A364', val: 'R$ 2.000' },
    { label: 'Outros',     pct: 9,  color: '#F59E0B', val: 'R$ 1.180' },
  ];
  return (
    <Card padded={false}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="t-eyebrow" style={{ marginBottom: 4 }}>Distribuição</div>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--fg-strong)' }}>Por categoria</h3>
      </div>
      <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', height: 12, borderRadius: 999, overflow: 'hidden' }}>
          {cats.map(c => <div key={c.label} style={{ flex: c.pct, background: c.color }} />)}
        </div>
        {cats.map(c => (
          <div key={c.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: c.color }} />
            <span style={{ flex: 1, fontSize: 13, color: 'var(--fg-default)' }}>{c.label}</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-strong)', fontVariantNumeric: 'tabular-nums' }}>{c.val}</span>
            <span style={{ fontSize: 11, color: 'var(--fg-muted)', width: 32, textAlign: 'right' }}>{c.pct}%</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function TransactionsTable() {
  return (
    <Card padded={false}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--fg-strong)' }}>Movimentações recentes</h3>
        <a href="#" style={{ fontSize: 12, fontWeight: 600 }}>Ver tudo →</a>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ background: 'var(--bg-canvas)' }}>
            {['Data', 'Descrição', 'Categoria', 'Valor', ''].map(h => (
              <th key={h} style={{
                textAlign: 'left', padding: '10px 14px',
                fontSize: 11, fontWeight: 600, letterSpacing: '0.04em',
                textTransform: 'uppercase', color: 'var(--fg-muted)',
                borderBottom: '1px solid var(--border-subtle)',
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {TRANSACTIONS.map((t, i) => (
            <tr key={t.id} style={{ borderBottom: i < TRANSACTIONS.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
              <td style={{ padding: '12px 14px', color: 'var(--fg-muted)', fontFamily: 'JetBrains Mono', fontSize: 12 }}>{t.date}</td>
              <td style={{ padding: '12px 14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 28, height: 28, borderRadius: 8, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    background: t.type === 'in' ? 'var(--success-soft)' : 'var(--warning-soft)',
                    color: t.type === 'in' ? 'var(--success)' : 'var(--warning)' }}>
                    <Icon name={t.type === 'in' ? 'download' : 'upload'} size={14} />
                  </span>
                  <span style={{ fontWeight: 500, color: 'var(--fg-strong)' }}>{t.label}</span>
                </div>
              </td>
              <td style={{ padding: '12px 14px' }}>
                <Badge tone="neutral">{t.category}</Badge>
              </td>
              <td style={{ padding: '12px 14px', textAlign: 'right', fontVariantNumeric: 'tabular-nums', fontWeight: 600,
                color: t.type === 'in' ? 'var(--success)' : 'var(--fg-strong)' }}>
                {t.type === 'in' ? '+' : ''}{fmt(t.amount).replace('-', '−')}
              </td>
              <td style={{ padding: '12px 14px', textAlign: 'right' }}>
                <IconButton icon="more" size="sm" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

Object.assign(window, { FinancePage });
