/* global React */
// Shared mock data for the DiChurch UI kit
// Realistic Brazilian names + ministries + events

const MEMBERS = [
  { id: 'm1',  name: 'Lucas Almeida',       role: 'Líder de Louvor',  ministry: 'Louvor',   phone: '(11) 98765-4321', email: 'lucas.almeida@email.com',    status: 'active',   birthday: '14 de mai.', joined: '2022-03-15', color: '#7C3AED' },
  { id: 'm2',  name: 'Mariana Silveira',    role: 'Professora kids',  ministry: 'Kids',     phone: '(11) 99234-5612', email: 'mari.silveira@email.com',    status: 'active',   birthday: '03 de jun.', joined: '2021-08-22', color: '#DB2777' },
  { id: 'm3',  name: 'Pedro Rocha',         role: 'Recepcionista',    ministry: 'Recepção', phone: '(11) 97812-3344', email: 'pedro.rocha@email.com',      status: 'active',   birthday: '21 de mai.', joined: '2023-01-10', color: '#D97706' },
  { id: 'm4',  name: 'Juliana Mendes',      role: 'Diaconisa',        ministry: 'Recepção', phone: '(11) 99876-5432', email: 'juliana.m@email.com',        status: 'active',   birthday: '08 de set.', joined: '2019-11-03', color: '#16A364' },
  { id: 'm5',  name: 'Rafael Ferreira',     role: 'Tecladista',       ministry: 'Louvor',   phone: '(11) 98123-6677', email: 'rafa.ferreira@email.com',    status: 'pending',  birthday: '12 de mai.', joined: '2024-02-14', color: '#4F46E5' },
  { id: 'm6',  name: 'Camila Nogueira',     role: 'Editora de vídeo', ministry: 'Mídia',    phone: '(11) 96655-7788', email: 'camila.n@email.com',         status: 'active',   birthday: '30 de jul.', joined: '2022-06-30', color: '#4F46E5' },
  { id: 'm7',  name: 'Thiago Barros',       role: 'Sonoplasta',       ministry: 'Mídia',    phone: '(11) 95544-8899', email: 'thiago.b@email.com',         status: 'active',   birthday: '17 de mai.', joined: '2020-04-18', color: '#0891B2' },
  { id: 'm8',  name: 'Beatriz Carvalho',    role: 'Professora kids',  ministry: 'Kids',     phone: '(11) 94433-9900', email: 'bia.carvalho@email.com',     status: 'active',   birthday: '05 de out.', joined: '2023-09-01', color: '#DB2777' },
  { id: 'm9',  name: 'André Oliveira',      role: 'Pastor auxiliar',  ministry: 'Ensino',   phone: '(11) 93322-1100', email: 'pr.andre@email.com',         status: 'active',   birthday: '28 de fev.', joined: '2018-02-28', color: '#0891B2' },
  { id: 'm10', name: 'Patrícia Lima',       role: 'Vocalista',        ministry: 'Louvor',   phone: '(11) 92211-2200', email: 'patricia.l@email.com',       status: 'inactive', birthday: '11 de dez.', joined: '2021-12-11', color: '#7C3AED' },
  { id: 'm11', name: 'Felipe Souza',        role: 'Operador de mesa', ministry: 'Mídia',    phone: '(11) 91100-3311', email: 'felipe.souza@email.com',     status: 'active',   birthday: '22 de mai.', joined: '2024-05-22', color: '#4F46E5' },
  { id: 'm12', name: 'Larissa Castro',      role: 'Líder de jovens',  ministry: 'Jovens',   phone: '(11) 90099-4422', email: 'lari.castro@email.com',      status: 'active',   birthday: '09 de ago.', joined: '2020-08-09', color: '#16A364' },
];

const EVENTS = [
  { id: 'e1', title: 'Culto da família',     date: '2026-05-17', time: '19:00 – 21:00', location: 'Salão principal',  ministry: 'Geral',   responsible: 'm9',  attendees: 142, status: 'confirmed' },
  { id: 'e2', title: 'Encontro de jovens',   date: '2026-05-15', time: '20:00 – 22:30', location: 'Anexo',            ministry: 'Jovens',  responsible: 'm12', attendees: 38,  status: 'confirmed' },
  { id: 'e3', title: 'Ensaio do louvor',     date: '2026-05-14', time: '19:30 – 21:30', location: 'Sala de música',   ministry: 'Louvor',  responsible: 'm1',  attendees: 12,  status: 'confirmed' },
  { id: 'e4', title: 'Reunião de líderes',   date: '2026-05-16', time: '09:00 – 11:00', location: 'Sala 2',           ministry: 'Ensino',  responsible: 'm9',  attendees: 18,  status: 'pending'   },
  { id: 'e5', title: 'Culto kids',           date: '2026-05-17', time: '10:00 – 11:30', location: 'Espaço kids',      ministry: 'Kids',    responsible: 'm2',  attendees: 24,  status: 'confirmed' },
  { id: 'e6', title: 'Curso para batismo',   date: '2026-05-21', time: '20:00 – 21:30', location: 'Sala 1',           ministry: 'Ensino',  responsible: 'm9',  attendees: 8,   status: 'confirmed' },
];

const SCHEDULES = [
  { id: 's1',  date: '2026-05-17', event: 'Culto da família',   ministry: 'Louvor',   role: 'Vocal principal',  memberId: 'm1',  status: 'confirmed' },
  { id: 's2',  date: '2026-05-17', event: 'Culto da família',   ministry: 'Louvor',   role: 'Teclado',          memberId: 'm5',  status: 'pending'   },
  { id: 's3',  date: '2026-05-17', event: 'Culto da família',   ministry: 'Louvor',   role: 'Backing vocal',    memberId: 'm10', status: 'declined'  },
  { id: 's4',  date: '2026-05-17', event: 'Culto da família',   ministry: 'Mídia',    role: 'Sonoplastia',      memberId: 'm7',  status: 'confirmed' },
  { id: 's5',  date: '2026-05-17', event: 'Culto da família',   ministry: 'Mídia',    role: 'Câmera',           memberId: 'm6',  status: 'confirmed' },
  { id: 's6',  date: '2026-05-17', event: 'Culto da família',   ministry: 'Recepção', role: 'Recepção 1',       memberId: 'm3',  status: 'confirmed' },
  { id: 's7',  date: '2026-05-17', event: 'Culto da família',   ministry: 'Recepção', role: 'Recepção 2',       memberId: 'm4',  status: 'confirmed' },
  { id: 's8',  date: '2026-05-17', event: 'Culto kids',         ministry: 'Kids',     role: 'Professora',       memberId: 'm2',  status: 'confirmed' },
  { id: 's9',  date: '2026-05-17', event: 'Culto kids',         ministry: 'Kids',     role: 'Auxiliar',         memberId: 'm8',  status: 'pending'   },
  { id: 's10', date: '2026-05-14', event: 'Ensaio do louvor',   ministry: 'Louvor',   role: 'Todos',            memberId: 'm1',  status: 'confirmed' },
];

const ANNOUNCEMENTS = [
  { id: 'a1', author: 'm9',  title: 'Mudança no horário do ensaio', body: 'O ensaio de quarta passa a começar às 19:30. Cheguem com 10 minutos de antecedência.', date: '2026-05-12 09:30', read: 18, total: 24, pinned: true },
  { id: 'a2', author: 'm1',  title: 'Repertório de domingo', body: 'Subi o repertório no drive. Quem ainda não confirmou, por favor faça até quinta.', date: '2026-05-12 14:12', read: 12, total: 18, pinned: false },
  { id: 'a3', author: 'm12', title: 'Encontro de jovens nesta sexta', body: 'Tema: amizade. Tragam um amigo! Lanche por conta da igreja.', date: '2026-05-13 08:00', read: 31, total: 42, pinned: false },
];

const TRANSACTIONS = [
  { id: 't1', date: '2026-05-12', label: 'Oferta dominical',      category: 'Ofertas',   amount:  4280.00, type: 'in'  },
  { id: 't2', date: '2026-05-11', label: 'Dízimos (online)',      category: 'Dízimos',   amount:  6120.00, type: 'in'  },
  { id: 't3', date: '2026-05-10', label: 'Conta de luz',          category: 'Utilidades',amount:  -742.18, type: 'out' },
  { id: 't4', date: '2026-05-09', label: 'Manutenção do som',     category: 'Manutenção',amount:  -380.00, type: 'out' },
  { id: 't5', date: '2026-05-08', label: 'Doação especial',       category: 'Ofertas',   amount:  2000.00, type: 'in'  },
  { id: 't6', date: '2026-05-07', label: 'Material kids',         category: 'Ministérios',amount: -215.90, type: 'out' },
  { id: 't7', date: '2026-05-05', label: 'Dízimos (presencial)',  category: 'Dízimos',   amount:  3540.00, type: 'in'  },
  { id: 't8', date: '2026-05-03', label: 'Aluguel sala extra',    category: 'Aluguel',   amount: -1200.00, type: 'out' },
];

const NOTIFICATIONS = [
  { id: 'n1', kind: 'schedule',  who: 'm1',  text: 'Lucas confirmou presença na escala de domingo.', time: 'há 5 min',  read: false },
  { id: 'n2', kind: 'conflict',  who: 'm5',  text: 'Conflito de agenda — Rafael tem outra escala às 19h.', time: 'há 22 min', read: false },
  { id: 'n3', kind: 'message',   who: 'm12', text: 'Larissa publicou no mural: "Encontro de jovens..."',    time: 'há 1 h',    read: false },
  { id: 'n4', kind: 'birthday',  who: 'm11', text: 'Felipe Souza faz aniversário hoje. Envie uma mensagem.', time: 'há 3 h',    read: true  },
  { id: 'n5', kind: 'payment',   who: null,  text: 'Mensalidade do plano paga — próxima cobrança em 12 de jun.', time: 'ontem', read: true  },
];

// Lucide-style inline SVG icon. 1.5 px stroke, 24×24, currentColor.
const ICONS = {
  dashboard: 'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z',
  users:     'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
  user:      'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2',
  calendar:  'M3 4h18v18H3zM16 2v4M8 2v4M3 10h18',
  bell:      'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9 M13.7 21a2 2 0 0 1-3.4 0',
  search:    'M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM20 20l-3.5-3.5',
  settings:  'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  message:   'M21 11.5a8.4 8.4 0 0 1-9 8.5 8.4 8.4 0 0 1-7.8-5L3 21l6-1.2a8.4 8.4 0 0 0 12-8.3z',
  money:     'M12 1v22 M17 5H9.5a3.5 3.5 0 1 0 0 7h5a3.5 3.5 0 1 1 0 7H6',
  chevronD:  'm6 9 6 6 6-6',
  chevronR:  'm9 18 6-6-6-6',
  chevronL:  'm15 18-6-6 6-6',
  plus:      'M12 5v14M5 12h14',
  check:     'M20 6 9 17l-5-5',
  x:         'M18 6 6 18M6 6l12 12',
  more:      'M5 12h.01M12 12h.01M19 12h.01',
  filter:    'M22 3H2l8 9.5V19l4 2v-8.5L22 3z',
  alert:     'M10.3 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z M12 9v4 M12 17h.01',
  info:      'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 8v4 M12 16h.01',
  pin:       'M12 17v5M9 8a3 3 0 0 1 6 0v6H9zM5 14h14',
  music:     'M9 18V5l12-2v13 M9 18a3 3 0 1 1-3-3M21 16a3 3 0 1 1-3-3',
  book:      'M4 19.5A2.5 2.5 0 0 1 6.5 17H20 M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z',
  gift:      'M20 12v10H4V12M2 7h20v5H2zM12 22V7 M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7z M12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z',
  cake:      'M20 21V8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v13 M2 21h20 M7 8V5a1 1 0 0 1 2 0v3 M11 8V5a1 1 0 0 1 2 0v3 M15 8V5a1 1 0 0 1 2 0v3',
  pie:       'M21 15.5A9 9 0 1 1 8.5 3v9.5H18a9 9 0 0 1 3 3z',
  trending:  'm22 7-9 9-4-4-7 7M16 7h6v6',
  clock:     'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v5l3 2',
  pin2:      'M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  trash:     'M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6',
  edit:      'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 m-2-9 3 3L12 15l-4 1 1-4 9.5-9.5z',
  upload:    'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M17 8l-5-5-5 5 M12 3v12',
  download:  'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M7 10l5 5 5-5 M12 15V3',
  logout:    'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9',
  sun:       'M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  moon:      'M21 12.79A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.79z',
  drag:      'M9 5h.01M9 12h.01M9 19h.01M15 5h.01M15 12h.01M15 19h.01',
  send:      'm22 2-7 20-4-9-9-4 20-7z',
  paperclip: 'm21.4 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48',
  shield:    'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  globe:     'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M3 12h18 M12 3a13 13 0 0 1 0 18 M12 3a13 13 0 0 0 0 18',
  home:      'm3 12 9-9 9 9M5 10v10h14V10',
  doc:       'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6',
};

function Icon({ name, size = 18, stroke = 1.6, style, className }) {
  const d = ICONS[name] || '';
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={stroke}
      strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0, ...style }}
      className={className}
    >
      {d.split(' M').map((p, i) => (
        <path key={i} d={(i === 0 ? '' : 'M') + p} />
      ))}
    </svg>
  );
}

// Ministry → tone mapping (shared across kits)
const MINISTRY_TONE = {
  'Louvor': 'louvor', 'Ensino': 'ensino', 'Kids': 'kids',
  'Jovens': 'jovens', 'Recepção': 'recepcao', 'Mídia': 'midia', 'Geral': 'info',
};

Object.assign(window, { MEMBERS, EVENTS, SCHEDULES, ANNOUNCEMENTS, TRANSACTIONS, NOTIFICATIONS, ICONS, Icon, MINISTRY_TONE });
