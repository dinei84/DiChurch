/* global window */
// =============================================================================
// DiChurch · Escalas · Sample data
// =============================================================================

const PEOPLE = {
  lucas:   { id: 'lucas',   name: 'Lucas Almeida',  initials: 'LA', color: '#7C3AED', role: 'Vocal · Louvor' },
  felipe:  { id: 'felipe',  name: 'Felipe Souza',   initials: 'FS', color: '#0891B2', role: 'Tecladista · Louvor' },
  carla:   { id: 'carla',   name: 'Carla Mendes',   initials: 'CM', color: '#D97706', role: 'Backing vocal · Louvor' },
  andre:   { id: 'andre',   name: 'André Oliveira', initials: 'AO', color: '#10B981', role: 'Líder · Louvor' },
  mariana: { id: 'mariana', name: 'Mariana Costa',  initials: 'MC', color: '#DB2777', role: 'Recepção' },
  thiago:  { id: 'thiago',  name: 'Thiago Barros',  initials: 'TB', color: '#6366F1', role: 'Mídia · Câmera' },
  pedro:   { id: 'pedro',   name: 'Pedro Rocha',    initials: 'PR', color: '#4F46E5', role: 'Baterista · Louvor' },
  renata:  { id: 'renata',  name: 'Renata Ferreira',initials: 'RF', color: '#4F46E5', role: 'Pastora · Admin' },
  julia:   { id: 'julia',   name: 'Júlia Santos',   initials: 'JS', color: '#7C3AED', role: 'Vocal · Louvor' },
};

const SCHEDULES = [
  {
    id: 'sch-1',
    title: 'Culto da família',
    date: 'dom · 17 mai',
    fullDate: 'Domingo, 17 de maio',
    time: '19:00 – 21:00',
    callTime: '18:30',
    location: 'Salão principal',
    ministry: 'louvor',
    role: 'Vocal principal',
    assignedTo: 'lucas',
    leadBy: 'andre',
    status: 'pending',
    team: [
      { person: 'andre',  role: 'Líder de equipe' },
      { person: 'lucas',  role: 'Vocal principal', status: 'pending' },
      { person: 'carla',  role: 'Backing vocal',   status: 'confirmed' },
      { person: 'felipe', role: 'Tecladista',      status: 'confirmed' },
      { person: 'pedro',  role: 'Baterista',       status: 'pending'   },
      { person: 'thiago', role: 'Câmera principal',status: 'confirmed' },
    ],
    repertoire: [
      { song: 'Grande és Tu',    key: 'G',  duration: '5:20' },
      { song: 'Lugar Secreto',   key: 'D',  duration: '6:45' },
      { song: 'Sou Teu Filho',   key: 'C',  duration: '4:30' },
      { song: 'Tudo Pertence a Ti', key: 'A', duration: '5:10' },
    ],
    notes: 'Chegar 30min antes para passagem de som. Tema do culto: "Família forte". Pastor Mateus prega.',
  },
  {
    id: 'sch-2',
    title: 'Reunião de oração',
    date: 'qua · 13 mai',
    fullDate: 'Quarta, 13 de maio',
    time: '19:30 – 20:30',
    callTime: '19:15',
    location: 'Sala 2',
    ministry: 'louvor',
    role: 'Vocal',
    assignedTo: 'lucas',
    leadBy: 'andre',
    status: 'confirmed',
    team: [
      { person: 'lucas', role: 'Vocal',     status: 'confirmed' },
      { person: 'andre', role: 'Acústico',  status: 'confirmed' },
    ],
    repertoire: [],
    notes: '',
  },
  {
    id: 'sch-3',
    title: 'Culto de jovens',
    date: 'sex · 22 mai',
    fullDate: 'Sexta, 22 de maio',
    time: '20:00 – 22:00',
    callTime: '19:30',
    location: 'Salão principal',
    ministry: 'jovens',
    role: 'Backing vocal',
    assignedTo: 'lucas',
    leadBy: 'andre',
    status: 'pending',
    team: [
      { person: 'andre',  role: 'Líder',           status: 'confirmed' },
      { person: 'julia',  role: 'Vocal principal', status: 'confirmed' },
      { person: 'lucas',  role: 'Backing vocal',   status: 'pending'   },
      { person: 'pedro',  role: 'Baterista',       status: 'declined'  },
    ],
    repertoire: [],
    notes: 'Pedro recusou — precisa de substituto urgente.',
  },
];

// Substitution suggestions for Lucas → Culto da família · Vocal principal
const SUB_SUGGESTIONS = [
  {
    person: 'julia',
    fit: 'Encaixa bem',
    fitColor: 'mint',
    score: 95,
    reasons: [
      { icon: 'check', text: 'Já fez Vocal principal · 12 vezes' },
      { icon: 'check', text: 'Disponível neste horário' },
      { icon: 'check', text: 'Mesmo ministério (Louvor)' },
    ],
  },
  {
    person: 'carla',
    fit: 'Pode encaixar',
    fitColor: 'warm',
    score: 72,
    reasons: [
      { icon: 'check', text: 'Mesmo ministério (Louvor)' },
      { icon: 'check', text: 'Disponível neste horário' },
      { icon: 'warning', text: 'Acumularia 3 escalas na semana' },
    ],
  },
  {
    person: 'felipe',
    fit: 'Substituto cruzado',
    fitColor: 'neutral',
    score: 55,
    reasons: [
      { icon: 'check', text: 'Disponível neste horário' },
      { icon: 'warning', text: 'Função diferente (tecladista)' },
      { icon: 'warning', text: 'Última vez como vocal · há 8 meses' },
    ],
  },
];

const CONFLICTS = [
  {
    id: 'conflict-1',
    severity: 'danger',
    title: 'Pedro Rocha · escala sem cobertura',
    desc: 'Pedro recusou o Culto de jovens (sex · 22 mai · Baterista). Sem substituto há 4 dias.',
    suggestion: 'Sugerimos Thiago Barros (baterista, disponível).',
    action: 'Atribuir Thiago',
  },
  {
    id: 'conflict-2',
    severity: 'warning',
    title: 'Carla Mendes · 3 escalas na mesma semana',
    desc: 'Carla está em Culto da família (dom), Reunião de oração (qua) e Culto de jovens (sex). Risco de sobrecarga.',
    suggestion: 'Considere redistribuir uma escala para outro vocal.',
    action: 'Ver disponíveis',
  },
  {
    id: 'conflict-3',
    severity: 'warning',
    title: 'Função "Câmera secundária" sem cobertura',
    desc: 'Culto da família (dom · 17 mai) tem apenas 1 câmera escalada. Padrão são 2.',
    suggestion: 'Thiago Barros indicou que pode chamar Bruno (visitante regular).',
    action: 'Convidar Bruno',
  },
  {
    id: 'conflict-4',
    severity: 'info',
    title: 'Lucas Almeida · ainda não confirmou',
    desc: 'Lucas ainda não confirmou presença no Culto da família (dom · 17 mai). Lembrete automático será enviado em 24h.',
    suggestion: null,
    action: 'Enviar lembrete agora',
  },
];

Object.assign(window, { PEOPLE, SCHEDULES, SUB_SUGGESTIONS, CONFLICTS });
