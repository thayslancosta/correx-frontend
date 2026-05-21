const STORAGE_KEY = 'correx-demo-data';

const initialData = {
  turmas: [
    { id: 1, nome: 'Ingles B1', ativa: true, totalAlunos: 12, mediaGeral: 82.4 },
    { id: 2, nome: 'Espanhol A2', ativa: true, totalAlunos: 9, mediaGeral: 78.1 },
    { id: 3, nome: 'Frances Conversacao', ativa: false, totalAlunos: 6, mediaGeral: 74.8 },
  ],
  alunos: [
    { id: 1, nome: 'Maria Silva', email: 'maria@escola.com', turma: 'Ingles B1', nomeTurma: 'Ingles B1', mediaGeral: 88.5, totalRedacoes: 4, ultimaAtividade: '2026-05-18' },
    { id: 2, nome: 'Joao Pereira', email: 'joao@escola.com', turma: 'Ingles B1', nomeTurma: 'Ingles B1', mediaGeral: 76.0, totalRedacoes: 3, ultimaAtividade: '2026-05-17' },
    { id: 3, nome: 'Ana Costa', email: 'ana@escola.com', turma: 'Espanhol A2', nomeTurma: 'Espanhol A2', mediaGeral: 91.2, totalRedacoes: 5, ultimaAtividade: '2026-05-19' },
    { id: 4, nome: 'Lucas Martins', email: 'lucas@escola.com', turma: 'Frances Conversacao', nomeTurma: 'Frances Conversacao', mediaGeral: 72.7, totalRedacoes: 2, ultimaAtividade: '2026-05-15' },
  ],
  criterios: [
    { id: 1, nome: 'Gramatica', descricao: 'Uso correto de tempos verbais e estrutura das frases', peso: 25, ativo: true },
    { id: 2, nome: 'Vocabulario', descricao: 'Variedade e adequacao lexical ao tema proposto', peso: 25, ativo: true },
    { id: 3, nome: 'Coesao', descricao: 'Ligacao entre ideias e organizacao dos paragrafos', peso: 25, ativo: true },
    { id: 4, nome: 'Argumentacao', descricao: 'Clareza, profundidade e consistencia dos argumentos', peso: 25, ativo: true },
  ],
  redacoes: [
    {
      id: 101,
      alunoId: 1,
      nomeAluno: 'Maria Silva',
      turma: 'Ingles B1',
      idioma: 'en',
      status: 'CORRIGIDA',
      nota: 88.5,
      createdAt: '2026-05-18T10:20:00',
      textoOriginal: 'Technology has changed the way students learn. Online platforms can help people practice languages, receive feedback and organize their studies. However, students still need discipline and guidance from teachers.',
      textoEditado: '',
      correcao: {
        notaFinal: 88.5,
        notaFinalManual: 88.5,
        feedbackExtra: 'Bom desenvolvimento. Reforce conectivos entre os argumentos.',
        comentarioGeral: 'A redação apresenta ideia central clara, boa progressão e vocabulário adequado. Há pequenos ajustes de estilo e fluidez.',
        notas: [
          { nomeCriterio: 'Gramatica', peso: 25, nota: 22 },
          { nomeCriterio: 'Vocabulario', peso: 25, nota: 23 },
          { nomeCriterio: 'Coesao', peso: 25, nota: 21.5 },
          { nomeCriterio: 'Argumentacao', peso: 25, nota: 22 },
        ],
        erros: [
          { categoria: 'Style', textoOriginal: 'students still need discipline', textoCorrigido: 'students still need self-discipline' },
          { categoria: 'Vocabulary', textoOriginal: 'help people practice', textoCorrigido: 'help learners practice' },
        ],
      },
    },
    {
      id: 102,
      alunoId: 2,
      nomeAluno: 'Joao Pereira',
      turma: 'Ingles B1',
      idioma: 'en',
      status: 'REVISADA',
      nota: 76,
      createdAt: '2026-05-17T14:10:00',
      textoOriginal: 'Learning a language is important because people can travel and work in another countries. I think schools should give more conversation classes.',
      textoEditado: '',
      correcao: {
        notaFinal: 76,
        notaFinalManual: 76,
        feedbackExtra: 'Boa ideia principal. Trabalhe concordancia e exemplos mais concretos.',
        comentarioGeral: 'O texto responde ao tema, mas precisa de maior desenvolvimento e revisao gramatical.',
        notas: [
          { nomeCriterio: 'Gramatica', peso: 25, nota: 17 },
          { nomeCriterio: 'Vocabulario', peso: 25, nota: 19 },
          { nomeCriterio: 'Coesao', peso: 25, nota: 20 },
          { nomeCriterio: 'Argumentacao', peso: 25, nota: 20 },
        ],
        erros: [
          { categoria: 'Grammar', textoOriginal: 'in another countries', textoCorrigido: 'in other countries' },
          { categoria: 'Spelling', textoOriginal: 'conversation classes', textoCorrigido: 'conversation lessons' },
        ],
      },
    },
    {
      id: 103,
      alunoId: 3,
      nomeAluno: 'Ana Costa',
      turma: 'Espanhol A2',
      idioma: 'es',
      status: 'PENDENTE',
      nota: null,
      createdAt: '2026-05-19T08:45:00',
      textoOriginal: 'La lectura ayuda a los estudiantes a aprender nuevas palabras y entender otras culturas.',
      textoEditado: '',
      correcao: null,
    },
  ],
};

const wait = () => new Promise((resolve) => setTimeout(resolve, 250));
const clone = (value) => JSON.parse(JSON.stringify(value));

function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : clone(initialData);
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function nextId(items) {
  return Math.max(0, ...items.map((item) => Number(item.id) || 0)) + 1;
}

function buildCorrection(texto = '') {
  const words = texto.trim().split(/\s+/).filter(Boolean).length;
  const base = Math.min(94, Math.max(72, 78 + Math.floor(words / 12)));

  return {
    notaFinal: base,
    notaFinalManual: base,
    feedbackExtra: 'Sugestao de revisao gerada para demonstracao. Ajuste o feedback antes de finalizar.',
    comentarioGeral: 'O texto apresenta boa estrutura geral. Para melhorar, acrescente exemplos especificos, varie conectivos e revise trechos que podem ganhar mais precisao.',
    notas: [
      { nomeCriterio: 'Gramatica', peso: 25, nota: Math.min(25, base * 0.24) },
      { nomeCriterio: 'Vocabulario', peso: 25, nota: Math.min(25, base * 0.25) },
      { nomeCriterio: 'Coesao', peso: 25, nota: Math.min(25, base * 0.25) },
      { nomeCriterio: 'Argumentacao', peso: 25, nota: Math.min(25, base * 0.26) },
    ].map((item) => ({ ...item, nota: Number(item.nota.toFixed(1)) })),
    erros: [
      { categoria: 'Grammar', textoOriginal: 'trecho com ajuste gramatical', textoCorrigido: 'trecho revisado' },
      { categoria: 'Style', textoOriginal: 'frase pouco natural', textoCorrigido: 'frase mais natural' },
    ],
  };
}

function resolveAluno(data, alunoId) {
  return data.alunos.find((aluno) => aluno.id === Number(alunoId));
}

function resolveTurma(data, turmaId) {
  return data.turmas.find((turma) => turma.id === Number(turmaId));
}

function createRedacao(data, payload) {
  const aluno = resolveAluno(data, payload.alunoId);
  const turma = resolveTurma(data, payload.turmaId);
  const textoOriginal = payload.texto || 'Arquivo enviado para demonstracao. O conteudo foi simulado para apresentar a tela de correcao.';
  const correcao = buildCorrection(textoOriginal);
  const nota = correcao.notas.reduce((total, item) => total + item.nota, 0);
  const redacao = {
    id: nextId(data.redacoes),
    alunoId: Number(payload.alunoId),
    nomeAluno: aluno?.nome || 'Aluno demo',
    turma: turma?.nome || aluno?.nomeTurma || 'Turma demo',
    idioma: payload.idioma || 'en',
    status: 'CORRIGIDA',
    nota,
    createdAt: new Date().toISOString(),
    textoOriginal,
    textoEditado: '',
    correcao: { ...correcao, notaFinal: nota, notaFinalManual: nota },
  };
  data.redacoes.unshift(redacao);
  return redacao;
}

async function get(url) {
  await wait();
  const data = loadData();

  if (url === '/dashboard') {
    const corrigidas = data.redacoes.filter((r) => r.status !== 'PENDENTE');
    const media = corrigidas.reduce((sum, r) => sum + (Number(r.nota) || 0), 0) / (corrigidas.length || 1);
    return {
      data: {
        totalCorrecoes: data.redacoes.length,
        alunosAtivos: data.alunos.length,
        mediaGeral: media,
        pendentes: data.redacoes.filter((r) => r.status === 'PENDENTE').length,
        correcoesRecentes: data.redacoes.slice(0, 5).map((r) => ({
          id: r.id,
          aluno: r.nomeAluno,
          turma: r.turma,
          nota: r.nota,
          data: r.createdAt,
          status: r.status,
        })),
      },
    };
  }

  if (url === '/turmas') return { data: clone(data.turmas) };
  if (url === '/alunos') return { data: clone(data.alunos) };
  if (url === '/criterios') return { data: clone(data.criterios) };
  if (url === '/redacoes') return { data: clone(data.redacoes) };

  const alunoRedacoes = url.match(/^\/redacoes\/aluno\/(\d+)$/);
  if (alunoRedacoes) {
    return { data: clone(data.redacoes.filter((r) => r.alunoId === Number(alunoRedacoes[1]))) };
  }

  const redacao = url.match(/^\/redacoes\/(\d+)$/);
  if (redacao) {
    const item = data.redacoes.find((r) => r.id === Number(redacao[1]));
    if (!item) throw new Error('Redacao nao encontrada');
    return { data: clone(item) };
  }

  throw new Error(`Rota demo nao encontrada: ${url}`);
}

async function post(url, payload) {
  await wait();
  const data = loadData();

  if (url === '/turmas') {
    const turma = { id: nextId(data.turmas), ativa: true, totalAlunos: 0, mediaGeral: null, ...payload };
    data.turmas.push(turma);
    saveData(data);
    return { data: clone(turma) };
  }

  if (url === '/alunos') {
    const turma = resolveTurma(data, payload.turmaId);
    const aluno = {
      id: nextId(data.alunos),
      nome: payload.nome,
      email: payload.email || '',
      turma: turma?.nome || 'Turma demo',
      nomeTurma: turma?.nome || 'Turma demo',
      mediaGeral: null,
      totalRedacoes: 0,
      ultimaAtividade: null,
    };
    data.alunos.push(aluno);
    if (turma) turma.totalAlunos = (turma.totalAlunos || 0) + 1;
    saveData(data);
    return { data: clone(aluno) };
  }

  if (url === '/criterios') {
    const criterio = { id: nextId(data.criterios), ativo: true, ...payload };
    data.criterios.push(criterio);
    saveData(data);
    return { data: clone(criterio) };
  }

  if (url === '/redacoes/texto') {
    const redacao = createRedacao(data, payload);
    saveData(data);
    return { data: clone(redacao) };
  }

  if (url === '/redacoes/upload') {
    const redacao = createRedacao(data, {
      alunoId: payload.get('alunoId'),
      turmaId: payload.get('turmaId'),
      idioma: payload.get('idioma'),
    });
    saveData(data);
    return { data: clone(redacao) };
  }

  throw new Error(`Rota demo nao encontrada: ${url}`);
}

async function put(url, payload) {
  await wait();
  const data = loadData();

  const criterio = url.match(/^\/criterios\/(\d+)$/);
  if (criterio) {
    const index = data.criterios.findIndex((item) => item.id === Number(criterio[1]));
    if (index < 0) throw new Error('Criterio nao encontrado');
    data.criterios[index] = { ...data.criterios[index], ...payload };
    saveData(data);
    return { data: clone(data.criterios[index]) };
  }

  const revisao = url.match(/^\/redacoes\/(\d+)\/revisao$/);
  if (revisao) {
    const item = data.redacoes.find((r) => r.id === Number(revisao[1]));
    if (!item) throw new Error('Redacao nao encontrada');
    item.status = 'REVISADA';
    item.textoEditado = payload.textoEditado || item.textoEditado;
    item.nota = payload.notaFinalManual;
    item.correcao = {
      ...(item.correcao || buildCorrection(item.textoOriginal)),
      notaFinalManual: payload.notaFinalManual,
      feedbackExtra: payload.feedbackExtra,
    };
    saveData(data);
    return { data: clone(item) };
  }

  const recorrigir = url.match(/^\/redacoes\/(\d+)\/recorrigir$/);
  if (recorrigir) {
    const item = data.redacoes.find((r) => r.id === Number(recorrigir[1]));
    if (!item) throw new Error('Redacao nao encontrada');
    item.textoEditado = payload.textoEditado;
    item.correcao = buildCorrection(payload.textoEditado);
    item.nota = item.correcao.notas.reduce((total, criterio) => total + criterio.nota, 0);
    saveData(data);
    return { data: clone(item) };
  }

  throw new Error(`Rota demo nao encontrada: ${url}`);
}

async function remove(url) {
  await wait();
  const data = loadData();
  const criterio = url.match(/^\/criterios\/(\d+)$/);

  if (criterio) {
    data.criterios = data.criterios.filter((item) => item.id !== Number(criterio[1]));
    saveData(data);
    return { data: null };
  }

  throw new Error(`Rota demo nao encontrada: ${url}`);
}

export default { get, post, put, delete: remove };
