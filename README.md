
# HubBCC

**Plataforma de apoio e desenvolvimento acadêmico** para o curso de Bacharelado em Ciência da Computação.

O HubBCC é uma aplicação web que reúne, em um único ambiente, oportunidades acadêmicas, apoio entre alunos por meio de monitorias e tutorias e o acompanhamento de atividades e horas complementares.

---

## Sumário

1. [O problema e a proposta](#1-o-problema-e-a-proposta)
2. [Tecnologias](#2-tecnologias)
3. [Requisitos da disciplina](#3-requisitos-da-disciplina)
4. [Como executar](#4-como-executar)
5. [Contas de teste](#5-contas-de-teste)
6. [Arquitetura](#6-arquitetura)
7. [Estrutura de pastas](#7-estrutura-de-pastas)
8. [Telas e rotas](#8-telas-e-rotas)
9. [Casos de uso e funcionalidades](#9-casos-de-uso-e-funcionalidades)
10. [Modelo de dados](#10-modelo-de-dados)
11. [Backend e API REST](#11-backend-e-api-rest)
12. [TanStack Query](#12-tanstack-query)
13. [Formulários e validação](#13-formulários-e-validação)
14. [Design e responsividade](#14-design-e-responsividade)
15. [Controle de acesso](#15-controle-de-acesso)
16. [Convenções de código](#16-convenções-de-código)
17. [Situação atual do projeto e testes](#17-situação-atual-do-projeto-e-testes)
18. [Documentação](#18-documentação)
19. [Equipe](#19-equipe)

---

## 1. O problema e a proposta

Durante a graduação, os alunos têm acesso a diferentes oportunidades acadêmicas, como iniciação científica, projetos de extensão, monitorias, eventos e grupos de pesquisa. Entretanto, essas informações costumam estar distribuídas entre diversos canais, como e-mails, grupos de mensagens, redes sociais e páginas de departamentos.

Além disso:

- nem todas as disciplinas possuem monitoria oficial;
- alunos podem precisar de apoio em horários diferentes dos oferecidos pela instituição;
- estudantes que já cursaram determinadas disciplinas podem oferecer auxílio a outros alunos;
- certificados e horas complementares normalmente precisam ser controlados separadamente.

O **HubBCC** busca centralizar esses recursos.

| Necessidade | Solução no HubBCC |
| --- | --- |
| Encontrar oportunidades acadêmicas | Catálogo com filtros e candidaturas |
| Acompanhar candidaturas | Consulta da situação e cancelamento |
| Encontrar ajuda em disciplinas | Ofertas de monitoria e tutoria |
| Oferecer apoio acadêmico | Criação e gerenciamento de ofertas |
| Reservar atendimento | Agendamento de horários disponíveis |
| Acompanhar horas complementares | Registro de atividades e cálculo de progresso |
| Gerenciar disciplinas | CRUD administrativo de disciplinas |

### Fluxo geral

```text
Cadastro → Login → Oportunidades → Candidatura → Acompanhamento

Consulta de monitorias/tutorias → Agendamento → Atendimento → Avaliação

Registro de atividade complementar → Envio de comprovante → Acompanhamento de horas
```

---

## 2. Tecnologias

| Camada | Tecnologia | Uso |
| --- | --- | --- |
| Interface | React 19 | Componentes funcionais e hooks |
| Linguagem | JavaScript ES6+ | Módulos, async/await e recursos modernos |
| Build | Vite 8 | Desenvolvimento e build de produção |
| Estilo | Tailwind CSS v4 | Layout e responsividade |
| Roteamento | React Router DOM v7 | Navegação e rotas protegidas |
| HTTP | Axios | Comunicação com a API |
| Estado remoto | TanStack Query v5 | Consultas, mutations e cache |
| Formulários | React Hook Form | Gerenciamento de formulários |
| Validação | Zod e @hookform/resolvers | Validação no frontend e backend |
| Backend | Node.js e Express | API REST e regras de negócio |
| ORM | Prisma | Acesso e migrations do banco |
| Banco de dados | PostgreSQL | Persistência relacional |
| Autenticação | JWT e bcryptjs | Sessões, tokens e hash de senhas |
| Upload | Multer | Recebimento de comprovantes multipart/form-data |
| Ícones | Lucide React e Phosphor Icons | Elementos visuais |
| Qualidade | ESLint | Análise estática |
| Testes E2E | Playwright | Automação de fluxos da interface |

O JSON Server foi utilizado na etapa inicial de desenvolvimento do frontend. Os scripts e arquivos do mock permanecem no projeto, mas a execução da versão integrada utiliza o backend Express e o PostgreSQL.

---

## 3. Requisitos da disciplina

| Requisito | Implementação |
| --- | --- |
| React | Componentes funcionais e hooks em `frontend/src/` |
| ES6+ | Utilizado em toda a aplicação |
| Framework de estilização | Tailwind CSS v4 |
| Responsividade | Breakpoints do Tailwind |
| React Hook Form | Principais formulários |
| Zod | Schemas de validação |
| TanStack Query | Hooks em `frontend/src/queries/` |
| Backend mockado | JSON Server na etapa inicial de desenvolvimento |
| API HTTP | Axios centralizado em `frontend/src/api/axios.js` |
| Integração com backend | Express, Prisma e PostgreSQL |
| Testes automatizados | Playwright em `frontend/tests/` |

---

## 4. Como executar

As instruções abaixo são destinadas à **versão integrada** do HubBCC. Execute o backend e o frontend em terminais separados.

### Pré-requisitos

- Node.js em versão compatível com Vite e Prisma 7 (recomenda-se Node.js 22.12 ou superior da linha LTS);
- npm;
- PostgreSQL instalado ou acesso a uma instância PostgreSQL;
- Git, caso seja necessário clonar o repositório.

```bash
node --version
npm --version
```

### 4.1. Obter o projeto

```bash
git clone https://github.com/HubBCC-Team/HubBCC.git
cd HubBCC
```

### 4.2. Configurar o banco e o backend

Crie um banco PostgreSQL para a aplicação (por exemplo, `hubbcc`) e confirme que o servidor de banco de dados está acessível.

Na raiz do projeto:

```bash
cd backend
npm install
```

Crie um arquivo `.env` dentro de `backend/`, com as seguintes variáveis:

```dotenv
DATABASE_URL="postgresql://USUARIO:SENHA@localhost:5432/hubbcc?schema=public"
JWT_SECRET="SUBSTITUA_POR_UM_SEGREDO_ALEATORIO"
JWT_REFRESH_SECRET="SUBSTITUA_POR_OUTRO_SEGREDO_ALEATORIO"
JWT_EXPIRES_IN="1h"
JWT_REFRESH_EXPIRES_IN="7d"
PORT=3001
```

Substitua `USUARIO`, `SENHA` e o nome do banco pelas credenciais da sua instalação. Utilize segredos fortes e diferentes para os dois tokens. Os valores acima são apenas exemplos; não publique credenciais reais nem o arquivo `.env` no GitHub.

### 4.3. Aplicar as migrations e gerar o Prisma Client

Ainda na pasta `backend/`:

```bash
npx prisma migrate deploy
npx prisma migrate status
npx prisma generate
```

Caso a CLI não localize automaticamente a configuração do Prisma, o arquivo de configuração versionado é `prisma7.config.ts`. Nesse caso, indique-o explicitamente nos comandos:

```bash
npx prisma migrate deploy --config prisma7.config.ts
npx prisma migrate status --config prisma7.config.ts
npx prisma generate --config prisma7.config.ts
```

O `migrate deploy` aplica as migrations existentes. Não é necessário criar novas migrations nem resetar o banco para executar a aplicação.

### 4.4. Iniciar o backend (terminal 1)

Na pasta `backend/`:

```bash
node server.js
```

O endereço padrão é `http://localhost:3001`. Ao acessá-lo, a API retorna uma mensagem indicando que está funcionando.

Mantenha esse terminal aberto.

### 4.5. Iniciar o frontend (terminal 2)

Abra outro terminal na raiz do projeto:

```bash
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:5173` no navegador.

Por padrão, o Axios utiliza `http://localhost:3001` como endereço da API. Se for necessário alterar esse endereço, crie um arquivo `frontend/.env`:

```dotenv
VITE_API_URL=http://localhost:3001
```

| Serviço | Endereço padrão |
| --- | --- |
| Frontend | http://localhost:5173 |
| Backend Express | http://localhost:3001 |
| PostgreSQL | localhost:5432 (conforme configuração) |

> No PowerShell do Windows, caso a execução de `npm.ps1` ou `npx.ps1` seja bloqueada, utilize `npm.cmd` e `npx.cmd` nos respectivos comandos. Não é necessário desativar a segurança do sistema.

### 4.6. Scripts do frontend

| Comando | Função |
| --- | --- |
| `npm run dev` | Inicia o Vite |
| `npm run build` | Gera o build de produção em `dist/` |
| `npm run preview` | Visualiza o build localmente |
| `npm run lint` | Executa o ESLint |
| `npm run test:e2e` | Executa os testes Playwright |
| `npm run server` | Inicia o JSON Server da etapa anterior |
| `npm run dev:all` | Inicia o frontend com o mock antigo |
| `npm run db:reset` | Restaura o `db.json` do mock antigo |

**Importante:** os três últimos scripts não inicializam nem restauram o PostgreSQL. Para testar a integração atual, utilize `node server.js` dentro de `backend/` e `npm run dev` dentro de `frontend/`. Não execute os dois backends na mesma porta.

---

## 5. Contas de teste

Na versão integrada, os usuários são armazenados no PostgreSQL e as senhas são armazenadas como hashes.

Para testar o perfil de aluno em um banco novo, utilize a tela de cadastro em `/cadastro` e, em seguida, faça login com as credenciais cadastradas. O cadastro público cria usuários com perfil `aluno`.

Os perfis `monitor` e `admin` devem ser disponibilizados previamente na base de demonstração pela equipe responsável. A aplicação de migrations, por si só, não garante a existência dessas contas.

As credenciais de demonstração documentadas na etapa com JSON Server não devem ser consideradas automaticamente válidas na base PostgreSQL.

---

## 6. Arquitetura

```text
PAGES (React)
  ↓
QUERIES (TanStack Query)
  ↓
SERVICES
  ↓
AXIOS (HTTP / JWT)
  ↓
EXPRESS (rotas / middlewares / validação)
  ↓
PRISMA
  ↓
POSTGRESQL
```

### Pages

As páginas em `frontend/src/pages/` utilizam componentes, hooks e queries para montar a interface.

### Queries

A camada `frontend/src/queries/` centraliza os hooks do TanStack Query, responsáveis por consultas, mutations, controle de carregamento e erros, cache e invalidação de consultas.

### Services

A camada `frontend/src/service/` concentra as requisições HTTP, como:

- `authService.js`;
- `oportunidadeService.js`;
- `apoioService.js`;
- `agendamentoService.js`;
- `atividadeService.js`.

### Axios

A instância centralizada em `frontend/src/api/axios.js` adiciona o token às requisições autenticadas, trata a renovação da sessão e permite que o tipo de conteúdo seja definido conforme o payload enviado, incluindo arquivos multipart.

### Backend

O Express recebe as requisições, verifica autenticação e autorização, valida os dados e executa as regras de negócio. O Prisma realiza o acesso ao PostgreSQL.

Os comprovantes são armazenados no sistema de arquivos do backend, enquanto seus metadados ficam no banco.

---

## 7. Estrutura de pastas

Estrutura resumida, com os principais diretórios da versão integrada:

```text
HubBCC/
├── backend/
│   ├── app.js
│   ├── server.js
│   ├── lib/
│   │   └── prisma.js
│   ├── middlewares/
│   ├── routes/
│   ├── schemas/
│   ├── services/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   ├── prisma7.config.ts
│   ├── uploads/
│   └── package.json
├── frontend/
│   ├── server/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   ├── rotas/
│   │   │   └── ui/
│   │   ├── contexts/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── queries/
│   │   ├── schemas/
│   │   ├── service/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── tests/
│   ├── playwright.config.js
│   ├── package.json
│   └── vite.config.js
├── documents/
└── README.md
```

A pasta `frontend/server/` contém o backend mockado utilizado na etapa inicial do projeto.

A pasta `backend/uploads/` é criada localmente para armazenamento dos comprovantes enviados pelos usuários.

---

## 8. Telas e rotas

### Área pública

| Tela | Rota |
| --- | --- |
| Landing page | `/` |
| Login | `/login` |
| Cadastro | `/cadastro` |
| Recuperar senha | `/recuperar-senha` |
| Nova senha | `/nova-senha` |

### Área autenticada

| Tela | Rota |
| --- | --- |
| Home | `/app` |
| Lista de oportunidades | `/app/oportunidades` |
| Detalhe da oportunidade | `/app/oportunidades/:id` |
| Realizar candidatura | `/app/oportunidades/:id/candidatura` |
| Minhas candidaturas | `/app/candidaturas` |
| Cadastrar oportunidade | `/app/oportunidades/nova` |
| Editar oportunidade | `/app/oportunidades/:id/editar` |
| Avaliar candidaturas | `/app/oportunidades/:id/candidaturas` |
| Lista de apoio acadêmico | `/app/apoio` |
| Criar oferta | `/app/apoio/nova` |
| Detalhe da oferta | `/app/apoio/:id` |
| Agendar atendimento | `/app/apoio/:id/agendar` |
| Editar oferta | `/app/apoio/:id/editar` |
| Meus agendamentos | `/app/agendamentos` |
| Registrar atendimento | `/app/agendamentos/:id/registrar` |
| Atividades complementares | `/app/atividades` |
| Registrar atividade | `/app/atividades/nova` |
| Editar atividade | `/app/atividades/:id/editar` |
| Gerenciar disciplinas | `/app/disciplinas` |
| Perfil | `/app/perfil` |

### Telas de sistema

| Tela | Rota |
| --- | --- |
| Acesso não autorizado | `/sem-acesso` |
| Página não encontrada | Demais rotas inválidas |

A existência de uma tela ou rota não implica que todos os fluxos tenham sido validados na integração.

---

## 9. Casos de uso e funcionalidades

A prototipagem inicial definiu **20 casos de uso**.

Durante o refinamento da prototipagem e a construção da Matriz CRUD, foram identificadas **9 funcionalidades adicionais**, totalizando **29 operações previstas no escopo refinado**.

| Módulo | Funcionalidades previstas e implementadas no escopo |
| --- | --- |
| Oportunidades acadêmicas | Cadastrar, consultar, filtrar, alterar, encerrar e excluir oportunidades |
| Candidaturas | Realizar, consultar, avaliar e cancelar candidaturas |
| Apoio acadêmico | Criar, consultar, filtrar, alterar e cancelar ofertas |
| Agendamentos | Realizar, consultar, reagendar e cancelar agendamentos; registrar e avaliar atendimentos |
| Atividades complementares | Registrar, consultar, alterar e excluir atividades; acompanhar horas e visualizar comprovantes |
| Disciplinas | Cadastrar, consultar, alterar e excluir disciplinas |

A exclusão definitiva de uma oportunidade remove as candidaturas vinculadas.

O controle de vagas e conflitos é tratado pelo backend de agendamentos.

O gerenciamento de disciplinas é restrito ao administrador.

Os resultados da validação da integração estão descritos na seção 17.

---

## 10. Modelo de dados

O modelo relacional está definido em `backend/prisma/schema.prisma`.

| Entidade | Principais dados |
| --- | --- |
| `Usuario` | Identificação, e-mail, hash da senha, perfil, matrícula, curso, período e informações de sessão |
| `Disciplina` | Código, nome e indicação de disciplina ativa |
| `Oportunidade` | Título, tipo, área, responsável, modalidade, vagas, prazo, situação e criador |
| `Candidatura` | Usuário, oportunidade, carta, situação e data de envio |
| `Oferta` | Disciplina, monitor, assunto, modalidade, horários, valor e vagas |
| `Agendamento` | Usuário, oferta, data, hora, situação e chave de idempotência |
| `Atendimento` | Agendamento, registro e avaliação |
| `Atividade` | Usuário, categoria, título, data, horas, situação e metadados do comprovante |

Perfis disponíveis:

```text
aluno
monitor
admin
```

O banco possui restrições de unicidade, índices e relacionamentos definidos no schema.

A meta de horas complementares utilizada pela API é de 200 horas.

---

## 11. Backend e API REST

A API é inicializada em `backend/server.js`, com as rotas registradas em `backend/app.js`.

| Recurso | Rota base |
| --- | --- |
| Autenticação | `/auth` |
| Oportunidades | `/oportunidades` |
| Candidaturas | `/candidaturas` |
| Ofertas | `/ofertas` |
| Agendamentos | `/agendamentos` |
| Atendimentos | `/atendimentos` |
| Disciplinas | `/disciplinas` |
| Atividades | `/atividades` |

Exemplos de operações REST:

```text
GET    /oportunidades
GET    /oportunidades/:id
POST   /oportunidades
PUT    /oportunidades/:id
DELETE /oportunidades/:id
```

### Autenticação

```text
POST /auth/cadastro
POST /auth/login
POST /auth/refresh
```

As requisições protegidas utilizam o cabeçalho `Authorization: Bearer <token>`.

### Atividades complementares

```text
GET    /atividades
GET    /atividades/resumo
GET    /atividades/:id
POST   /atividades
PUT    /atividades/:id
DELETE /atividades/:id
GET    /atividades/:id/comprovante
PATCH  /atividades/:id/avaliar
```

O cadastro utiliza `multipart/form-data`, com o arquivo no campo `arquivo`.

O limite é de 2 MB. A interface permite selecionar PDF, JPG e PNG.

Os arquivos ficam em `backend/uploads/comprovantes/` e o acesso ao comprovante é protegido pela autenticação e pela autorização do usuário.

### Regras de negócio

Entre as regras tratadas pelo sistema estão:

- restrição de candidaturas duplicadas;
- validação de oportunidades;
- controle de vagas;
- prevenção de conflitos de agendamento;
- cálculo de horas aprovadas;
- unicidade de e-mail e matrícula;
- controle de acesso por perfil e propriedade dos registros.

---

## 12. TanStack Query

A configuração fica em `frontend/src/lib/queryClient.js`, com o provider carregado em `frontend/src/main.jsx`.

Os hooks estão em `frontend/src/queries/`, incluindo:

```text
useOportunidades.js
useApoio.js
useAgendamentos.js
useAtividades.js
useAcesso.js
```

### Consultas

```jsx
const {
  data = [],
  isLoading,
  isError,
  error,
  refetch,
} = useOportunidades();
```

### Alterações

```jsx
const excluir = useExcluirOportunidade();
excluir.mutate(id);
```

### Cache

Após alterações, as consultas relacionadas são invalidadas para atualizar a interface sem exigir recarregamento manual.

```js
qc.invalidateQueries({
  queryKey: chaves.oportunidades.todas,
});
```

---

## 13. Formulários e validação

Os principais formulários utilizam:

- React Hook Form;
- Zod;
- `zodResolver`.

Os schemas ficam em `frontend/src/schemas/`.

O backend também utiliza Zod para validar os dados recebidos pela API.

Exemplo:

```js
const schema = z.object({
  titulo: z.string().min(5, "Informe um titulo valido."),
});
```

Integração com o formulário:

```js
const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm({
  resolver: zodResolver(schema),
});
```

Essa estrutura é utilizada nos formulários de autenticação, oportunidades, candidaturas, ofertas, agendamentos, avaliações e atividades complementares.

O gerenciamento de disciplinas utiliza um formulário administrativo com validação dos campos.

---

## 14. Design e responsividade

O projeto utiliza **Tailwind CSS v4**.

Os estilos globais estão em:

```text
frontend/src/index.css
```

Os componentes compartilhados estão em:

```text
frontend/src/components/ui/
```

### Componentes reutilizáveis

- `Botao`;
- `Campo`;
- `Alerta`;
- `Selo`;
- `Modal`;
- `Estado`;
- `Skeleton`;
- `Progresso`;
- `Estrelas`;
- `GradeHorarios`;
- `VisualizadorArquivo`;
- `Avatar`;
- `Cabecalho`.

### Responsividade

A responsividade utiliza os breakpoints do Tailwind:

```jsx
<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
```

Em telas menores, a navegação lateral fica recolhida e pode ser aberta pelo botão na barra superior.

---

## 15. Controle de acesso

As rotas privadas do frontend utilizam:

```text
frontend/src/components/rotas/RotaPrivada.jsx
```

A área `/app` exige autenticação, e algumas rotas possuem restrições específicas de perfil.

| Perfil | Acesso previsto |
| --- | --- |
| Aluno | Consulta de oportunidades, candidaturas, apoio acadêmico, agendamentos e atividades próprias |
| Monitor | Funcionalidades de apoio acadêmico, gerenciamento de ofertas próprias e registro de atendimentos |
| Administrador | Operações administrativas, incluindo gerenciamento de disciplinas e avaliação de atividades na API |

As rotas gerenciais de oportunidades no frontend são destinadas a monitores e administradores.

As rotas de criação e edição de ofertas são destinadas a monitores.

A rota `/app/disciplinas` é restrita a administradores.

O backend verifica a autenticação e as permissões independentemente da interface. As senhas são armazenadas com hash, e a sessão utiliza access token e refresh token.

---

## 16. Convenções de código

### Componentes

Utilizar PascalCase:

```text
DetalheOportunidade.jsx
RealizarAgendamento.jsx
Disciplinas.jsx
```

### Funções e variáveis

Utilizar camelCase:

```text
buscarOportunidade
aoSalvar
usuarioLogado
```

### Hooks

Utilizar o prefixo `use`:

```text
useOportunidades
useDisciplinas
usePermissao
```

### Requisições

O fluxo preferencial é:

```text
Página
  ↓
Query
  ↓
Service
  ↓
Axios
```

As páginas devem evitar realizar requisições diretamente com Axios.

### Dados remotos

Utilizar TanStack Query para consultas, mutations, carregamento, tratamento de erros, cache e invalidação.

### Estilização

Utilizar Tailwind CSS e os componentes reutilizáveis existentes.

### Commits

Utilizar mensagens claras que descrevam a alteração.

Exemplos:

```text
feat: adiciona gerenciamento de disciplinas
fix: corrige upload de comprovantes
docs: atualiza instruções de execução
```

---

## 17. Situação atual do projeto e testes

A versão atual contém o frontend React integrado a uma API Express, com persistência em PostgreSQL por meio do Prisma.

Os módulos de oportunidades, candidaturas, apoio acadêmico, agendamentos, atendimentos, atividades complementares e disciplinas possuem implementação no repositório.

### Validação da integração

| Verificação | Resultado da rodada de testes locais |
| --- | --- |
| Migrations e inicialização dos servidores | Concluídas |
| Build do frontend | Concluído |
| Cadastro e login de aluno | Validados |
| Listagem de oportunidades e candidatura | Validadas no perfil de aluno |
| Cadastro, listagem, edição e exclusão de atividades | Validados |
| Upload e visualização de comprovante PDF | Validados após correção do envio multipart |
| Proteção de rota de atividades sem autenticação | Validada no Chromium e Firefox |
| Listagem de apoio acadêmico | Pendência de integração identificada |
| Agendamentos, atendimentos e fluxos administrativos | Validação integrada ainda não concluída |
| Testes E2E completos | Validação pendente |

### Executar os testes automatizados

Com o backend e o frontend já em execução nos endereços padrão, abra um terceiro terminal na pasta `frontend/`:

```bash
npx playwright install
npm run test:e2e
```

Para executar somente no Chromium:

```bash
npm run test:e2e -- --project=chromium
```

A configuração prevê Chromium, Firefox e WebKit.

Os testes não iniciam automaticamente os servidores. O fluxo automatizado de cadastro, login e registro de atividade ainda necessita de ajustes; a existência da suíte não significa que todos os testes estejam passando.

### Build de produção

Na pasta `frontend/`:

```bash
npm run build
```

O build gera os arquivos em `frontend/dist/`.

O backend deve continuar acessível para o funcionamento dos recursos que dependem da API.

---

## 18. Documentação

A documentação principal está em:

```text
documents/
```

| Documento | Conteúdo |
| --- | --- |
| [Prototipagem inicial](documents/doc/initial-prototyping/01-prototipagem.md) | Propósito, business case, processo de negócio, casos de uso e entidades de domínio |
| [Refinamento da prototipagem](documents/doc/diagrams-and-matrices/02-refinamento-prototipagem.md) | Matriz CRUD, Matriz Perfil x Funcionalidade, priorização e divisão de responsabilidades |
| [Manual](documents/doc/manual.md) | Instalação, perfis e instruções de utilização |
| [Boas práticas](documents/doc/boasPraticas.md) | Arquitetura, organização, queries, services, formulários e convenções |

Alguns documentos foram produzidos durante a etapa de prototipagem com backend mockado. Para executar a versão integrada, utilize as instruções da seção 4 deste README.

---

## 19. Equipe

| Integrante |
| --- |
| Geovanne Gomes de Souza |
| Marina Motta Sampaio |
| Mina Iura Mathias Monteiro |
| Samuel Trindade Sabino da Silva |

---

## HubBCC

**Centralizando oportunidades, apoio acadêmico e desenvolvimento dos alunos de Ciência da Computação em um único ambiente.**
