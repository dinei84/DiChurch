/* global window */
// =============================================================================
// DiChurch · Comunicação · Sample data
// =============================================================================

const PEOPLE_C = {
  lucas:   { id: 'lucas',   name: 'Lucas Almeida',  initials: 'LA', color: '#7C3AED' },
  felipe:  { id: 'felipe',  name: 'Felipe Souza',   initials: 'FS', color: '#0891B2' },
  carla:   { id: 'carla',   name: 'Carla Mendes',   initials: 'CM', color: '#D97706' },
  andre:   { id: 'andre',   name: 'André Oliveira', initials: 'AO', color: '#10B981' },
  mariana: { id: 'mariana', name: 'Mariana Costa',  initials: 'MC', color: '#DB2777' },
  thiago:  { id: 'thiago',  name: 'Thiago Barros',  initials: 'TB', color: '#6366F1' },
  pedro:   { id: 'pedro',   name: 'Pedro Rocha',    initials: 'PR', color: '#4F46E5' },
  renata:  { id: 'renata',  name: 'Renata Ferreira',initials: 'RF', color: '#4F46E5' },
  julia:   { id: 'julia',   name: 'Júlia Santos',   initials: 'JS', color: '#7C3AED' },
};

const CHANNELS = [
  { id: 'geral',          name: 'Geral',           type: 'public',       members: 142, icon: 'home',    unread: 3 },
  { id: 'avisos',         name: 'avisos-igreja',   type: 'announcement', members: 142, icon: 'bell',    unread: 1, pinned: true },
  { id: 'louvor',         name: 'louvor',          type: 'ministry',     ministry: 'louvor',  members: 18, unread: 12, mention: true },
  { id: 'ensino',         name: 'ensino',          type: 'ministry',     ministry: 'ensino',  members: 12, unread: 0 },
  { id: 'kids',           name: 'kids',            type: 'ministry',     ministry: 'kids',    members: 8,  unread: 4 },
  { id: 'jovens',         name: 'jovens',          type: 'ministry',     ministry: 'jovens',  members: 22, unread: 0 },
  { id: 'lideres',        name: 'lideres',         type: 'private',      members: 6,  unread: 2 },
  { id: 'eventos-2026',   name: 'eventos-2026',    type: 'project',      members: 14, unread: 0 },
];

// Operational system messages — the differentiator
const OPS_KIND = {
  schedule_confirmed: { icon: 'check',    color: 'mint',   verb: 'confirmou presença' },
  schedule_declined:  { icon: 'close',    color: 'neutral',verb: 'recusou' },
  schedule_changed:   { icon: 'clock',    color: 'warm',   verb: 'mudou o horário' },
  sub_requested:      { icon: 'users',    color: 'warm',   verb: 'pediu substituição' },
  sub_accepted:       { icon: 'check',    color: 'mint',   verb: 'aceitou substituir' },
  pinned:             { icon: 'pin',      color: 'warm',   verb: 'fixou um aviso' },
};

const POSTS_GERAL = [
  // pinned by leader
  {
    id: 'p1', kind: 'message', channel: 'geral',
    author: 'renata', time: 'há 2h', timeFull: 'qua, 13 mai · 14:30',
    pinned: true, priority: 'important',
    content: 'Pessoal, **as inscrições para o retiro de famílias** abriram hoje e vão até dia 25. Vagas limitadas (60 famílias). Link no canal #avisos-igreja.',
    reactions: [{ emoji: '🙏', count: 24, mine: false }, { emoji: '❤️', count: 12, mine: true }, { emoji: '🎉', count: 4 }],
    replies: 8,
    mentions: [],
  },
  // operational
  {
    id: 'p2', kind: 'ops_summary', channel: 'geral',
    time: 'há 4h',
    kindType: 'schedule_confirmed',
    summary: 'André, Felipe e Carla confirmaram presença · Culto da família · dom · 19:00',
    href: 'esc-1',
  },
  // regular
  {
    id: 'p3', kind: 'message', channel: 'geral',
    author: 'mariana', time: 'há 6h', timeFull: 'qua, 13 mai · 10:14',
    content: 'Quem vai estar amanhã na reunião de oração? Estou organizando o café compartilhado e queria saber quantos somos.',
    reactions: [{ emoji: '☕', count: 7 }, { emoji: '✋', count: 5, mine: true }],
    replies: 12,
  },
  // operational warning
  {
    id: 'p4', kind: 'ops_summary', channel: 'geral',
    time: 'há 8h',
    kindType: 'sub_requested',
    summary: 'Lucas pediu substituição · Culto da família · dom · vocal principal',
    href: 'esc-1',
  },
  // message
  {
    id: 'p5', kind: 'message', channel: 'geral',
    author: 'andre', time: 'ontem', timeFull: 'ter, 12 mai · 21:08',
    content: 'Galera, vamos relembrar: **chegamos sempre 30 min antes**. Passagem de som não é opcional. Domingo é domingo. 🎸',
    reactions: [{ emoji: '🙌', count: 18 }, { emoji: '💯', count: 6 }],
    replies: 3,
  },
];

const POSTS_LOUVOR = [
  {
    id: 'l1', kind: 'message', channel: 'louvor',
    author: 'andre', time: 'há 1h', timeFull: 'qua, 13 mai · 15:22',
    pinned: true,
    content: 'Repertório de domingo (Culto da família · 17 mai):\n\n1. Grande és Tu (G)\n2. Lugar Secreto (D)\n3. Sou Teu Filho (C)\n4. Tudo Pertence a Ti (A)\n\nQuem precisa de cifra fala comigo. 🎸',
    reactions: [{ emoji: '🎸', count: 8, mine: true }, { emoji: '🙏', count: 5 }],
    replies: 4,
    mentions: [],
  },
  {
    id: 'l2', kind: 'message', channel: 'louvor',
    author: 'lucas', time: 'há 45m',
    content: 'André, posso responder mais tarde sobre domingo? Tô vendo agenda com a Carol.',
    reactions: [],
    replies: 0,
    mentions: ['andre'],
  },
  {
    id: 'l3', kind: 'ops_summary', channel: 'louvor',
    time: 'há 30m',
    kindType: 'sub_requested',
    summary: 'Lucas pediu substituição · Culto da família · vocal principal',
  },
  {
    id: 'l4', kind: 'message', channel: 'louvor',
    author: 'andre', time: 'há 20m',
    content: '@Júlia consegue cobrir o Lucas no domingo? Vocal principal. Te mandei o pedido pelo app.',
    mentions: ['julia'],
    reactions: [{ emoji: '👀', count: 2 }],
    replies: 2,
  },
  {
    id: 'l5', kind: 'message', channel: 'louvor',
    author: 'julia', time: 'há 8m',
    content: 'Consigo sim! Já confirmei pelo app. 🙌',
    reactions: [{ emoji: '🎉', count: 6, mine: true }, { emoji: '❤️', count: 4 }],
    replies: 1,
  },
  {
    id: 'l6', kind: 'ops_summary', channel: 'louvor',
    time: 'há 7m',
    kindType: 'sub_accepted',
    summary: 'Júlia aceitou substituir Lucas · Culto da família · vocal principal',
  },
];

// DM conversations
const DM_LIST = [
  {
    id: 'dm1', with: 'andre', lastMessage: 'tudo certo pra domingo então 🙌', time: '14:30', unread: 0, online: true,
  },
  {
    id: 'dm2', with: 'renata', lastMessage: 'Lucas, podemos conversar amanhã sobre o ensino?', time: '12:15', unread: 2, online: false,
  },
  {
    id: 'dm3', with: 'julia', lastMessage: 'Valeu por aceitar 🙏', time: 'ontem', unread: 0, online: true,
  },
  {
    id: 'dm4', with: 'carla', lastMessage: 'Você: a cifra é em D mesmo', time: 'ontem', unread: 0, online: false,
  },
  {
    id: 'dm5', with: 'felipe', lastMessage: 'que arranjo bonito esse 👏', time: 'seg', unread: 0, online: false,
  },
];

const DM_THREAD = {
  with: 'andre',
  messages: [
    { from: 'andre', time: '14:20', text: 'Lucas, e aí, vai pra domingo?' },
    { from: 'lucas', time: '14:24', text: 'Tô vendo agenda com a Carol. Te dou retorno hoje à noite.' },
    { from: 'andre', time: '14:25', text: 'Tranquilo. Se não rolar a gente chama a Júlia, ela disse que tá disponível.' },
    { from: 'lucas', time: '14:27', text: 'Beleza, valeu o cuidado 🙏' },
    { from: 'lucas', time: '14:28', text: 'Acabei de pedir substituição pelo app. Júlia já aceitou.' },
    { from: 'andre', time: '14:30', text: 'tudo certo pra domingo então 🙌' },
  ],
};

// Notifications inbox (Linear-style)
const NOTIFS = [
  { id: 'n1', group: 'Hoje', kind: 'mention', actor: 'andre', verb: 'mencionou você em', context: '#louvor', preview: '@Júlia consegue cobrir o Lucas...', time: '8m', unread: true, action: 'reply' },
  { id: 'n2', group: 'Hoje', kind: 'schedule_confirmed', actor: 'julia', verb: 'aceitou substituir você em', context: 'Culto da família · dom', preview: null, time: '7m', unread: true, action: 'view' },
  { id: 'n3', group: 'Hoje', kind: 'reaction', actor: 'andre', verb: 'reagiu com 🙌 ao seu recado em', context: '#geral', preview: 'Galera, vamos relembrar: chegamos sempre 30...', time: '1h', unread: false, action: null },
  { id: 'n4', group: 'Hoje', kind: 'reply', actor: 'carla', verb: 'respondeu na thread', context: 'Repertório de domingo', preview: 'Pego o teclado então, beleza?', time: '2h', unread: false, action: 'reply' },
  { id: 'n5', group: 'Ontem', kind: 'announce', actor: 'renata', verb: 'fixou um aviso em', context: '#avisos-igreja', preview: 'Inscrições do retiro de famílias abriram hoje...', time: 'ontem', unread: false, action: 'view' },
  { id: 'n6', group: 'Ontem', kind: 'dm', actor: 'renata', verb: 'enviou uma mensagem direta', context: '', preview: 'Lucas, podemos conversar amanhã sobre o ensino?', time: 'ontem', unread: false, action: 'reply' },
  { id: 'n7', group: 'Esta semana', kind: 'sub_requested', actor: 'sistema', verb: 'detectou conflito em', context: 'Culto de jovens · sex', preview: 'Pedro Rocha · escala sem cobertura há 4 dias.', time: 'seg', unread: false, action: 'view' },
];

const NOTIF_KIND = {
  mention:            { icon: 'message',  color: 'var(--brand-primary)' },
  schedule_confirmed: { icon: 'check',    color: 'var(--brand-mint-hover)' },
  reaction:           { icon: 'smile',    color: 'var(--brand-warm-hover)' },
  reply:              { icon: 'message',  color: 'var(--brand-primary)' },
  announce:           { icon: 'bell',     color: 'var(--brand-warm-hover)' },
  dm:                 { icon: 'mail',     color: 'var(--brand-primary)' },
  sub_requested:      { icon: 'warning',  color: 'var(--danger)' },
};

Object.assign(window, {
  PEOPLE_C, CHANNELS, POSTS_GERAL, POSTS_LOUVOR, DM_LIST, DM_THREAD, NOTIFS,
  OPS_KIND, NOTIF_KIND,
});
