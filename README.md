# CorreX

Sistema web para **correcao e revisao de redacoes de alunos com apoio de IA**.
Frontend desenvolvido em React como Fase 1 do projeto da disciplina.

## Link do repositorio

Adicione aqui o link do GitHub depois de publicar:

```text
https://github.com/thayslancosta/correx-frontend
```

## Integrantes

- Walter Luan Lima da Silva
- Pedro Henrique Rodrigues
- Ramon Trindade Camelo
- Thayslan da Costa
- Joao Vitor Vicente de Queiroz

## Descricao da ideia

O CorreX tem como objetivo auxiliar professores no acompanhamento e na correcao de redacoes.
O sistema permite visualizar estatisticas gerais, listar alunos e turmas, cadastrar novos
registros, configurar criterios de avaliacao, enviar redacoes e simular uma correcao com
nota, comentarios, erros encontrados e feedback final para o aluno.

Nesta fase, a aplicacao implementa a base visual do sistema e simula o funcionamento com
dados mockados, sem integracao com backend.

## Tecnologias

- React com Vite
- React Router DOM
- Componentes funcionais e Hooks (`useState`, `useEffect`, `useContext`)
- Context API para tema claro/escuro
- CSS3 puro com variaveis CSS, Flexbox, Grid e responsividade
- JavaScript
- ESLint
- Dados mockados com `localStorage`

## Telas

- **Login** (`/login`): tela de acesso mockado. Qualquer e-mail e senha entram no modo demonstracao.
- **Dashboard** (`/dashboard`): tela inicial com indicadores, total de correcoes, alunos ativos, media geral, pendencias e correcoes recentes.
- **Nova correcao** (`/upload`): formulario para escolher turma, idioma, aluno e enviar uma redacao por texto ou arquivo.
- **Correcao** (`/correcao`): visualizacao da redacao, nota, criterios avaliativos, erros encontrados e comentario geral.
- **Revisao** (`/revisao`): tela para revisar o texto, ajustar nota e finalizar o feedback ao aluno.
- **Turmas** (`/turmas`): listagem de turmas e cadastro de nova turma.
- **Alunos** (`/alunos`): listagem de alunos com busca, filtro por turma e cadastro de novo aluno.
- **Redacoes do aluno** (`/redacoes-aluno`): historico de redacoes de um aluno selecionado.
- **Criterios** (`/criterios`): cadastro, edicao de peso, ativacao e remocao de criterios de avaliacao.

## Organizacao das pastas

```text
src/
├── assets/       # Imagens e icones
├── components/   # Componentes reutilizaveis, como Sidebar, Toast e Skeleton
├── context/      # Contextos globais da aplicacao
├── pages/        # Telas do sistema
├── services/     # Servicos com dados mockados
├── App.jsx       # Definicao das rotas
├── main.jsx      # Entrada da aplicacao React
├── index.css     # Estilos globais
└── mobile-first.css # Ajustes responsivos
```

## Como rodar

```bash
git clone https://github.com/thayslancosta/correx-frontend.git
cd correx-frontend
npm install
npm run dev
```

A aplicacao abre no endereco exibido pelo Vite, normalmente:

```text
http://127.0.0.1:5173/
```

## Desenvolvimento rapido

- Rodar em modo desenvolvimento:

```bash
npm install
npm run dev
```

- Gerar build de producao:

```bash
npm run build
```

- Visualizar o build localmente:

```bash
npm run preview
```

## Dados mockados

Esta versao nao depende de backend. Os dados ficam salvos no `localStorage` do navegador,
permitindo simular cadastros e alteracoes durante a demonstracao.

Para resetar os dados da demonstracao, limpe os dados do site no navegador ou execute no
console:

```js
localStorage.removeItem('correx-demo-data')
localStorage.removeItem('token')
localStorage.removeItem('user')
```

## Evolucoes futuras

- Integracao com API REST.
- Autenticacao real com backend.
- Persistencia definitiva de alunos, turmas, criterios e redacoes.
- Exportacao de relatorios de desempenho.
- Edicao e exclusao completas para todas as entidades.
