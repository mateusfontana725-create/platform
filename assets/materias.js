/*
 * Registro de matérias do Estudos Fontana.
 * Para adicionar uma matéria: inclua um item AO FINAL da lista (o início mostra as mais recentes primeiro). Os campos "resumo" e "quiz"
 * apontam para os arquivos; use null enquanto o conteúdo não existir.
 *   id        identificador (sem espaços, usado na URL: materia.html?m=id)
 *   nome      título exibido
 *   sigla     até 4 letras, usada no selo do cartão
 *   descricao resumo curto da matéria
 *   cor       cor de destaque da matéria (hexadecimal)
 *   resumo    caminho da página de resumo (ex.: "resumo/xyz.html") ou null
 *   resumoPdf caminho do PDF do resumo, oferecido para baixar (uso offline) ou null
 *   quiz      caminho do banco de questões (ex.: "data/xyz.js") ou null
 *   quizOffline  quiz da matéria em um único .html para baixar: "offline/<id>-quiz.html"
 *                (gerado por: node tools/gerar-offline.js) ou null
 */
window.MATERIAS = [
  {
    id: 'salvamento-veicular',
    nome: 'Salvamento Veicular',
    sigla: 'SV',
    descricao: 'POP-SAR-3201.1: resumo e quiz sobre fases do salvamento, guarnições, FEAs, planos e glossário.',
    cor: '#0a7d2c',
    resumo: 'resumo/salvamento-veicular.html',
    resumoPdf: 'resumo/salvamento-veicular.pdf',
    quiz: 'data/salvamento-veicular.js',
    quizOffline: 'offline/salvamento-veicular-quiz.html'
  },
  {
    id: 'epr',
    nome: 'Equipamento de Proteção Respiratória',
    sigla: 'EPR',
    descricao: 'Peças do conjunto autônomo, identificadas pela figura e pelo nome.',
    cor: '#1e3a8a',
    resumo: null,
    resumoPdf: null,
    quiz: 'data/epr.js',
    quizOffline: 'offline/epr-quiz.html'
  },
  {
    id: 'espaco-confinado-silos',
    nome: 'Espaço Confinado e Silos',
    sigla: 'EC',
    descricao: 'Resumo sobre espaço confinado e silos, em PDF.',
    cor: '#b45309',
    resumo: 'resumo/espaco-confinado-silos.html',
    resumoPdf: 'resumo/espaco-confinado-silos.pdf',
    quiz: null,
    quizOffline: null
  },
  {
    id: 'direito-penal',
    nome: 'Direito Penal e Penal Militar',
    sigla: 'DPM',
    descricao: 'Princípios, teoria do crime, CPM, deserção, IPM, legislação extravagante e NUSEG.',
    cor: '#7f1d1d',
    resumo: 'resumo/direito-penal.html',
    resumoPdf: 'resumo/direito-penal.pdf',
    quiz: 'data/direito-penal.js',
    quizOffline: 'offline/direito-penal-quiz.html'
  },
  {
    id: 'direito-disciplinar',
    nome: 'Direito Disciplinar',
    sigla: 'DD',
    descricao: 'Em breve: resumo e quiz ainda não disponíveis.',
    cor: '#0e7490',
    resumo: null,
    resumoPdf: null,
    quiz: null,
    quizOffline: null
  },
  {
    id: 'salvamento-aquatico',
    nome: 'Salvamento Aquático',
    sigla: 'SA',
    descricao: 'Afogamento, vigilância, marés, ondas, correntes, sinais e bandeiras e graus de afogamento.',
    cor: '#0369a1',
    resumo: 'resumo/salvamento-aquatico.html',
    resumoPdf: 'resumo/salvamento-aquatico.pdf',
    quiz: 'data/salvamento-aquatico.js',
    quizOffline: 'offline/salvamento-aquatico-quiz.html'
  },
  {
    id: 'scip',
    nome: 'Prevenção contra Incêndio (SCIP)',
    sigla: 'SCIP',
    descricao: 'CSCIP e NPTs 007 a 011: compartimentação, isolamento, TRRF, CMAR e saídas de emergência, com exercícios de tabela.',
    cor: '#c2410c',
    resumo: 'resumo/scip.html',
    resumoPdf: 'resumo/scip.pdf',
    quiz: 'data/scip.js',
    quizOffline: 'offline/scip-quiz.html'
  },
  {
    id: 'comunicacao-social',
    nome: 'Comunicação Social',
    sigla: 'CS',
    descricao: 'Processo de comunicação e ruídos, relações humanas, públicos, imagem e reputação, oratória e imprensa.',
    cor: '#6d28d9',
    resumo: 'resumo/comunicacao-social.html',
    resumoPdf: 'resumo/comunicacao-social.pdf',
    quiz: 'data/comunicacao-social.js',
    quizOffline: 'offline/comunicacao-social-quiz.html'
  },
  {
    id: 'pic',
    nome: 'Primeira Intervenção em Crises (PIC)',
    sigla: 'PIC',
    descricao: 'Crises com suicida desarmado: Diretriz 002/2024, POP da PIC, perímetros, comportamento suicida e técnicas de contato.',
    cor: '#be123c',
    resumo: 'resumo/pic.html',
    resumoPdf: 'resumo/pic.pdf',
    quiz: 'data/pic.js',
    quizOffline: 'offline/pic-quiz.html'
  },
  {
    id: 'provao-2022',
    nome: 'Provão 2022',
    sigla: 'P22',
    descricao: 'Prova de Nivelamento Final do CFP (exame intelectual), com as 50 questões na ordem original e gabarito.',
    cor: '#4338ca',
    resumo: null,
    resumoPdf: null,
    quiz: 'data/provao-2022.js',
    quizOffline: 'offline/provao-2022-quiz.html'
  },
  {
    id: 'provao-2026',
    nome: 'Provão 2026',
    sigla: 'P26',
    descricao: 'Prova geral das matérias operacionais: resumão, resumo de cada matéria e quiz à escolha.',
    cor: '#0f766e',
    resumo: 'resumo/provao-2026.html',
    resumoPdf: 'resumo/provao-2026.pdf',
    quiz: 'data/provao-2026.js',
    quizOffline: 'offline/provao-2026-quiz.html',
    partes: [
      { id: 'aph', nome: 'Atendimento Pré-Hospitalar', resumo: null, quiz: false },
      { id: 'brec', nome: 'BREC', resumo: 'resumo/brec.html', quiz: true },
      { id: 'salvamento-aquatico', nome: 'Salvamento Aquático', resumo: 'resumo/salvamento-aquatico.html', quiz: true },
      { id: 'busca-terrestre', nome: 'Busca Terrestre', resumo: 'resumo/busca-terrestre.html', quiz: true },
      { id: 'salvamento-veicular', nome: 'Salvamento Veicular', resumo: 'resumo/salvamento-veicular.html', quiz: true },
      { id: 'scip', nome: 'Segurança contra Incêndio e Pânico', resumo: 'resumo/scip.html', quiz: true },
      { id: 'pic', nome: 'Primeira Intervenção em Crises', resumo: 'resumo/pic.html', quiz: true },
      { id: 'espaco-confinado-silos', nome: 'Espaço Confinado e Silos', resumo: 'resumo/espaco-confinado-silos.html', quiz: false },
      { id: 'incendio-urbano', nome: 'Combate a Incêndio Urbano', resumo: null, quiz: false },
      { id: 'incendio-florestal', nome: 'Combate a Incêndio Florestal', resumo: null, quiz: false },
      { id: 'produtos-perigosos', nome: 'Produtos Perigosos', resumo: null, quiz: false },
      { id: 'salvamento-altura', nome: 'Salvamento em Altura', resumo: null, quiz: false },
      { id: 'salvamento-terrestre', nome: 'Salvamento Terrestre', resumo: null, quiz: false },
      { id: 'busca-aquatica', nome: 'Busca Aquática', resumo: null, quiz: false }
    ]
  },
  {
    id: 'brec',
    nome: 'Busca e Resgate em Estruturas Colapsadas (BREC)',
    sigla: 'BREC',
    descricao: 'SCO, segurança, danos e colapsos, triagem START, busca, remoção de cargas e escoramento.',
    cor: '#92400e',
    resumo: 'resumo/brec.html',
    resumoPdf: 'resumo/brec.pdf',
    quiz: 'data/brec.js',
    quizOffline: 'offline/brec-quiz.html'
  }
];

window.achaMateria = function (id) {
  return (window.MATERIAS || []).find(function (m) { return m.id === id; }) || null;
};
