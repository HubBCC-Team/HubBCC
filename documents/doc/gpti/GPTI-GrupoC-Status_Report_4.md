# Status Report 4 (Final) — HubBCC

**Versão:** 1.0  
**Data de status:** 07/12/2026 (corte dos dados e auditoria do código na versão `2160327`)  
**Período coberto:** 16/11/2026 a 01/12/2026  
**Marco em foco:** M2 — Sistema integrado ao backend próprio (fechamento do projeto)  
**Semanas no período:** S12 GPTI (30/11) e três semanas extras de PSW após o fim da S12 PSW (10/11): 17/11, 24/11 e 01/12. As três semanas somam **54 h** de PSW (4 alunos × 4,5 h × 3 semanas) e foram **autorizadas pelo patrocinador** (decisão D-01, seção 14). Na prática, o prazo da PSW foi **estendido de 10/11 para 01/12**.  
**Início da medição de horas:** S8 (06/10/2026)  
**Semanas reconstituídas:** S1 a S7. Desempenho anterior à S8 reconstituído como o planejado: VP = VA = CR = 188 h no acumulado (herdado do SR3).

**Avanço desde o SR3:** a PSW usou as três semanas extras autorizadas para executar o que estava parado no SR3: D13.5 (persistência), D15 (autenticação e perfis), D16, D17, D18 e D19, num total de 54 h, as mesmas horas planejadas. A persistência foi feita em PostgreSQL via Prisma. D13.5, D14, D15, D16.1, D17 e D18 foram concluídas e a verificação técnica confirmou 9 dos 16 pacotes em 07/12, incluindo os fluxos de oportunidades e de disciplinas em Chromium. D16.2 (regra de horas) e D19.1 a D19.4 (integração e testes do M2) ficaram sem conclusão comprovada: restam 7,75 h, sem capacidade para executá-las. A GPTI concluiu G11 e G12. O patrocinador decidiu D-01 pela extensão de capacidade (sem corte de escopo); D-02 e D-03 também foram atendidas.

---

## 1. Situação geral

| Dimensão | Cor | Métrica e valor | Limites usados | Justificativa / evidência |
|---|---|---|---|---|
| Escopo | 🔴 Vermelho | 9 de 16 pacotes verificados (56%); 6 pendentes; 1 não demonstrado | Vermelho: menos de 80% verificado ou pacote crítico não demonstrado | Passaram 1.4.1 e 1.4.5 em Chromium e 1.5.1 a 1.5.5, 1.5.8 e 1.5.9 na API. Há seis pacotes com pendências e falta evidência da demonstração do M1 (1.4.7). Fonte: seção 2. |
| Prazo | 🟡 Amarelo | IDP acumulado = 0,98; IDP do período S8–S12 = 0,95 | Verde: IDP ≥ 0,95; Amarelo: 0,85–0,95; Vermelho: < 0,85 (mesmos limites do custo) | O índice é alto porque as 54 h de PSW foram executadas nas semanas extras e o VP já venceu por inteiro. O M2 saiu em 01/12, 21 dias após os 10/11 planejados, e D16.2 e D19 não fecharam. O índice sozinho esconde o atraso. Fonte: seções 3, 6 e 7. |
| Custo | 🟡 Amarelo | IDC acumulado = 0,97; IDC do período S8–S12 = 0,93 | Verde: IDC ≥ 0,95; Amarelo: 0,85–0,95; Vermelho: < 0,85 | CR final de 334 h contra ONT de 332 h (+2 h, todas em G09). O VA ficou 9,75 h abaixo do CR porque 15,5 h de PSW (D16.2 e D19) foram apontadas e geraram crédito de só 50%. Dentro do limite de 10% do Plano. Fonte: seções 6 e 8. |
| Recursos | 🟡 Amarelo | PSW 80 h apontadas × 80 h planejadas; GPTI 66 h × 64 h; capacidade restante 0 h; esforço restante 7,75 h | Verde: apontado ≤ planejado e esforço restante coberto; Amarelo: esforço restante sem capacidade ou apontado acima do planejado | O trabalho coube nas horas planejadas, mas só com as três semanas extras da PSW. Restam 7,75 h sem capacidade. Fonte: seção 8. |
| Riscos | 🟡 Amarelo | 6 riscos materializados; 4 tratados; 2 abertos (RT02 e RG08); reserva consumida = 0 h | Verde: respostas em execução e efetivas, reserva OK. Amarelo: alguns riscos sem controle. Vermelho: riscos críticos ocorrendo e reserva esgotada | A extensão tratou RG02, RG05, RG06 e RG07. RT02 e RG08 seguem abertos. Nenhuma reserva foi usada. Fonte: seção 11. |
| Partes interessadas | 🟢 Verde | GPTI: 4 de 4 integrantes commitam desde o SR3; PSW: 4 de 4 trabalharam as semanas extras | Verde: todos engajados e decisões do patrocinador obtidas; Amarelo: lacuna sem impacto no marco | Patrocinador autorizou a extensão (D-01) e decidiu D-02 e D-03; aceites do M1 e do M2 pendentes (D-04 e D-05). Fonte: seção 9. |

**Respostas às três perguntas do relatório:**

1. **O caminho crítico entregou o M2 na data planejada?**  
   **Não.** O M2 da PSW estava planejado para 10/11 e o aceite da GPTI para 30/11. D13.5 só começou em 19/11 e terminou em 30/11. D15 a D18 terminaram até 01/12 e D16.2 e D19.1 a D19.4 não tiveram conclusão comprovada. A execução do M2 acabou em **01/12**, 21 dias depois do planejado, e com as três semanas extras autorizadas. Fonte: seção 3.2.

2. **O valor agregado mostra trabalho feito no ritmo e no custo planejados?**  
   **Quase.** IDP acumulado = 0,98 (período 0,95) e IDC acumulado = 0,97 (período 0,93). O IDP é alto porque o VP é cumulativo e as 54 h foram entregues nas semanas extras; no calendário original o IDP do SR3 foi 0,83. O IDC do período (0,93) é o mais baixo dos dois e mostra que 15,5 h foram gastas sem entrega verificada. Nenhum dos índices está mascarado por atividade de gestão, porque G09 a G12 estão fechadas. Fonte: seção 6.

3. **Sobrou esforço sem capacidade para cobri-lo até o fim?**  
   **Sim.** Restam **7,75 h de PSW** (D16.2 1,75 h; D19.1 2,75 h; D19.2 1 h; D19.3 1,5 h; D19.4 0,75 h) e a capacidade PSW restante é **0 h**. GPTI não tem esforço restante. Fonte: seção 8.

**Recomendação do relatório sobre o aceite do M2:** **aceitar contra escopo revisado** (MUD-07), com as pendências listadas como limitação e transferidas como trabalho futuro. **Não recomendar aceite contra o dicionário original**, porque 6 pacotes seguem pendentes e 1 não demonstrado.

---

## 2. Escopo desde o Status Report 3

**Pacotes no escopo do M1 e do M2:** 1.4.1 a 1.4.7 e 1.5.1 a 1.5.9.  
**Linha de base de escopo usada neste relatório:** Dicionário original v1.0. O SR3 registra MUD-04 e MUD-06 como pendentes, sem aprovação localizada nos documentos GPTI consultados; como o patrocinador optou pela extensão e não pelo corte (D-01), as duas ficaram sem efeito (seção 13).

**Resumo:** verificados **9**, pendentes **6** e não demonstrados **1**.

| ID do pacote | Pacote / entrega | Critério observado nesta verificação | Situação no código auditado em 07/12/2026 | Evidência ou pendência | Responsável |
|---|---|---|---|---|---|
| 1.4.1 | Interface de oportunidades | Criar, consultar, editar e encerrar oportunidade. | Verificado | Com perfil monitor, o formulário publicou a oportunidade (201), a lista abriu os detalhes, e a edição de título e descrição (200) persistiu após recarregar. O encerramento (200) manteve a situação “Encerrada” e as inscrições desabilitadas após recarregar. Teste com a API `/oportunidades`. O SR1 também registrou aprovação no M1. | Geovanne |
| 1.4.2 | Interface de candidaturas | Aluno se candidata e consulta status. | Pendente | O SR1 registrou envio e consulta com ressalva. `RealizarCandidatura.jsx` e `MinhasCandidaturas.jsx` conectam envio e status a `/candidaturas`. A API local confirmou ambos. `DetalheOportunidade.jsx` ainda exibe “Candidatar-se” com base apenas no estado aberto da oportunidade (Q-02). | Marina |
| 1.4.3 | Interface de apoio acadêmico | Criar oferta, consultar, filtrar e agendar. | Pendente | `ListaApoio.jsx`, `FormularioOferta.jsx` e `RealizarAgendamento.jsx` conectam o fluxo a `/ofertas` e `/agendamentos`. Criação, filtro por disciplina e agendamento responderam na API local. A lista ainda oferece “Criar oferta” ao aluno enquanto `App.jsx` reserva a rota ao monitor (Q-03). A API ainda permite que o monitor agende para si (Q-04). | Mina |
| 1.4.4 | Interface de atividades complementares | Registrar atividade com comprovante e consultar total de horas. | Pendente | `FormularioAtividade.jsx` envia o comprovante e `AtividadesHoras.jsx` exibe o resumo. A API local salvou as horas e devolveu o PDF. O cenário completo de `frontend/tests/atividades.spec.js` parou no seletor de e-mail antes do upload. A regra de contagem segue pendente (Q-01). | Samuel |
| 1.4.5 | Interface de disciplinas (administrador) | Administrador cadastra, consulta, altera e exclui disciplina. | Verificado | Com perfil administrador, foi possível cadastrar, consultar após recarregar, alterar e excluir na rota `/app/disciplinas` (201, 200 e 204 nas escritas). O campo **Período** voltou vazio na edição. O formulário envia o valor, mas `backend/schemas/disciplinaSchema.js` e o modelo `Disciplina` não o incluem. O SR1 também registrou aprovação no M1. | Samuel |
| 1.4.6 | Fluxo integrado do M1 | Os fluxos de 1.4.1 a 1.4.5 funcionam em conjunto. | Pendente | O SR1 registrou falha nos fluxos de apoio e atividades. As pendências de 1.4.3 e 1.4.4 seguem observáveis. `frontend/src/App.jsx` reúne as rotas, com execução conjunta dos cinco fluxos ainda sem comprovação. | Geovanne |
| 1.4.7 | Demonstração do M1 | A demonstração da semana 8 executa o roteiro. | Não demonstrado | O Dicionário da EAP cita o roteiro no item 1.4.7. O item 1.2.6 descreve um percurso de consulta, candidatura, agendamento e registro, sem vínculo explícito com o roteiro da apresentação. O SR1 e o SR3 registram a falta de evidência da demonstração do M1. O teste dos fluxos de interface comprova os respectivos pacotes funcionais. | Gabriel |
| 1.5.1 | API de oportunidades | CRUD persiste no PostgreSQL e rejeita oportunidade sem data de encerramento. | Verificado | `POST /oportunidades` retornou 400 sem `prazoInscricao` e 201 com dados válidos. A oportunidade editada e encerrada via `PUT` conservou título e situação no `GET` após reiniciar a API. `DELETE` retornou 204, seguido de 404 na consulta e ausência do registro no PostgreSQL. Evidência em `backend/routes/oportunidades.js`, `backend/prisma/schema.prisma` e `8d2f860`. | Marina |
| 1.5.2 | API de candidaturas | Candidatura registrada e visível para o aluno. | Verificado | Na API local, aluno recebeu 201 no `POST /candidaturas` e encontrou a própria candidatura com situação `Em analise` no `GET /candidaturas`. Rota em `backend/routes/candidaturas.js` (`8d2f860`, `b8e4ce7`). | Marina |
| 1.5.3 | API de apoio acadêmico | Oferta sem disciplina ou horário não é gravada. | Verificado | `POST /ofertas` retornou 400 sem disciplina e com grade vazia. A listagem filtrada confirmou ausência de gravação. O controle com oferta válida retornou 201. Validação em `backend/routes/ofertas.js` (`4920f65`, `a6f28fb`). | Mina |
| 1.5.4 | API de agendamento | Agendamento confirmado para aluno e monitor. | Verificado | `POST /agendamentos` retornou 201. O mesmo ID apareceu como `Confirmado` no `GET /agendamentos` do aluno e do monitor responsável. Rotas em `backend/routes/agendamentos.js` (`51ac9f5`, `0872d5a`). | Geovanne |
| 1.5.5 | API de atividades complementares | Atividade salva com comprovante e horas. | Verificado | `POST /atividades` multipart retornou 201 com 10 h e `GET /atividades/:id/comprovante` devolveu o PDF com 200. Rotas em `backend/routes/atividades.js` (`5372831`, `5a12d8e`, `3d34c6c`). | Samuel |
| 1.5.6 | API de disciplinas | CRUD de disciplinas restrito ao perfil administrador. | Pendente | `backend/routes/disciplinas.js` reserva criação, alteração e exclusão ao admin (`5a12d8e`). Aluno e monitor receberam 403 ao tentar cadastrar. Já `GET /disciplinas/:id` retornou 200 para aluno autenticado, em desacordo com o critério do item 1.5.6 e a consulta administrativa do REQ-09. A matriz de casos de uso também prevê **Filtrar disciplina** para o aluno no apoio acadêmico. Hoje `ListaApoio.jsx` carrega as opções desse filtro pela API de disciplinas. | Samuel |
| 1.5.7 | Cálculo de horas complementares | Total de horas exibido corretamente. | Pendente | `GET /atividades/resumo` retornou 10 h aprovadas e 14 h na categoria para uma atividade aprovada de 10 h e outra em análise de 4 h. `AtividadesHoras.jsx` consome esse resumo. Q-01 e MUD-01 seguem sem decisão comprovada nos documentos GPTI (`5372831`). | Samuel |
| 1.5.8 | Autenticação e perfis | Rota protegida recusa chamada sem usuário e diferencia aluno, monitor e administrador. | Verificado | Na API local, `GET /disciplinas` sem token retornou 401. Aluno e monitor receberam 403 ao cadastrar disciplina, e admin recebeu 201. A API também distinguiu as listagens de agendamento de aluno e monitor. Controles em `backend/middlewares/` e nas rotas (`b8e4ce7`, `5a12d8e`). | Mina |
| 1.5.9 | Persistência de domínio | Oportunidades, agendamentos, disciplinas e atividades continuam após reiniciar a API. | Verificado | Após encerrar e iniciar outro processo da API, os GETs de oportunidade, agendamento, disciplina e atividade devolveram 200 para os quatro IDs criados antes. As quatro migrações versionadas foram aplicadas em PostgreSQL local. Este critério exige permanência após reinício (`backend/prisma/schema.prisma`, `8d2f860`, `0872d5a`, `5372831`). | Samuel |

**Base da verificação:** versão `2160327` (07/12/2026), em cópia isolada com PostgreSQL local, dados de teste e API Express. Dois cenários adicionais em Chromium confirmaram 1.4.1 e 1.4.5 na interface. A suíte Chromium versionada teve um teste aprovado (redirecionamento sem login) e um interrompido no seletor de e-mail. “Verificado” exige evidência de execução do critério para a versão auditada. “Pendente” indica critério parcial ou pendência concreta. “Não demonstrado” indica ausência de evidência suficiente para o critério completo.

**Pacotes dos grupos 1.6 e 1.7 (consulta para o fechamento):** o SR1 a SR3 mediram só 1.4 e 1.5, e este relatório mantém a mesma base de 16 pacotes para que os números sejam comparáveis. **1.6.1 a 1.6.5 e 1.7.1 a 1.7.6 ficam para o Termo de Encerramento**, que também registra o aceite (1.7.5). Os fatos desta verificação já servem de insumo: 1.6.5 (demonstração final) e 1.7.1 (testes dos fluxos) dependem do teste Playwright interrompido (Q-13), e 1.7.3 e 1.7.6 dependem do destino das pendências (D-06).

**Controle do escopo — três perguntas:**

1. **O que está na EAP deste marco foi entregue?**  
   **Não integralmente.** Faltam 1.4.2, 1.4.3, 1.4.4, 1.4.6, 1.5.6 e 1.5.7 (pendentes) e evidência da demonstração do M1 (1.4.7). → Q-01 a Q-04, Q-08 e Q-13.
2. **O que foi entregue está na EAP?**  
   **Não totalmente.** Há um item fora da EAP ou sem mudança aprovada: recuperação de senha (MUD-03), a regularizar antes do encerramento.
3. **O que foi entregue atende ao aceite do dicionário?**  
   **Não em seis pacotes:** 1.4.2, 1.4.3, 1.4.4, 1.4.6, 1.5.6 e 1.5.7. O pacote 1.4.7 continua sem evidência da demonstração do M1.

---

## 3. Cronograma

**Data-base:** 07/12/2026. **Unidade de duração restante:** horas-pessoa (h).  
**Situação:** "Concluída" = critério de verificação atendido. "Concluída em memória" = funcionalidade pronta no simulador. "Em andamento (parcial)" = entrega parcial observável, sem conclusão comprovada. "Não iniciada" = 0 h apontadas.

### 3.1 Atividades

**Datas técnicas:** data de autoria do primeiro commit diretamente ligado à atividade no histórico de `2160327`. Para o fim, foi usada a data do commit que materializa a entrega técnica identificável. “—” indica encerramento sem evidência suficiente. Em D13.5, os commits `0872d5a` e `5372831` cobrem agendamentos, atendimentos, atividades e disciplinas. O teste local aplicou as quatro migrações versionadas e confirmou a consulta de ofertas após reiniciar a API.

| ID | Atividade | Responsável | Início plan. | Fim plan. | Início real | Fim real | Dur. rest. (h) | Situação |
|---|---|---|---|---|---|---|---|---|
| D12.1–D12.4 | Base backend (Express) | Marina, Geovanne, Mina e Samuel | 06/10 (S8) | 06/10 (S8) | 13/10 (`fc93d58`) | 13/10 (`9ad8334`) | 0 | Concluída em memória (SR3: 16/11) |
| D13.1–D13.4 | API CRUD por entidade (memória) | Marina, Geovanne, Mina e Samuel | 06/10 (S8) | 06/10 (S8) | 13/10 (`34dabc7`) | — (CRUD em memória de disciplinas sem alteração em `3d9c360`) | 0 | Concluída em memória (16/11, SR3); superada pela persistência de D13.5 |
| D13.5.1–D13.5.4 | Migração da persistência para PostgreSQL (Prisma) | Marina, Geovanne, Mina e Samuel | 13/10 (S9) | 13/10 (S9) | 19/11 (`8d2f860`, oportunidades e candidaturas) | 30/11 (`4920f65`, última migração, de ofertas) | 0 | Concluída (1.5.9 verificado) |
| D14.1 | API fluxo — Candidatura | Marina | 13/10 (S9) | 27/10 (S10) | 13/10 (`3dfb11f`) | 19/11 (`b8e4ce7`) | 0 | Concluída (atrasada) |
| D14.2 | API fluxo — Agendamento e Atendimento | Geovanne | 13/10 (S9) | 13/10 (S9) | 18/10 (`bb71b13`) | 24/11 (`51ac9f5`, `0872d5a`) | 0 | Concluída (atrasada) |
| D14.3 | API fluxo — Oferta de Apoio | Mina | 13/10 (S9) | 13/10 (S9) | 03/11 (`da95514`) | 30/11 (`4920f65`, `a6f28fb`) | 0 | Concluída (atrasada) |
| D15.1 | Autenticação — aluno e monitor | Mina | 27/10 (S10) | 03/11 (S11) | 19/11 (`b8e4ce7`) | 19/11 (`b8e4ce7`) | 0 | Concluída (atrasada) |
| D15.2 | Autenticação — administrador | Samuel | 13/10 (S9) | 27/10 (S10) | 19/11 (`b8e4ce7`) | 01/12 (`5a12d8e`, escrita de disciplinas restrita a admin) | 0 | Concluída (atrasada) |
| D16.1 | Lógica de Oferta de Apoio | Mina | 27/10 (S10) | 03/11 (S11) | 03/11 (`da95514`) | 30/11 (`4920f65`, `a6f28fb`) | 0 | Concluída (atrasada) |
| D16.2 | Lógica de Atividade Complementar | Samuel | 27/10 (S10) | 03/11 (S11) | 02/11 (`3d9c360`) | — (upload corrigido em `3d34c6c`, regra de horas ainda pendente) | 1,75 | Em andamento (parcial) |
| D17.1 | Validações — Oportunidade e Candidatura | Marina | 27/10 (S10) | 03/11 (S11) | 13/10 (`3dfb11f`, validações de candidatura) | 19/11 (`b8e4ce7`, após schemas de `23d63cb`) | 0 | Concluída (atrasada) |
| D17.2 | Validações — Agendamento e Atendimento | Geovanne | 27/10 (S10) | 03/11 (S11) | 18/10 (`bb71b13`) | 24/11 (`51ac9f5`, com schemas em `53bd90c` e `283d2b6`) | 0 | Concluída (atrasada) |
| D17.3 | Validações — Oferta de Apoio | Mina | 03/11 (S11) | 03/11 (S11) | 03/11 (`da95514`) | 30/11 (`a6f28fb`, filtro sobre a API persistente) | 0 | Concluída (atrasada) |
| D17.4 | Validações — Atividade e Disciplina | Samuel | 03/11 (S11) | 03/11 (S11) | 02/11 (`3d9c360`) | 01/12 (`5a12d8e`, `3d34c6c`) | 0 | Concluída (atrasada) |
| D18.1 | Integrações e regras de Atendimento | Geovanne | 27/10 (S10) | 03/11 (S11) | 18/10 (`280ec3e`, vínculo com agendamento) | 01/12 (`5a07245`, integração do frontend) | 0 | Concluída (atrasada) |
| D18.2 | Integrações e regras de Disciplina | Samuel | 03/11 (S11) | 10/11 (S12) | 02/11 (`21d5b71`, regras do simulador integradas à interface existente) | 01/12 (`5a12d8e`, escrita restrita a admin) | 0 | Concluída (atrasada) |
| D19.1 | Integração e testes M2 — Oportunidade/Candidatura | Marina | 03/11 (S11) | 10/11 (S12) | 19/11 (`8d2f860`) | — (cobertura de integração M2 sem conclusão comprovada) | 2,75 | Em andamento (parcial) |
| D19.2 | Integração e testes M2 — Agendamento/Atendimento | Geovanne | 03/11 (S11) | 10/11 (S12) | 24/11 (`f013da7`, testes e integração) | — (último ajuste de integração em `5a07245`, conclusão dos testes sem comprovação) | 1 | Em andamento (parcial) |
| D19.3 | Integração e testes M2 — Oferta de Apoio | Mina | 10/11 (S12) | 10/11 (S12) | 30/11 (`4920f65`, integração persistente) | — (`a6f28fb` ajusta filtros, validação M2 pela interface sem comprovação) | 1,5 | Em andamento (parcial) |
| D19.4 | Integração e testes M2 — Atividade/Disciplina | Samuel | 10/11 (S12) | 10/11 (S12) | 27/11 (`5372831`, integração e Playwright) | — (ajuste em `5a12d8e`, evidência de teste completo sem confirmação) | 0,75 | Em andamento (parcial) |
| G09 | Status 1 — escopo e tempo | Erick, Gabriel, Guilherme e Rafael | 26/10 (S9) | 26/10 (S9) | 26/10 | 26/10 | 0 | Concluída |
| G10 | Status 2 — custos e recursos | Erick, Gabriel, Guilherme e Rafael | 09/11 (S10) | 09/11 (S10) | 02/11 | 16/11 | 0 | Concluída |
| G11 | Status 3 — stakeholders e riscos | Erick, Gabriel, Guilherme e Rafael | 16/11 (S11) | 16/11 (S11) | 16/11 | 16/11 | 0 | Concluída |
| G12 | Encerramento e lições aprendidas | Erick, Gabriel, Guilherme e Rafael | 30/11 (S12) | 30/11 (S12) | 30/11 | 07/12 | 0 | Concluída (este SR4 e o Termo de Encerramento) |

G13 não existe no cronograma: as horas deste SR4 foram apontadas em G12 (Plano: Rafael, G12, "Consolidação e arquivo").

**Total de duração restante:** PSW **7,75 h** (D16.2 1,75 + D19.1 2,75 + D19.2 1 + D19.3 1,5 + D19.4 0,75); GPTI **0 h**. Total **7,75 h**.

### 3.2 Caminho crítico e data do M2

- **Caminho crítico planejado:** D03 → D04 → D05 → D08 → D10 → D11 → M1 → D12/D13 → D13.5 → D14 → D16 → D17 → D18 → D19 → M2.
- **Caminho crítico atualizado em 07/12:** D12/D13 (memória) → D14 em memória → **D13.5 (19/11 a 30/11)** → D14, D15, D16.1, D17 e D18 fechadas entre 19/11 e 01/12 → **D16.2 e D19.1 a D19.4 abertas** → M2.
- **Dependências e calendários considerados:** término-início padrão; PSW 4,5 h/semana por aluno; GPTI 4 h/semana por aluno a partir da S4. Calendário extra: três semanas de PSW (17/11, 24/11 e 01/12) autorizadas pelo patrocinador.
- **Atividades que entraram no crítico no período:** D13.5 (início só em 19/11), D16, D17, D18 e D19. D19 acabou como último elo e é a única atividade crítica que não fechou.
- **Data planejada do M2:** PSW em 10/11/2026; aceite GPTI em 30/11/2026.
- **Data prevista / data real do M2 pelo caminho crítico:** execução técnica encerrada em **01/12/2026** (último commit de integração `5a07245`), com 21 dias de atraso sobre a data planejada da PSW (extensão de 10/11 para 01/12). A verificação da GPTI foi feita em 07/12.
- **Base do cálculo:** a data é o último commit ligado às atividades do caminho crítico (D13.5 a D19). Ela não vem do IDP.

---

## 4. Valor agregado por atividade

**Unidade:** horas-pessoa (h). **Data-base:** 07/12/2026.  
**Regra de crédito adotada:** mantida a regra do SR3: 100% para atividade concluída e verificada; 50/50 para atividade em andamento com entrega parcial observável; 0% para não iniciada.  
**Justificativa:** a regra continua servindo ao projeto porque D13.5 e D15 a D18 foram verificadas em execução e recebem 100%, e D16.2 e D19.1 a D19.4 têm entrega parcial sem teste completo e recebem 50%. As horas gastas seguem o apontamento individual do Plano (a PSW trabalhou as horas alocadas, nas semanas autorizadas). D12, D13 e D14 já tinham 100% no SR3 e a regra de crédito não mudou.

| ID | Atividade | Responsável | Esf. plan. (h) | Horas gastas (h) | Esf. rest. (h) | Regra / % | VA (h) | CR (h) | Fonte / cálculo do VA |
|---|---|---|---:|---:|---:|---|---:|---:|---|
| D12 | Base backend (Express) | Marina, Geovanne, Mina e Samuel | 8 | 8 | 0 | 100% | 8 | 8 | Concluída; mantida do SR3 |
| D13 | API CRUD por entidade (memória) | Marina, Geovanne, Mina e Samuel | 10 | 10 | 0 | 100% | 10 | 10 | Concluída; mantida do SR3 |
| D13.5 | Migração da persistência (PostgreSQL/Prisma) | Marina, Geovanne, Mina e Samuel | 8 | 8 | 0 | 100% | 8 | 8 | 1.5.9 verificado em 07/12 (reinício da API); 4 migrações aplicadas |
| D14.1 | API fluxo — Candidatura | Marina | 3,5 | 3,5 | 0 | 100% | 3,5 | 3,5 | 1.5.2 verificado |
| D14.2 | API fluxo — Agendamento e Atendimento | Geovanne | 2,5 | 2,5 | 0 | 100% | 2,5 | 2,5 | 1.5.4 verificado |
| D14.3 | API fluxo — Oferta de Apoio | Mina | 2 | 2 | 0 | 100% | 2 | 2 | 1.5.3 verificado |
| D15.1 | Autenticação — aluno e monitor | Mina | 3,5 | 3,5 | 0 | 100% | 3,5 | 3,5 | 1.5.8 verificado (401 sem token; 403 por perfil) |
| D15.2 | Autenticação — administrador | Samuel | 5,5 | 5,5 | 0 | 100% | 5,5 | 5,5 | 1.5.8 verificado (admin cadastra, 201) |
| D16.1 | Lógica de Oferta de Apoio | Mina | 2,5 | 2,5 | 0 | 100% | 2,5 | 2,5 | 1.5.3 verificado |
| D16.2 | Lógica de Atividade Complementar | Samuel | 3,5 | 3,5 | 1,75 | 50/50 → 50% | 1,75 | 3,5 | Upload e resumo funcionam; regra de horas pendente (Q-01); 3,5 × 50% |
| D17.1 | Validações — Oportunidade e Candidatura | Marina | 4,5 | 4,5 | 0 | 100% | 4,5 | 4,5 | 400 sem `prazoInscricao`, 201 com dados válidos |
| D17.2 | Validações — Agendamento e Atendimento | Geovanne | 3,5 | 3,5 | 0 | 100% | 3,5 | 3,5 | Schemas e rota de agendamento verificados |
| D17.3 | Validações — Oferta de Apoio | Mina | 2,5 | 2,5 | 0 | 100% | 2,5 | 2,5 | 400 sem disciplina e com grade vazia |
| D17.4 | Validações — Atividade e Disciplina | Samuel | 1,5 | 1,5 | 0 | 100% | 1,5 | 1,5 | Upload e CRUD de disciplina validados |
| D18.1 | Integrações e regras de Atendimento | Geovanne | 5,5 | 5,5 | 0 | 100% | 5,5 | 5,5 | Agendamento visível a aluno e monitor |
| D18.2 | Integrações e regras de Disciplina | Samuel | 1,5 | 1,5 | 0 | 100% | 1,5 | 1,5 | Escrita só admin; 403 para aluno e monitor |
| D19.1 | Integração e testes M2 — Oportunidade/Candidatura | Marina | 5,5 | 5,5 | 2,75 | 50/50 → 50% | 2,75 | 5,5 | API e interface de oportunidades verificadas; fluxo de candidatura pela interface segue pendente (1.4.2); 5,5 × 50% |
| D19.2 | Integração e testes M2 — Agendamento/Atendimento | Geovanne | 2 | 2 | 1 | 50/50 → 50% | 1 | 2 | API verificada; Q-04 aberta; 2 × 50% |
| D19.3 | Integração e testes M2 — Oferta de Apoio | Mina | 3 | 3 | 1,5 | 50/50 → 50% | 1,5 | 3 | API verificada; Q-03 aberta; 3 × 50% |
| D19.4 | Integração e testes M2 — Atividade/Disciplina | Samuel | 1,5 | 1,5 | 0,75 | 50/50 → 50% | 0,75 | 1,5 | Interface de disciplinas verificada; teste Playwright de atividades interrompido; 1,5 × 50% |
| G09 | Status 1 — escopo e tempo | Erick, Gabriel, Guilherme e Rafael | 16 | 18 | 0 | 100% | 16 | 18 | Concluída em 26/10 (4,5 h por pessoa) |
| G10 | Status 2 — custos e recursos | Erick, Gabriel, Guilherme e Rafael | 16 | 16 | 0 | 100% | 16 | 16 | Concluída em 16/11 |
| G11 | Status 3 — stakeholders e riscos | Erick, Gabriel, Guilherme e Rafael | 16 | 16 | 0 | 100% | 16 | 16 | Concluída em 16/11 |
| G12 | Encerramento e lições aprendidas | Erick, Gabriel, Guilherme e Rafael | 16 | 16 | 0 | 100% | 16 | 16 | Este SR4 e o Termo de Encerramento |
| **Total S8–S12** |  |  | **144** | **146** | **7,75** |  | **136,25** | **146** |  |

*(S8–S12: PSW 80 h planejadas, 80 h gastas, VA 72,25 h; GPTI 64 h planejadas, 66 h gastas, VA 64 h.)*

---

## 5. Totais de VP, VA e CR

### 5.1 Acumulado do projeto (em horas)

| Medida | SR3 (16/11) — referência | SR4 (07/12) | Origem / cálculo |
|---|---:|---:|---|
| **VP** — Valor Planejado | 316 | **332** | S1–S7 reconstituído (188 h) + S8–S12 (144 h). Todas as atividades vencem até 30/11, logo VP = ONT. Sem mudança de linha de base aprovada |
| **VA** — Valor Agregado | 262 | **324,25** | 188 h + 136,25 h (seção 4) |
| **CR** — Custo Real | 264 | **334** | 188 h + 146 h (seção 4) |
| **ONT** — Orçamento no Término | 332 | **332** | 188 h PSW + 144 h GPTI. Sem mudança aprovada que o altere |
| **Esforço restante bottom-up** | 70 | **7,75** | Soma da coluna "Esf. rest." da seção 4 |

### 5.2 Em reais — taxa-sombra R$ 18,8461538/h

| Medida | SR3 (R$) | SR4 (R$) | Cálculo |
|---|---:|---:|---|
| **VP** | 5.955,38 | **6.256,92** | 332 × R$ 18,8461538 |
| **VA** | 4.937,69 | **6.110,87** | 324,25 × R$ 18,8461538 |
| **CR** | 4.975,38 | **6.294,62** | 334 × R$ 18,8461538 |
| **ONT** | 6.256,92 | **6.256,92** | 332 × R$ 18,8461538 |

---

## 6. Variações e índices

**Data-base:** 07/12/2026. **Fonte:** totais da seção 5. **Base de cálculo:** VP = 332 h, VA = 324,25 h, CR = 334 h, ONT = 332 h; taxa-sombra R$ 18,8461538/h.

| Indicador | Fórmula | SR3 (referência) | Substituição (h) | Resultado (h) | Resultado (R$) | Interpretação |
|---|---|---:|---|---:|---:|---|
| **VPr** — Variação de prazo | VA − VP | −54 h | 324,25 − 332 | **−7,75 h** | **−R$ 146,06** | Faltam 7,75 h de trabalho planejado: D16.2 e D19.1 a D19.4 |
| **VC** — Variação de custo | VA − CR | −2 h | 324,25 − 334 | **−9,75 h** | **−R$ 183,75** | 2 h a mais em G09 e 7,75 h apontadas sem crédito de VA |
| **IDP** — Índice de desempenho de prazo | VA ÷ VP | 0,83 | 324,25 ÷ 332 | **0,98** | — | Acima do limite de controle de 0,85; recuperação de 0,83 para 0,98 com as semanas extras |
| **IDC** — Índice de desempenho de custo | VA ÷ CR | 0,99 | 324,25 ÷ 334 | **0,97** | — | Verde pelo acumulado; cai pelo VA parcial de D16.2 e D19 |

**Índices do período S8–S12 (só o que foi medido, sem S1–S7 reconstituídas):**

| Indicador | Fórmula | SR3 (S8–S11) | Substituição (h) | Resultado |
|---|---|---:|---|---:|
| IDP do período | VA(S8–S12) ÷ VP(S8–S12) | 0,58 | 136,25 ÷ 144 | **0,95** |
| IDC do período | VA(S8–S12) ÷ CR(S8–S12) | 0,97 | 136,25 ÷ 146 | **0,93** |

**Leitura dos índices:** o IDP do período subiu de 0,58 para 0,95 porque as 54 h de PSW paradas no SR3 foram executadas nas semanas extras; ele mede o ritmo acumulado, não o atraso de 21 dias do M2 (seção 3.2). O IDC do período (0,93) é menor que o acumulado (0,97): o acumulado é sustentado pelas 188 h reconstituídas. O SR3 alertou que o IDC era mascarado pela GPTI; agora G09 a G12 estão fechadas e o IDC reflete também o trabalho técnico: **causa do desvio:** 7,75 h de PSW foram gastas em D16.2 e D19 sem teste completo (Q-13), e G09 foi apontada em 18 h contra 16 h planejadas. Não houve apontamento parcial ou tardio na PSW além do retroativo de S11–S12 autorizado em D-03.

---

## 7. Previsão e custo final

**Data-base:** 07/12/2026. **Fonte:** ONT, CR e IDC das seções 5 e 6; esforço restante da seção 4.

| Medida | Fórmula aplicada | Valores usados | Premissa da conta | Resultado |
|---|---|---|---|---|
| **ENT** — Estimativa no término | CR + (ONT − VA) | 334 + (332 − 324,25) | O desvio foi pontual e o restante seria feito ao custo planejado | **341,75 h** = **R$ 6.440,67** |
| **EPT** — Estimativa para terminar | ENT − CR | 341,75 − 334 | Só o trabalho que não será feito neste projeto | **7,75 h** = **R$ 146,06** |
| **VNT** — Variação no término | ONT − ENT | 332 − 341,75 | Negativo | **−9,75 h** = **−R$ 183,75** |
| **IDPT** — *(opcional)* Índice de desempenho para o término | (ONT − VA) ÷ (ONT − CR) | (332 − 324,25) ÷ (332 − 334) | Eficiência necessária para fechar no ONT | **−3,88** (não aplicável: o CR já passou do ONT) |

**Custo final real do projeto (CR final):** **334 h = R$ 6.294,62**.  
**Premissa da conta:** o projeto fecha em 07/12 e as 7,75 h restantes não serão executadas nele; vão como trabalho futuro (D-06). O CR final é 334 h. ENT e EPT descrevem o custo do escopo completo, ou seja, o que o trabalho futuro custaria ao planejado.

**Comparação das previsões:** ONT ÷ IDC = 332 ÷ 0,9708 = 342,0 h; bottom-up (CR + esforço restante) = 334 + 7,75 = 341,75 h. A diferença é de 0,25 h. A bottom-up é mais confiável, porque o restante é conhecido atividade por atividade (D16.2 e D19) e a previsão por índice supõe desvio proporcional que não existe.

---

## 8. Recursos e capacidade

**Data-base:** 07/12/2026. **Unidade:** horas-pessoa (h).  
**Fontes:** horas planejadas do Plano; horas apontadas do acompanhamento semanal e da alocação individual; esforço restante da seção 4. **Base:** S8–S12 (início da medição). Os totais por pessoa acumulados do SR3 não foram refeitos, porque o planejado acumulado do SR3 (201,5 h de PSW) não fecha com o ONT de 188 h.

### 8.1 Horas por pessoa

| Pessoa | Grupo | Horas planejadas até 07/12 | Horas apontadas até 07/12 | Saldo | Capacidade restante (h) | Observação |
|---|---|---:|---:|---:|---:|---|
| Marina | PSW | 20 | 20 | 0 | 0 | D19.1 parcial: 2,75 h restantes |
| Geovanne | PSW | 20 | 20 | 0 | 0 | D19.2 parcial: 1 h restante |
| Mina | PSW | 20 | 20 | 0 | 0 | D19.3 parcial: 1,5 h restantes |
| Samuel | PSW | 20 | 20 | 0 | 0 | D16.2 e D19.4 parciais: 2,5 h restantes |
| Erick | GPTI | 36 | 36,5 | −0,5 | 0 | G09 4,5 h; G10, G11 e G12 4 h cada |
| Gabriel | GPTI | 36 | 36,5 | −0,5 | 0 | G09 4,5 h; G10, G11 e G12 4 h cada |
| Guilherme | GPTI | 36 | 36,5 | −0,5 | 0 | G09 4,5 h; G10, G11 e G12 4 h cada |
| Rafael | GPTI | 36 | 36,5 | −0,5 | 0 | G09 4,5 h; G10, G11 e G12 4 h cada |

### 8.2 Totais por grupo

| Grupo | Horas planejadas (S8–S12) | Horas apontadas | Capacidade restante | Esforço restante | Saldo |
|---|---:|---:|---:|---:|---:|
| PSW | 80 | 80 | 0 | 7,75 | **−7,75** |
| GPTI | 64 | 66 | 0 | 0 | −2 |
| **Total** | **144** | **146** | **0** | **7,75** | **−9,75** |

### 8.3 Premissas de capacidade

- **PSW:** 4,5 h/semana por aluno. A S12 PSW terminou em 10/11. Houve **três semanas extras (17/11, 24/11 e 01/12), 54 h no total**, autorizadas pelo patrocinador (D-01; registro na MUD-07), estendendo o prazo da PSW de 10/11 para 01/12. Capacidade restante após 01/12: 0 h.
- **GPTI:** 4 h/semana por aluno. S12 GPTI em 30/11, concluída.
- **Saldo e leitura:** o planejado coube nas horas previstas, mas não coube no calendário original. O esforço restante de 7,75 h de PSW não tem capacidade (a GPTI não absorve trabalho de PSW).

---

## 9. Engajamento da equipe GPTI e apontamento de horas

### 9.1 Engajamento da equipe GPTI

- Até o Status Report 2, todos os quatro integrantes da GPTI participaram das atividades de gestão (G01 a G10), mas os commits no repositório ficaram concentrados em **Erick** como responsável por commitar.
- A partir do Status Report 3, **todos os integrantes da GPTI passaram a commitar diretamente no repositório do projeto**, conforme a ação A-06. A ação foi cumprida; a evidência é o histórico de commits do repositório.

### 9.2 Apontamento de horas da GPTI

| Atividade | Esforço plan. (h) | Horas por pessoa | Total apontado (h) |
|---|---:|---|---:|
| G09 — Status 1 | 16 | 4,5 h por pessoa | 18 |
| G10 — Status 2 | 16 | 4 h por pessoa | 16 |
| G11 — Status 3 | 16 | 4 h por pessoa | 16 |
| G12 — Encerramento e lições aprendidas | 16 | 4 h por pessoa | 16 |
| **Total** | **64** | | **66** |

O apontamento individual segue a alocação do Plano: G09 com 4,5 h por pessoa e G10 a G12 com 4 h por pessoa, num total de 36,5 h por pessoa contra 36 h planejadas. As horas de S1–S7 foram reconstituídas como planejadas.

### 9.3 Stakeholders

| Stakeholder | Papel | Ação de engajamento no período | Responsável |
|---|---|---|---|
| Patrocinador (Diogo) | Decide e aceita marcos | Autorizou a extensão da PSW de 10/11 para 01/12 (D-01) e decidiu D-02 e D-03. Aceites do M1 e do M2 pendentes (D-04 e D-05) | Erick |
| Equipe PSW | Executa o produto | Alinhamento de escopo e capacidade; execução nas três semanas extras; apontamento de horas | Rafael |
| Equipe GPTI | Gere o projeto | Status report e termo de encerramento; commits de todos os integrantes | Erick |
| Áreas administrativas e TI | Fora do escopo desta etapa | Nenhum contato operacional; pendências institucionais a registrar no Termo de Encerramento (1.7.6) | Guilherme |

**Ações de comunicação do período:** alinhamento com a PSW sobre escopo e capacidade e comunicação da decisão D-01; envio do SR4 ao patrocinador para as decisões D-04 a D-07.

## 10. Controle de qualidade e verificação

**Data-base:** 07/12/2026. **Método:** verificação estática e dinâmica do repositório com o manual de instalação, em cópia isolada com PostgreSQL local, conferindo o critério do dicionário por pacote, como no SR3.

### 10.1 O que foi verificado

- **1.5.1 a 1.5.5, 1.5.8 e 1.5.9:** passaram em execução na API local (400/201, 401/403, GETs após reinício, PDF do comprovante). Evidência: `8d2f860`, `b8e4ce7`, `4920f65`, `a6f28fb`, `51ac9f5`, `0872d5a`, `5372831`, `5a12d8e`, `3d34c6c`.
- **Persistência:** quatro migrações versionadas aplicadas em PostgreSQL; registros de oportunidade, agendamento, disciplina e atividade permaneceram após reiniciar a API.
- **Interface 1.4.x:** os fluxos completos de oportunidades (1.4.1) e disciplinas (1.4.5) passaram em Chromium com API Express e PostgreSQL locais. Os demais fluxos seguem com o status da seção 2.
- **Suíte Chromium versionada:** 1 teste passou (redirecionamento sem login) e 1 foi interrompido no seletor de e-mail.

### 10.2 O que não foi verificado

- **1.4.7 (demonstração do M1):** sem registro da apresentação da semana 8. O Dicionário da EAP menciona o roteiro, com o percurso de navegação do item 1.2.6 como referência possível.
- **Aceite formal do M1:** não existe nos documentos GPTI consultados.
- **Verificação independente do M2 pelo patrocinador:** sem registro. Este relatório é a verificação interna da GPTI.
- **Teste de ponta a ponta de atividades complementares:** interrompido no seletor de e-mail antes do upload.

### 10.3 Defeitos e limitações abertos no fechamento

- **Q-01** (regra de horas): bloqueia 1.5.7 e 1.4.4. Limitação a listar (1.7.3).
- **Q-02** (botão "Candidatar-se"): 1.4.2.
- **Q-03** (botão "Criar oferta" para aluno): 1.4.3.
- **Q-04** (monitor agenda para si): 1.4.3 e REQ-07.
- **1.4.5:** o formulário pede Período, mas a API não salva esse campo. O valor voltou vazio ao editar.
- **1.5.6:** aluno autenticado obteve 200 na consulta direta ao cadastro, embora o critério reserve o CRUD ao admin. O caso de uso de filtro de monitorias por disciplina é previsto para o aluno e hoje usa a listagem dessa API.
- **Q-13** (verificação final incompleta, D16.2 e D19).

### 10.4 Recomendação de qualidade

**Aceitar condicional contra escopo revisado** (MUD-07), com os defeitos acima listados como limitação, conforme 1.7.3. **Não recomendar aceite contra o dicionário original:** 6 pacotes pendentes e 1 não demonstrado.

---

## 11. Riscos monitorados

**Data-base:** 07/12/2026. **Fonte:** registro de riscos do Plano (seção 6.3) e riscos do SR3.

| ID | Risco | Prob. | Impacto | Status em 07/12 | Evidência / resposta | Dono |
|---|---|---:|---:|---|---|---|
| RT02 | Defeitos em regras de negócio | Média | Alto | **Materializado** | Q-01 a Q-04 e Q-13 abertas; regras de horas e perfis sem fechamento. Validações 400/403 verificadas em 07/12. Resposta: transferir ao trabalho futuro (D-06) | Samuel / Mina |
| RT03 | Contratos divergentes entre frontend e API | Média | Médio | Encerrado | Frontend ligado às rotas da API e respostas conferidas em 07/12 | Marina |
| RT04 | Falha de persistência | Média | Médio | Encerrado | Teste de reinício da API, critério de D13.5, passou: 4 migrações aplicadas e GETs com 200 após o reinício | Samuel |
| RG02 | Indisponibilidade de aluno | Média | Alto | **Materializado e tratado** | PSW sem capacidade após 10/11. Resposta: extensão de 54 h (D-01), de 10/11 para 01/12, executada | Gabriel |
| RG03 | Escopo fora da EAP | Média | Médio | Controlado | Recuperação de senha (MUD-03) segue pendente de decisão; nada novo fora da EAP. Resposta: regularizar (A-14) | Guilherme |
| RG05 | Decisão de marco atrasa | Baixa | Médio | **Materializado e tratado** | D-01 escalada ao patrocinador com prazo de 19/11; patrocinador decidiu a extensão e D13.5 começou em 19/11 | Erick / Gabriel |
| RG06 | Déficit de capacidade PSW até o M2 | Alta | Alto | **Materializado e tratado** | 54 h de déficit no SR3. Resposta: extensão sem corte; 54 h executadas, restam 7,75 h (D16.2 e D19) | Gabriel |
| RG07 | Atraso em cascata de D13.5 sobre D16–D19 | Alta | Alto | **Materializado e tratado** | D13.5 priorizada após D-01 e concluída em 30/11; D15 a D18 fechadas até 01/12; D19 parcial | Gabriel |

**Riscos novos identificados no período:**

| ID | Risco | Prob. | Impacto | Status | Evidência / resposta | Dono |
|---|---|---:|---:|---|---|---|
| RG08 | Verificação final incompleta (D19 e testes de ponta a ponta) | Alta | Médio | **Materializado** | Teste Playwright interrompido; 7,75 h de D16.2 e D19 sem capacidade. Resposta: transferir como trabalho futuro (D-06) | Gabriel |

**Situação de risco:** a extensão da PSW tratou RG02, RG05, RG06 e RG07 em horas, mas não evitou que D19 ficasse parcial, porque os testes de integração ficaram para o fim. RT02 e RG08 seguem abertos. A reserva de contingência (56 h) e a reserva gerencial (R$ 511,86) não foram usadas.

## 12. Questões

**Data-base:** 07/12/2026. **Fonte:** acompanhamento semanal da GPTI e verificação do M2.  
**Destino possível no encerramento:** resolvida · convertida em mudança (ID) · transferida como trabalho futuro, com dono e data. Questão aberta não se arquiva como feita.  
**Data do trabalho futuro:** a data de cada item transferido será pactuada com o patrocinador na decisão D-06 (seção 14.2).

| ID | Questão | Pacote / REQ | Dono | Data | Impacto em escopo, prazo e custo | Status em 07/12 | Destino (com dono e data se transferida) |
|---|---|---|---|---|---|---|---|
| Q-01 | Regra das horas: atividades em análise e total por categoria | 1.4.4 / REQ-06 | Samuel | 16/11 | Bloqueia 1.5.7 e 1.4.4; 1,75 h de D16.2 | Aberta | Transferida como trabalho futuro (MUD-01 e MUD-02); dono Samuel; data a pactuar em D-06 |
| Q-02 | Botão "Candidatar-se" em oportunidade já candidatada | 1.4.2 / REQ-02 | Marina | 16/11 | Baixo impacto em escopo | Aberta | Transferida como trabalho futuro; dono Marina; data a pactuar em D-06 |
| Q-03 | Botão "Criar oferta" visível para aluno | 1.4.3 / REQ-07 | Mina | 16/11 | Baixo impacto em escopo | Aberta | Transferida como trabalho futuro; dono Mina; data a pactuar em D-06 |
| Q-04 | Perfis de acesso em Apoio Acadêmico (monitor agenda para si) | 1.4.3 / REQ-04 e REQ-07 | Mina | 16/11 | Impacto em 1.5.8 menor: perfis verificados na API | Aberta | Transferida como trabalho futuro; dono Mina; data a pactuar em D-06 |
| Q-05 | D13.5 (persistência) não iniciada | 1.5.9 / REQ-01 a REQ-09 | Marina | 16/11 | Bloqueava todo o M2 | Resolvida (D13.5 em 19/11 a 30/11, 1.5.9 verificado) | Resolvida |
| Q-06 | D13 incompleto: Ofertas, Atividades e Disciplinas | 1.5.3, 1.5.5, 1.5.6 | Mina, Samuel | 16/11 | 1.5.3 e 1.5.5 verificados; 1.5.6 pendente | Resolvida parcialmente | 1.5.6: transferida como trabalho futuro; dono Samuel; data a pactuar em D-06 |
| Q-07 | D15 a D18 não iniciadas | 1.5.4, 1.5.7, 1.5.8 | Marina, Geovanne, Mina, Samuel | 16/11 | D15 a D18 concluídas; 1.5.4 e 1.5.8 verificados; 1.5.7 pendente | Resolvida parcialmente | 1.5.7 vinculada a Q-01 |
| Q-08 | Nada do SR1 foi resolvido | 1.4.1 a 1.4.7 | Todos | 16/11 | 2 verificados, 4 pendentes e 1 não demonstrado no M1 | Aberta | Transferida: Q-02 a Q-04 e demonstração do M1 (1.4.7); dono Geovanne; data a pactuar em D-06 |
| Q-09 | Agendamento e Atendimento com create não funcional | 1.5.4 / REQ-04 | Geovanne | 16/11 | 1.5.4 verificado | Resolvida | Resolvida |
| Q-10 | M2 não entregue em 10/11 | Cronograma / M2 | Gabriel | 16/11 | M2 executado até 01/12 (+21 dias, extensão de 10/11 para 01/12), sem custo acima do ONT | Resolvida com atraso | Aceite do M2 segue em D-05 |
| Q-11 | D14 concluída com atraso e em memória | 1.5.2, 1.5.3, 1.5.4 | Marina, Geovanne, Mina | 16/11 | D14 persistida e verificada | Resolvida | Resolvida |
| Q-12 | Commits da GPTI concentrados em Erick até o SR2 | Engajamento / comunicação | Erick | 16/11 | Rastreabilidade | Resolvida (todos commitam desde o SR3) | Resolvida |
| Q-13 | Verificação final incompleta: D16.2 e D19.1 a D19.4 sem conclusão; teste Playwright interrompido | 1.4.4, 1.4.6, 1.6.5 e 1.7.1 | Marina, Geovanne, Mina, Samuel | 07/12 | 7,75 h restantes sem capacidade | Aberta | Transferida como trabalho futuro; dono Geovanne (1.7.1: Marina); data a pactuar em D-06 |

---

## 13. Mudanças solicitadas

**Data-base:** 07/12/2026. **Fonte:** registro de mudanças do Plano e decisões do período.  
**Regra:** mudança aprovada altera a linha de base daquela parte (citar o ID); mudança pendente não altera nada, vale o plano original. Trabalho fora da EAP, sem solicitação, entra aqui como mudança a regularizar antes do encerramento.

| ID | Mudança | Motivo | Impacto em escopo, prazo e custo | Decisão | Status em 07/12 |
|---|---|---|---|---|---|
| MUD-01 | Regra de horas só com aprovadas | Q-01 | Altera semântica de REQ-06 | Pendente | Pendente; vai ao trabalho futuro (D-06) |
| MUD-02 | Fluxo de aprovação de horas complementares | Q-01 | Novo fluxo ou tela; afeta REQ-06 e 1.4.4 | Pendente | Pendente; vai ao trabalho futuro (D-06) |
| MUD-03 | Recuperação de senha | Funcionalidade fora da EAP original | Amplia escopo declarado do M1 | Pendente | A regularizar antes do encerramento (A-14) |
| MUD-04 | Corte de escopo do M2 | Déficit de horas PSW sem extensão de prazo (SR3) | Nenhum pacote foi removido: o patrocinador escolheu a extensão em D-01 | Não aplicada | Prejudicada por D-01 |
| MUD-05 | Adiantamento do cronograma em 1 semana (G10) | Decisão do patrocinador | VP do G10 entrou no corte do SR3 | Aprovada | Aprovada |
| MUD-06 | Replanejamento do M2 após 10/11 sem extensão de prazo | M2 não entregue (SR3) | Substituída pela MUD-07 | Não aplicada | Prejudicada por D-01 |
| MUD-07 | Extensão da capacidade PSW por 3 semanas (17/11, 24/11 e 01/12), sem corte | D-01 (SR3), déficit de 54 h | Escopo: sem corte. Prazo: M2 PSW estendido de 10/11 para 01/12 (+21 dias). Custo: +0 h no ONT (as 54 h estavam no ONT) | Aprovada pelo patrocinador | Aprovada (decisão D-01, até 19/11/2026; registrada neste SR4) |

---

## 14. Decisões do patrocinador

**Data-base:** 07/12/2026.

### 14.1 Decisões pedidas no SR3 — resultado

| ID | Decisão | Opção escolhida | Data da decisão | Efeito em horas / prazo / custo aplicado | Registro (ID da mudança) |
|---|---|---|---|---|---|
| D-01 | Como fechar o M2 diante do déficit de horas PSW, sem extensão de prazo | **A: estender a capacidade PSW por 3 semanas (S13–S15), sem corte** | Até 19/11/2026 (prazo do SR3; D13.5 começou nesse dia) | +54 h de capacidade PSW, executadas; prazo da PSW estendido de 10/11 para 01/12; ONT inalterado | MUD-07 (MUD-04 e MUD-06 prejudicadas) |
| D-02 | Como registrar o débito técnico do M2 revisado | **A: registrar no Termo de Encerramento (G12)** | Até 19/11/2026 (prazo do SR3) | 0 h; as pendências (7,75 h + Q-01 a Q-04) entram no Termo | Termo de Encerramento |
| D-03 | Autorizar apontamento individual retroativo de S11–S12 | **A: sim** | Até 19/11/2026 (prazo do SR3) | 0 h; CR por pessoa fechado (seção 8) | — |

### 14.2 Decisões pedidas agora (fechamento)

| ID | Decisão necessária | Opções | Efeito em horas | Efeito em prazo | Efeito em custo | Recomendação / consequência | Decisor e prazo |
|---|---|---|---:|---|---|---|---|
| D-04 | Aceite do M1 (pendente desde o SR1) | A: aceitar com ressalvas (1.4.2, 1.4.3, 1.4.4); B: recusar; C: tratar junto com o M2 | 0 | Sem efeito | R$ 0 | **Recomendação:** C. O fluxo integrado do M1 (1.4.6) depende das mesmas pendências do M2 | Diogo; 07/12/2026 (limite do Termo) |
| D-05 | Aceite do M2 | A: contra o dicionário original; B: condicional contra o escopo revisado (MUD-07); C: não aceitar | A e B: 0 h; C: pelo menos +7,75 h | A e B: sem efeito; C: sem capacidade para estender | A e B: R$ 0; C: pelo menos R$ 146,06 | **Recomendação:** B. A é inviável (6 pacotes pendentes e 1 não demonstrado) | Diogo; 07/12/2026 (limite do Termo) |
| D-06 | Destino do que ficou pendente (trabalho futuro, com dono e data) | A: transferir como trabalho futuro; B: executar agora com horas extras | A: 0 h; B: +7,75 h, sem estimativa para Q-01 a Q-04 | A: sem efeito; B: nova extensão | A: R$ 0; B: pelo menos R$ 146,06 | **Recomendação:** A, com dono e data (seção 12) | Diogo; 07/12/2026 (limite do Termo) |
| D-07 | Ciência do encerramento para liberar a equipe e arquivar | A: dar ciência e arquivar; B: manter aberto | 0 | Sem efeito | R$ 0 | **Recomendação:** A, depois de D-05 e D-06 | Diogo; 07/12/2026 (limite do Termo) |

**Alavancas consideradas (aula 9):** **escopo:** corte de D13.5 a D19 (MUD-04, 54 h) foi proposto e não usado. **Prazo:** extensão de três semanas de PSW (17/11 a 01/12, de 10/11 para 01/12) usada; efeito: +54 h de capacidade. **Custo:** sem acréscimo ao ONT. **Reserva:** contingência (56 h) e reserva gerencial (R$ 511,86) intactas. **Recursos:** a GPTI não pôde absorver trabalho de PSW (competências diferentes).

---

## 15. Posição final por área (insumo para o termo de encerramento)

| Área | Indicador final | Resultado | Causa do desvio, em uma frase |
|---|---|---|---|
| Escopo | Pacotes verificados ÷ 16 | 9 ÷ 16 (56%); 6 pendentes; 1 não demonstrado | Q-01 a Q-04 ficaram sem decisão e a verificação final não coube nas horas. |
| Prazo | IDP final; data real do M2 | IDP 0,98 (período 0,95); M2 em 01/12 (+21 dias, extensão de 10/11 para 01/12) | D13.5 só começou em 19/11 e deixou D16 a D19 para as semanas extras. |
| Custo | IDC final; CR final (h e R$) | IDC 0,97 (período 0,93); CR 334 h = R$ 6.294,62 (ONT 332 h) | G09 em 18 h contra 16 h e 7,75 h de PSW sem crédito de VA. |
| Qualidade | Defeitos abertos / limitações | Q-01 a Q-04, 1.5.6 e Q-13 | Testes de integração ficaram para o fim e não fecharam. |
| Recursos | Horas apontadas × planejadas | 146 × 144 h (PSW 80 × 80; GPTI 66 × 64); restam 7,75 h sem capacidade | O planejado coube em horas, mas fora do calendário original. |
| Riscos | Materializados; tratados; reserva consumida | 6 materializados; 4 tratados; 2 abertos (RT02 e RG08); reserva 0 h | O risco de capacidade da PSW se materializou e foi tratado pela extensão. |
| Partes interessadas e comunicações | Equipe engajada; comunicações do período | 8 ÷ 8 integrantes engajados; alinhamento com a PSW e envio do SR ao patrocinador executados | A equipe entregou o que o plano previa. |

---

## 16. Próximas ações

**Data-base:** 07/12/2026. **Prazo final de entrega do termo:** ideal 30/11; limite 07/12/2026.

### 16.1 Ações do SR3 — estado em 07/12

| ID | Ação | Responsável | Prazo | Estado em 07/12 | Evidência |
|---|---|---|---|---|---|
| A-01 | Decidir D-01, D-02 e D-03 | Diogo (patrocinador) | 19/11 | Concluída (D-01 por extensão, de 10/11 para 01/12) | Seção 14.1 |
| A-02 | Registrar MUD-04 e MUD-06 no controle de mudanças | Guilherme | 20/11 | Concluída: ambas prejudicadas e MUD-07 registrada | Seção 13 |
| A-03 | Fechar Q-01 a Q-04 | Samuel, Marina, Mina | 19/11 | **Não concluída**; as quatro seguem abertas e vão ao trabalho futuro | Seção 12 |
| A-04 | Atualizar o cronograma conforme a decisão D-01 | Gabriel | 20/11 | Concluída | Seção 3 |
| A-05 | Completar apontamento individual da PSW em S11–S12 | PSW + Rafael | 19/11 | Concluída | Seção 8 |
| A-06 | Registrar commits de todos os integrantes da GPTI | Erick, Gabriel, Guilherme e Rafael | 20/11 | Concluída | Histórico do repositório (seção 9.1) |
| A-07 | Atualizar registro de riscos e mudanças após a decisão D-01 | Guilherme | 20/11 | Concluída | Seções 11 e 13 |
| A-08 | Comunicar a decisão D-01 à PSW | Rafael | 20/11 | Concluída | Seção 9.3 |
| A-09 | Preparar o SR4 (fechamento) | Erick, Gabriel, Guilherme e Rafael | 30/11 | Concluída | Este relatório |

### 16.2 Ações para o fechamento

| ID | Ação | Responsável | Prazo | Resultado esperado / critério de conclusão | Estado |
|---|---|---|---|---|---|
| A-10 | Atualizar os documentos vivos para o estado final (plano, cronograma, planilha de valor agregado, registros de riscos, questões e mudanças) | Gabriel e Guilherme | 07/12/2026 | Nenhum documento fica sem a situação final do projeto | Em andamento |
| A-11 | Transferir cada pendência com dono e data | Guilherme | 07/12/2026 | Questão aberta tem destino (futuro, com dono e data) | Em andamento |
| A-12 | Entregar o Termo de Encerramento com campo de assinatura do patrocinador | Rafael | 07/12/2026 | Documento separado, linkando este SR4 e os documentos finais | Em andamento |
| A-13 | Confirmar com a PSW o estado final do repositório (código, manual de execução) | Rafael | 07/12/2026 | PSW ciente do que entrou e do que ficou de fora | Em andamento |
| A-14 | Regularizar MUD-03 com o patrocinador | Guilherme | 07/12/2026 | Recuperação de senha com decisão registrada | Em andamento |

---

## 17. Aprovações

**Patrocinador:** Diogo Silveira Mendonça

**Data:** __ / __ / ____

**Gerentes do Projeto:**
- Erick Martins Silva
- Gabriel Centeio Freitas
- Guilherme Andrade Taveira
- Rafael Penela Grande Ferreira

**Data:** 07 / 12 / 2026