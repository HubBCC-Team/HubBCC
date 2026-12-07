# Status Report 4 — HubBCC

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