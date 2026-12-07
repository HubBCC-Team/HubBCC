# Termo de Encerramento do Projeto — HubBCC

**Versão:** 1.0
**Data:** 07/12/2026 (limite de entrega; ideal era 30/11)
**Patrocinador:** Diogo Silveira Mendonça
**Gerentes do projeto:** Erick Martins Silva, Gabriel Centeio Freitas, Guilherme Andrade Taveira e Rafael Penela Grande Ferreira
**Equipe de desenvolvimento (PSW):** Geovanne Gomes de Souza, Marina Motta Sampaio, Mina Iura Mathias Monteiro e Samuel Trindade Sabino da Silva
**Tipo de encerramento:** término do prazo com **aceite parcial e pendências nomeadas** (não é cancelamento; ver seção 2)

> **Como ler este termo.** É um documento resumido para o patrocinador, em quatro partes: **Aceite** (seção 4), **Desempenho** (seção 6), **Lições** (seção 8) e **Arquivo** (seção 10). Os detalhes e as contas estão nos documentos linkados, em especial o [Status Report 4](GPTI-GrupoC-Status_Report_4.md), que é o status final e a fonte dos números. Todo dado aqui vem dos documentos do projeto; onde falta evidência, o texto diz que falta. Nenhum item está marcado como aceito: **o aceite é decisão do patrocinador** (seção 11).

---

## 1. Identificação e síntese

O **HubBCC** é uma plataforma para centralizar oportunidades acadêmicas, monitorias, tutorias, disciplinas e atividades complementares dos alunos do BCC. O projeto foi autorizado pelo [Termo de Abertura](GPTI-GrupoC-Termo_de_Abertura.md) (07/09/2026) com 3 meses, 8 alunos (4 de PSW e 4 de GPTI) e 5 h/semana por pessoa. Dados fictícios, sem integração institucional e sem produção.

| Item | Resultado final | Fonte |
|---|---|---|
| Pacotes verificados (de 16 medidos, grupos 1.4 e 1.5) | **9 (56%)**; 6 pendentes; 1 não demonstrado | SR4 |
| Marco 1 (frontend) | Sem aceite formal; 1.4.7 não demonstrado | SR1 a SR4 |
| Marco 2 (sistema integrado) | Execução técnica encerrada em **01/12** (+21 dias sobre 10/11), com extensão autorizada; aceite pendente | SR4 |
| Prazo | IDP 0,98 (período S8–S12: 0,95) | SR4 |
| Custo | CR **334 h = R$ 6.294,62** contra ONT 332 h (+2 h); IDC 0,97 (período: 0,93) | SR4 |
| Esforço sem executar | **7,75 h** de PSW, sem capacidade restante | SR4 |
| Reservas | Contingência (56 h) e reserva gerencial (R$ 511,86) **não usadas** | SR4 |
| Riscos | 6 materializados; 4 tratados; 2 abertos (RT02, RG08) | SR4 |

## 2. Base do encerramento e critério aplicado

O Termo de Abertura diz que o projeto termina na semana 12, quando a equipe GPTI registra **o aceite do M2 ou a lista do que não passou**, e o patrocinador dá ciência. Este termo é esse registro: a lista do que passou está na seção 4 e a do que não passou, nas seções 4 e 5.

**Qual das cinco razões de encerramento se aplica.** O prazo acabou e o objetivo foi cumprido só em parte. O projeto **não está sendo cancelado** por proposta da GPTI, pelos motivos abaixo.

- A persistência, a autenticação por perfil e as APIs de oportunidades, candidaturas, ofertas, agendamentos e atividades foram **verificadas em execução** (9 de 16 pacotes).
- Os fluxos de oportunidades e de disciplinas passaram também na interface, em Chromium.
- As pendências estão listadas, com dono, e dependem de decisões que o patrocinador pode tomar (D-04 a D-07).

**Ponto a decidir pelo patrocinador (transparência).** O Termo de Abertura prevê cancelamento se a demonstração dos fluxos prioritários **não couber nas horas reservadas** e o patrocinador **não aprovar corte de escopo**. No fechamento, o planejado coube nas horas apontadas (PSW 80 × 80 h), mas só com três semanas extras de PSW. Sobraram 7,75 h sem capacidade e nenhum corte foi aprovado: MUD-04 ficou prejudicada, porque o patrocinador escolheu a extensão em D-01. Uma leitura literal poderia enquadrar o projeto nessa condição. A GPTI recomenda **encerrar com pendências**; a classificação final (encerramento com pendências ou cancelamento) é do patrocinador, em D-05 e D-06.

## 3. Conferência do Termo de Abertura

O Termo fixou objetivos e critérios gerais de sucesso. A tabela confronta cada um com a evidência.

### 3.1 Objetivos

| # | Objetivo do Termo | Resultado | Evidência e causa |
|---|---|---|---|
| 1 | Centralizar oportunidades, apoio acadêmico, disciplinas e atividades complementares | **Parcial** | Os cinco módulos têm telas, rotas e API (SR1). Pendem 1.4.2, 1.4.3, 1.4.4, 1.4.6, 1.5.6 e 1.5.7. |
| 2 | Aluno consulta oportunidades, candidata-se e acompanha candidaturas | **Parcial** | 1.4.1 e 1.5.2 verificados. 1.4.2 pendente: o botão "Candidatar-se" continua aparecendo para quem já se candidatou (Q-02). |
| 3 | Aluno encontra ofertas, agenda e avalia atendimentos | **Parcial** | APIs 1.5.3 e 1.5.4 verificadas. A interface 1.4.3 está pendente (Q-03 e Q-04). **Avaliação e cancelamento de atendimento (1.6.3) não têm evidência de demonstração.** |
| 4 | Aluno registra atividade com comprovante e consulta o total de horas | **Parcial** | Comprovante e horas salvos (1.5.5 verificado). O total **não atende** a regra 8: a categoria soma horas "Em análise" (14 h para 10 h aprovadas) e não há fluxo de aprovação (Q-01; 1.5.7 e 1.4.4 pendentes). |
| 5 | Administrador mantém o cadastro de disciplinas | **Atendido com ressalvas** | Interface 1.4.5 verificada em Chromium. Ressalvas: o campo Período não é salvo, e a API 1.5.6 deixa o aluno consultar uma disciplina (200), em desacordo com o critério. |
| 6 | Entregar a AV1 na semana 8 e o encerramento com lições na semana 12 | **Atendido, com encerramento no prazo-limite** | Termo, Business Case e Plano existem com data (07/09, 07/09 e 21/09; dicionário em 14/09). O encerramento é entregue em 07/12, e não em 30/11. |

### 3.2 Critérios gerais de sucesso

| Critério | Resultado | Evidência |
|---|---|---|
| O sistema demonstra consulta, candidatura, apoio, agendamento, disciplinas e atividades | **Parcial** | Ver 3.1. |
| Dados validados e acessados pelo backend; frontend não conecta ao banco | **Atendido** | Validações 400 e 403 e rota sem token 401 verificadas na API (1.5.1, 1.5.3 e 1.5.8). |
| Entrega final troca o mock pela API Express/PostgreSQL | **Atendido** | A API Express substituiu o simulador e a persistência em PostgreSQL (via Prisma) foi verificada (D13.5; 1.5.9: dados continuam após reiniciar a API). |
| Aceite de cada pacote conforme o dicionário | **Não integral** | 9 de 16 verificados. |
| Êxito por marcos, fluxos priorizados, aceite interno da GPTI e aprendizado documentado | **Parcial** | Marcos sem aceite formal; aceite interno da GPTI feito em status reports (SR1 a SR4); aprendizado na seção 8. |

**Valor de negócio.** O Business Case afirma que os objetivos só se realizam plenamente em implantação futura. Os indicadores de sucesso dele (uso, adesão, satisfação) **não podem ser medidos neste projeto**, porque não há produção nem dados reais. O estado futuro foi entregue como protótipo acadêmico.

## 4. Aceite: o que passou e o que ficou pendente

**Regra desta seção.** "Verificado" significa que o critério do dicionário foi executado na versão auditada (`2160327`, 07/12/2026), em cópia isolada com PostgreSQL local. Assistir à demonstração não conta como verificação. A GPTI **recomenda**; quem aceita é o patrocinador. Fonte: [SR4](GPTI-GrupoC-Status_Report_4.md).

### 4.1 Pacotes do Marco 1 (1.4) e do Marco 2 (1.5)

| Pacote | Entrega | Critério (dicionário) | Resultado | Pendência ou ressalva |
|---|---|---|---|---|
| 1.4.1 | Interface de oportunidades | Criar, consultar, editar e encerrar | **Verificado** | — |
| 1.4.2 | Interface de candidaturas | Aluno se candida e consulta status | Pendente | Q-02: botão "Candidatar-se" persiste |
| 1.4.3 | Interface de apoio acadêmico | Criar oferta, consultar, filtrar e agendar | Pendente | Q-03: "Criar oferta" visível ao aluno. Q-04: monitor agenda para si |
| 1.4.4 | Interface de atividades | Registrar com comprovante e consultar horas | Pendente | Q-01: regra de contagem. Teste Playwright interrompido (Q-13) |
| 1.4.5 | Interface de disciplinas (admin) | Cadastrar, consultar, alterar e excluir | **Verificado** | Campo Período não persiste (API não o inclui) |
| 1.4.6 | Fluxo integrado do M1 | 1.4.1 a 1.4.5 funcionam em conjunto | Pendente | Depende de 1.4.3 e 1.4.4 |
| 1.4.7 | Demonstração do M1 | A demonstração da semana 8 executa o roteiro | **Não demonstrado** | Sem registro da demonstração (SR1 a SR4) |
| 1.5.1 | API de oportunidades | CRUD persiste e rejeita sem data de encerramento | **Verificado** | — |
| 1.5.2 | API de candidaturas | Candidatura registrada e visível ao aluno | **Verificado** | — |
| 1.5.3 | API de apoio acadêmico | Oferta sem disciplina ou horário não é gravada | **Verificado** | — |
| 1.5.4 | API de agendamento | Agendamento confirmado para aluno e monitor | **Verificado** | — |
| 1.5.5 | API de atividades | Atividade salva com comprovante e horas | **Verificado** | — |
| 1.5.6 | API de disciplinas | CRUD restrito ao administrador | Pendente | `GET /disciplinas/:id` retorna 200 ao aluno. O caso de uso "Filtrar disciplina" do aluno usa essa API |
| 1.5.7 | Cálculo de horas | Total exibido corretamente | Pendente | Q-01: soma horas "Em análise" |
| 1.5.8 | Autenticação e perfis | Rota protegida recusa sem usuário e diferencia perfis | **Verificado** | — |
| 1.5.9 | Persistência | Dados continuam após reiniciar a API | **Verificado** | — |

**Totais:** 9 verificados, 6 pendentes (1.4.2, 1.4.3, 1.4.4, 1.4.6, 1.5.6, 1.5.7), 1 não demonstrado (1.4.7).

**Requisitos (matriz de rastreabilidade do Plano).**

| Requisito | Situação | Pacotes |
|---|---|---|
| REQ-01 Centralizar oportunidades | Atendido | 1.4.1 e 1.5.1 |
| REQ-02 Candidatura e acompanhamento | Atendido com ressalva (Q-02) | 1.5.2 verificado; 1.4.2 pendente |
| REQ-03 Ofertar monitorias e tutorias | Parcial | 1.5.3 verificado; 1.4.3 pendente |
| REQ-04 Agendar atendimentos | Parcial | 1.5.4 verificado; 1.4.3 pendente |
| REQ-05 Registrar atividades | Parcial | 1.5.5 verificado; 1.4.4 pendente |
| REQ-06 Consultar total de horas | **Não atendido** | 1.4.4 e 1.5.7 pendentes (Q-01) |
| REQ-07 Perfis de acesso | Parcial | 1.5.8 verificado; Q-03 e Q-04 abertas na interface |
| REQ-08 Demonstrar sem sistemas reais | Atendido | Dados fictícios (SR1) |
| REQ-09 Cadastro de disciplinas | Parcial | 1.4.5 verificado; 1.5.6 pendente |

### 4.2 Pacotes do Marco 2 (1.6) e da Verificação (1.7)

Os status reports mediram só 1.4 e 1.5, para manter os números comparáveis. O SR4 deixou 1.6 e 1.7 para este termo. A classificação abaixo usa **somente** os fatos do SR4; onde ele não traz evidência, o pacote fica "sem evidência".

| Pacote | Critério (dicionário) | Situação | Base |
|---|---|---|---|
| 1.6.1 Frontend na API Express | Fluxos do M1 executam contra Express | **Parcial** | 1.4.1 e 1.4.5 passaram em Chromium com API Express; os demais fluxos de interface seguem pendentes |
| 1.6.2 Fluxos persistidos | Candidatura, agendamento e disciplina sobrevivem a novo acesso | **Parcial** | 1.5.9 verificou oportunidade, agendamento, disciplina e atividade após reinício; candidatura não consta do teste de reinício |
| 1.6.3 Regras demonstradas | Avaliação, cancelamento e registro de realização funcionam | **Sem evidência** | O SR4 não verificou essas regras |
| 1.6.4 Erros dos fluxos prioritários | Vaga esgotada, comprovante inválido e acesso indevido dão mensagem | **Parcial** | Acesso indevido (401 e 403) e validações 400 verificados; vaga esgotada e comprovante inválido sem evidência |
| 1.6.5 Demonstração final | A semana 12 executa o roteiro de 1.6.1 a 1.6.4 ou registra o que falhou | **Não demonstrado** | Teste Playwright interrompido (Q-13); este termo registra o que falhou |
| 1.7.1 Testes dos fluxos prioritários | Resultado passado ou falho para cada fluxo | **Parcial** | Suíte Chromium: 1 teste passou e 1 foi interrompido (Q-13). Cenários extras de 1.4.1 e 1.4.5 passaram |
| 1.7.2 Testes das regras de negócio | Cancelamento, avaliação, limites de horas e perfil | **Sem evidência** | Não consta no SR4 |
| 1.7.3 Defeitos tratados | Corrigido ou listado como limitação | **Atendido por este termo** | Defeitos abertos listados na seção 5 como limitação |
| 1.7.4 Instruções de execução | Outro aluno sobe o sistema só com o texto do repositório | **Verificado, com ressalva** | O README do repositório (seção 4) traz o passo a passo completo: pré-requisitos, `.env`, migrations, backend e frontend. A GPTI subiu o sistema só com esse texto nas verificações do SR1 e do SR4. Ressalva: as contas de monitor e administrador não são criadas pelas migrations e dependem de a equipe prepará-las (README, seção 5); sem elas, quem segue o texto só testa o perfil de aluno |
| 1.7.5 Encerramento e lições | Termo diz o que foi aceito, o que ficou de fora e o que não repetir | **Atendido por este termo** | Seções 4 a 8 |
| 1.7.6 Pendências institucionais | Lista separa integração, validação institucional e produção como trabalho futuro | **Atendido por este termo** | Seção 9.1 |

Os pacotes dos grupos 1.1 a 1.3 não foram verificados um a um nos status reports. Aparecem como insumo de gestão e de base técnica, sem resultado individual.

### 4.3 Estado dos marcos e recomendação da GPTI

| Marco | Planejado | Real | Estado |
|---|---|---|---|
| M1 — Frontend | GPTI 05/10; PSW 06/10 | Entregue e verificado no SR1 (status de 06/10); **sem demonstração registrada** e **sem aceite formal** | 2 pacotes verificados, 4 pendentes e 1 não demonstrado |
| M2 — Sistema integrado | PSW 10/11; aceite GPTI 30/11 | Execução técnica até 01/12; verificação da GPTI em 07/12 | Aceite pendente (D-05) |

- **M1 (D-04):** a GPTI recomenda **tratar junto com o M2** (opção C do SR4), porque 1.4.6 depende das mesmas pendências.
- **M2 (D-05):** a GPTI recomenda **aceite parcial, listando o que ficou de fora** (opção B do SR4). **Não recomenda** aceite contra o dicionário original, pois há 6 pacotes pendentes e 1 não demonstrado.
- **Esclarecimento sobre o "escopo revisado".** O SR4 chama a opção B de "escopo revisado (MUD-07)". A MUD-07 estendeu o prazo da PSW e **não removeu escopo** ("sem corte"). Portanto, aqui, "aceite parcial" significa: dicionário original, menos os itens da seção 5, listados como limitação. Nenhum pacote foi retirado do escopo por mudança aprovada.

## 6. Desempenho final por área

**Cálculos e fontes:** [SR4](GPTI-GrupoC-Status_Report_4.md) (data-base 07/12/2026). Horas-pessoa; taxa-sombra R$ 18,8461538/h; regra de crédito: 100% concluída e verificada, 50/50 em andamento com entrega parcial, 0% não iniciada.

### 6.1 Prazo, custo e valor agregado

| Medida | Fórmula | Substituição | Resultado |
|---|---|---|---|
| VP — valor planejado | S1–S7 (188 h) + S8–S12 (144 h) | 188 + 144 | **332 h** |
| VA — valor agregado | 188 h + 136,25 h | 188 + 136,25 | **324,25 h** (R$ 6.110,87) |
| CR — custo real | 188 h + 146 h | 188 + 146 | **334 h** (R$ 6.294,62) |
| ONT — orçamento no término | 188 h PSW + 144 h GPTI | — | **332 h** (R$ 6.256,92) |
| VPr | VA − VP | 324,25 − 332 | **−7,75 h** |
| VC | VA − CR | 324,25 − 334 | **−9,75 h** |
| IDP | VA ÷ VP | 324,25 ÷ 332 | **0,98** |
| IDC | VA ÷ CR | 324,25 ÷ 334 | **0,97** |
| IDP / IDC do período S8–S12 | VA ÷ VP e VA ÷ CR do período | 136,25 ÷ 144 e 136,25 ÷ 146 | **0,95 / 0,93** |
| ENT | CR + (ONT − VA) | 334 + (332 − 324,25) | **341,75 h** (R$ 6.440,67) |
| EPT | ENT − CR | 341,75 − 334 | **7,75 h** |
| VNT | ONT − ENT | 332 − 341,75 | **−9,75 h** |

**Leitura.** O CR ficou 2 h (0,6%) acima do ONT e dentro do limite de 10% do Plano. O CR de 334 h também ficou abaixo da linha de base de custos com contingência (388 h, R$ 7.312,31). O IDP de 0,98 é **alto porque o VP é cumulativo e as 54 h foram executadas nas semanas extras**; ele não mostra o atraso de 21 dias. No calendário original, o IDP era 0,83 em 16/11 (SR3). O IDC do período (0,93) é o índice mais baixo.

**Causa do desvio de custo (SR4):** 2 h a mais em G09 (18 h contra 16 h) e 7,75 h de PSW apontadas em D16.2 e D19 sem crédito pleno de VA (entrega parcial, sem teste completo).

**Limite da medição.** As horas de S1 a S7 foram **reconstituídas como o planejado** (VP = VA = CR = 188 h); a medição real começou na S8 (06/10). Portanto, só o período S8–S12 é medido de fato: 146 h gastas contra 144 h planejadas (+1,4%).

### 6.2 Posição por área

| Área | Resultado | Deu certo (e por quê) | Não deu (e causa) |
|---|---|---|---|
| **Escopo** | 9 de 16 verificados (56%); 6 pendentes; 1 não demonstrado | APIs, persistência e perfis verificados em execução; critério observável no dicionário permitiu conferir pacote a pacote | Q-01 a Q-04 ficaram sem decisão e a verificação final não coube nas horas (SR4) |
| **Prazo** | M2 em 01/12, +21 dias sobre 10/11; IDP 0,98 | Extensão de 3 semanas executou as 54 h paradas | D13.5 só começou em 19/11 (planejada para 13/10) e deixou D16 a D19 para as semanas extras |
| **Custo** | CR 334 h × ONT 332 h; R$ 6.294,62 | Extensão sem acréscimo ao ONT; reservas intactas | G09 em 18 h contra 16 h; 7,75 h de PSW sem crédito de VA |
| **Qualidade** | Defeitos e limitações abertos: Q-01 a Q-04, 1.4.5 (Período), 1.5.6 e Q-13 | Verificação executando o software, e não só assistindo; achou defeitos reais (SR1 e SR4) | Testes de integração ficaram para o fim e não fecharam. **Sem verificação independente do patrocinador** |
| **Recursos** | PSW 80 × 80 h; GPTI 66 × 64 h; capacidade restante 0 h | O planejado coube em horas | Não coube no calendário original; PSW sem capacidade após 10/11 |
| **Comunicações** | Alinhamento GPTI–PSW e envio dos SR ao patrocinador executados | SR1 a SR4 enviados com decisões e prazos; D-01 a D-03 decididas pelo patrocinador | Os documentos consultados **não anexam evidência** das reuniões semanais com o patrocinador (ata ou transcrição); ver 6.3 |
| **Riscos** | 6 materializados; 4 tratados; 2 abertos; reserva consumida 0 h | Respostas de RG02, RG05, RG06 e RG07 executadas e registradas | RT02 e RG08 seguem abertos; vários riscos só foram nomeados quando já tinham ocorrido (RG06, RG07, RG08) |
| **Partes interessadas** | GPTI 4 de 4 commitam desde o SR3; PSW 4 de 4 trabalharam as semanas extras | Patrocinador decidiu a extensão a tempo (D-01) | Commits da GPTI concentrados em Erick até o SR2 (Q-12) |

### 6.3 Comunicações e engajamento — o que a evidência cobre

**Plano de engajamento contra o que se registrou:**

| Parte | Ação planejada | Evidência nos documentos | Lacuna |
|---|---|---|---|
| Patrocinador | Receber demonstrações e decidir | SR1 a SR4 enviados; D-01, D-02 e D-03 decididas; MUD-05 e MUD-07 aprovadas | Aceites de M1 e M2 pendentes; demonstração do M1 sem registro |
| Equipe GPTI | Reunião semanal com o patrocinador; status | SR1 a SR4; commits de todos desde o SR3; Presença nas aulas de GPTI | — |
| Equipe PSW | Reunião semanal com o patrocinador; revisão | Alinhamento de escopo e capacidade; D-01 comunicada (A-08); horas retroativas apontadas (A-05); Presença nas aulas de PSW | — |
| Áreas administrativas e TI | Sem contato operacional | Coerente com o plano | — |

**Horas por pessoa (SR4):** Marina, Geovanne, Mina e Samuel, 20 h apontadas contra 20 h planejadas cada; Erick, Gabriel, Guilherme e Rafael, 36,5 h contra 36 h cada. O SR4 reporta o engajamento de forma agregada; o enquadramento individual não consta nos documentos consultados.