# Termo de Encerramento do Projeto — HubBCC

**Versão:** 1.0
**Data:** 07/12/2026 (limite de entrega; ideal era 30/11)
**Patrocinador:** Diogo Silveira Mendonça
**Gerentes do projeto:** Erick Martins Silva, Gabriel Centeio Freitas, Guilherme Andrade Taveira e Rafael Penela Grande Ferreira
**Equipe de desenvolvimento (PSW):** Geovanne Gomes de Souza, Marina Motta Sampaio, Mina Iura Mathias Monteiro e Samuel Trindade Sabino da Silva
**Tipo de encerramento:** término do prazo com **aceite parcial e pendências nomeadas** (não é cancelamento; ver seção 2)

> **Como ler este termo.** É um documento resumido para o patrocinador, em quatro partes: **Aceite** (seção 4), **Desempenho** (seção 6), **Lições** (seção 8) e **Arquivo** (seção 10). Os detalhes e as contas estão nos documentos linkados, em especial o [Status Report 4](GPTI-GrupoC-Status_Report_4.md), que é o status final e a fonte dos números. Todo dado aqui vem dos documentos do projeto; onde falta evidência, o texto diz que falta. Nenhum item está marcado como aceito: **o aceite é decisão do patrocinador** (seção 11).

## Sumário

1. Identificação e síntese
2. Base do encerramento e critério aplicado
3. Conferência do Termo de Abertura (objetivos e critérios de sucesso)
4. Aceite: o que passou e o que ficou pendente
5. Pendências com dono e data
6. Desempenho final por área
7. Mudanças, questões e riscos no fechamento
8. Lições aprendidas
9. Transição, recursos, fornecedores e fechamento administrativo
10. Arquivo: onde estão os documentos
11. Decisões do patrocinador e assinaturas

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

## 5. Pendências com dono e data

Questão aberta não se arquiva como feita. Cada item abaixo é **trabalho futuro**, fora das horas deste projeto. O SR4 registra o dono de cada item e diz que a **data é pactuada com o patrocinador**. Por isso a coluna de data está em branco para o patrocinador preencher; **nenhuma data foi inventada**.

| ID | Pendência, em uma frase | Pacotes | Dono | Esforço conhecido | Data (patrocinador) |
|---|---|---|---|---|---|
| Q-01 | Decidir se o total de horas conta só as aprovadas e quem aprova (MUD-01 e MUD-02) | 1.4.4, 1.5.7 | Samuel | 1,75 h (D16.2) | __/__/____ |
| Q-02 | Botão "Candidatar-se" some, desabilita ou muda quando já houve candidatura | 1.4.2 | Marina | sem estimativa | __/__/____ |
| Q-03 | Botão "Criar oferta" oculto ou desabilitado para aluno | 1.4.3 | Mina | sem estimativa | __/__/____ |
| Q-04 | Monitor pode ou não agendar para si; alinhar API e interface | 1.4.3, 1.5.8 | Mina | sem estimativa | __/__/____ |
| 1.4.5 | Campo Período não é salvo pela API de disciplinas | 1.4.5 | Samuel | sem estimativa | __/__/____ |
| 1.5.6 | Aluno consulta `GET /disciplinas/:id`. Decidir: restringir ao admin ou ajustar o critério, já que "Filtrar disciplina" é caso de uso do aluno | 1.5.6 | Samuel | sem estimativa | __/__/____ |
| Q-13 | Concluir integração e testes do M2 e o teste Playwright de atividades | 1.4.6, 1.6.5, 1.7.1 | Geovanne (1.7.1: Marina) | 7,75 h no total (D19.1 2,75 h Marina; D19.2 1 h Geovanne; D19.3 1,5 h Mina; D19.4 0,75 h Samuel) | __/__/____ |
| Q-08 | Demonstração do M1 e ressalvas do SR1 | 1.4.6, 1.4.7 | Geovanne (1.4.7: Gabriel) | sem estimativa | __/__/____ |
| 1.7.4 | Documentar como criar as contas de monitor e administrador na base de demonstração (hoje o README diz que a equipe as disponibiliza) | 1.7.4 | Samuel | sem estimativa | __/__/____ |

**Soma do esforço conhecido de PSW:** 7,75 h (D16.2 1,75 + D19.1 2,75 + D19.2 1 + D19.3 1,5 + D19.4 0,75). Q-02, Q-03, Q-04, 1.4.5, 1.5.6 e 1.7.4 não têm horas estimadas nos documentos.

**Mudanças a regularizar antes da assinatura:**

| Mudança | Situação | Dono | Ação |
|---|---|---|---|
| MUD-03 — recuperação de senha, fora da EAP | Pendente | Guilherme (A-14) | Decisão registrada pelo patrocinador (incluir ao escopo ou retirar) |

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

## 7. Mudanças, questões e riscos no fechamento

### 7.1 Mudanças (registro final)

| ID | Mudança | Decisão | Efeito |
|---|---|---|---|
| MUD-01 | Regra de horas só com aprovadas | Pendente | Vai ao trabalho futuro (Q-01) |
| MUD-02 | Fluxo de aprovação de horas | Pendente | Vai ao trabalho futuro (Q-01) |
| MUD-03 | Recuperação de senha (fora da EAP) | Pendente | **A regularizar antes da assinatura** (A-14) |
| MUD-04 | Corte de escopo do M2 (54 h) | Não aplicada | Prejudicada por D-01 |
| MUD-05 | Adiantamento do G10 em 1 semana | **Aprovada** | VP do G10 entrou no corte do SR3 |
| MUD-06 | Replanejamento do M2 sem extensão | Não aplicada | Prejudicada por D-01 |
| MUD-07 | Extensão da capacidade PSW por 3 semanas, sem corte | **Aprovada** (D-01) | Prazo da PSW de 10/11 para 01/12; ONT inalterado |


### 7.2 Riscos (registro final)

| ID | Risco | Situação final | Resposta e desfecho |
|---|---|---|---|
| RT02 | Defeitos em regras de negócio | **Materializado, aberto** | Q-01 a Q-04 e Q-13 sem fechamento; transferido ao trabalho futuro |
| RT03 | Contratos divergentes frontend–API | Encerrado (não ocorreu) | Frontend ligado às rotas; respostas conferidas em 07/12 |
| RT04 | Falha de persistência | Encerrado (não ocorreu) | Teste de reinício da API passou |
| RG02 | Indisponibilidade de aluno | Materializado e tratado | Extensão de 54 h (D-01) |
| RG03 | Escopo fora da EAP | Controlado | MUD-03 pendente de decisão |
| RG05 | Decisão de marco atrasa | Materializado e tratado | D-01 escalada com prazo 19/11 e decidida |
| RG06 | Déficit de capacidade PSW até o M2 | Materializado e tratado | 54 h executadas; restam 7,75 h |
| RG07 | Atraso em cascata de D13.5 sobre D16–D19 | Materializado e tratado | D13.5 concluída em 30/11; D19 parcial |
| RG08 | Verificação final incompleta | **Materializado, aberto** | 7,75 h sem capacidade; transferido ao trabalho futuro |
| RT01 | Aprendizagem em React, Express e banco de dados | Encerrado (não ocorreu como impedimento) | A equipe aprendeu as tecnologias |
| RT05 | Código de IA não explicável | Encerrado (não ocorreu) | — |
| RG01 | Regras mudam após S4 | Encerrado (não ocorreu) | Nenhuma mudança de regras registrada após a S4 |
| RG04 | Artefato da AV1 rejeitado | Encerrado (não ocorreu) | A AV1 foi aceita |

**Reservas.** A contingência (56 h) e a reserva gerencial (R$ 511,86) não foram usadas. As 54 h da extensão já estavam dentro do ONT.

## 8. Lições aprendidas

### 8.1 O que não deu certo e o que muda

| # | Fato (com data) | Causa | O que foi feito | O que muda no próximo projeto |
|---|---|---|---|---|
| L1 | A migração de persistência (D13.5), prevista para 13/10, estava "não iniciada" no SR2 (02/11) e no SR3 (16/11); começou em 19/11 | Causa imediata: a decisão D-01 só saiu em 19/11, e D13.5 trava D14 a D19 no caminho crítico. | Extensão de 54 h; D13.5 priorizada e concluída em 30/11 | Atividade crítica sem início na janela prevista vira questão **na semana seguinte**, com opções de decisão, e não só no relatório seguinte |
| L2 | Q-01 a Q-04, abertas no SR1 (06/10), seguiam abertas em 07/12; o prazo proposto era 15/10 | No SR1 os prazos eram "propostas para pactuação, não compromissos assumidos" pela PSW (SR1) | A-03 do SR3 (fechar até 19/11) não foi concluída | Questão nasce com dono **e data pactuados** com quem executa; sem pactuação não vale como prazo |
| L3 | Testes de integração (D19) e Playwright não fecharam; restam 7,75 h (SR4, 07/12) | Os testes ficaram para o fim do cronograma (SR4) | Pendência transferida ao trabalho futuro (Q-13) | Testar a cada incremento, com critério de pronto acordado, e não só no último elo do caminho crítico |
| L4 | A medição de horas só começou na S8 (06/10); S1 a S7 foram reconstituídas como o planejado | O apontamento por aluno e atividade foi combinado depois do SR1 (instrução do SR1) | Apontamento individual da S8 em diante; retroativo de S11–S12 autorizado (D-03) | Combinar o apontamento por aluno e atividade **na semana 1**; o CR de antes da medição não é dado real |
| L5 | Commits da GPTI ficaram concentrados em Erick até o SR2 (Q-12) | Erick era o responsável por commitar | A-06: todos commitam desde o SR3, cumprida | Autoria distribuída desde o primeiro documento, para a evidência de cada pessoa existir desde o início |

### 8.2 O que deu certo e pode ser repetido

| # | Fato (com data) | Causa do sucesso | Uso |
|---|---|---|---|
| L7 | Em 16/11 o SR3 pediu a decisão D-01 até 19/11, com opções, efeito em horas, prazo e custo; o patrocinador decidiu a extensão e D13.5 começou no mesmo dia | A decisão veio com opções, efeito em horas e prazo, e com data limite | Repetir o formato de pedido de decisão (opções, efeito em horas, prazo e custo, data limite) |
| L8 | As 54 h estenderam o prazo da PSW em 21 dias com custo adicional zero ao ONT; as reservas ficaram intactas | A estimativa de capacidade do Plano já continha essas horas; o problema foi o calendário, não o esforço | Estimativa que se mostrou real: 146 h gastas contra 144 h planejadas em S8–S12 (+1,4%). Reaproveitar a técnica bottom-up e o nivelamento do Plano |
| L9 | A verificação executando o software, com o manual do repositório e o critério do dicionário, achou defeitos que a demonstração não mostraria (SR1, 06/10; SR4, 07/12) | Critério observável por pacote no dicionário da EAP | Manter critério observável por pacote e verificar executando |
| L10 | A regra de crédito de valor agregado (100% / 50/50 / 0%) foi mantida do SR3 ao SR4 e tornou os índices comparáveis | Regra escrita no relatório e não alterada | Reaproveitar a regra e o modelo de tabela de VA dos SR2 a SR4 |

### 8.3 Onde a lição fica guardada

As lições ficam neste próprio documento, que é arquivado conforme a seção 10.

## 9. Transição, recursos, fornecedores e fechamento administrativo

### 9.1 Transição para a operação

O HubBCC **não vai para produção**. O Termo de Abertura exclui implantação real, dados reais, integração com autenticação institucional e operação. A transição é a **passagem do protótipo acadêmico e da documentação** a quem vier a evoluí-lo:

| Item | Situação |
|---|---|
| Quem opera o sistema | **Não designado.** Operação está fora do escopo do projeto |
| Quem atende chamados | **Não designado.** Mesma razão |
| O que passa | Repositório com código, README com as instruções de execução (1.7.4) e documentação de gestão (seção 10) |
| Trabalho futuro de responsabilidade institucional (1.7.6) | Integração com autenticação institucional e sistema acadêmico real; validação das regras com as áreas administrativas (hoje são hipóteses); revisão de segurança, privacidade, acessibilidade, infraestrutura e operação; aprovação institucional; uso de dados reais |

Fontes: Termo de Abertura; Business Case; Plano.

### 9.2 Recursos, fornecedores e acordos

- **Equipe.** Os 8 alunos têm 0 h restantes de capacidade e são liberados com a **ciência do patrocinador** (D-07). Horas após o aceite saem do projeto. Quem tem pendência nomeada na seção 5 a trata como trabalho futuro, não como hora deste projeto.
- **Material, sala e equipamento.** Nenhum recurso físico consta nos documentos do projeto.
- **Fornecedores e acordos.** Nenhum. O projeto não teve contratação de terceiros, e o Termo exclui infraestrutura, licenças e terceiros. **Não há contrato a encerrar.**
- **Pagamentos.** Nenhum desembolso. Os alunos não foram remunerados; R$ 6.294,62 é custo simulado (taxa-sombra), com desembolso efetivo de R$ 0,00.

### 9.3 Fechamento administrativo (documentos vivos)

| Item | Situação em 07/12 (SR4) |
|---|---|
| Plano, cronograma e planilha de valor agregado na situação final | **Atualizado** (A-10; Gabriel e Guilherme) |
| Registros de riscos, questões e mudanças na situação final | **Atualizado** (A-10); riscos classificados em 7.2 |
| Cada pendência com dono e destino | **Atualizado** (A-11; Guilherme); datas em branco, a pactuar com o patrocinador (D-06) |
| Estado final do repositório confirmado com a PSW | **Confirmado** (A-13; Rafael) |
| MUD-03 com decisão registrada | **Em andamento** (A-14; Guilherme) |
| Este termo, com campo de assinatura | Entregue (A-12; Rafael) |

**Valores de referência usados neste termo (Plano v1.1, 21/09/2026):** ONT de 332 h (188 h PSW + 144 h GPTI) = R$ 6.256,92; contingência de 56 h; linha de base de custos de 388 h = R$ 7.312,31; reserva gerencial de 7% = R$ 511,86; orçamento total simulado de R$ 7.824,17; taxa-sombra de R$ 18,8461538/h.

## 10. Arquivo: onde estão os documentos

A próxima equipe deve achar tudo isto sem perguntar a ninguém. Os documentos de gestão estão no repositório do projeto.

| Documento | Versão e data | Link |
|---|---|---|
| Termo de Abertura | v1.0, 07/09/2026 | [GPTI-GrupoC-Termo_de_Abertura.md](documents/doc/gpti/GPTI-GrupoC-Termo_de_Abertura.md) |
| Business Case | v1.0, 07/09/2026 | [GPTI-GrupoC-Business_Case.md](documents/doc/gpti/GPTI-GrupoC-Business_Case.md) |
| Plano de Projeto (linha de base de escopo, prazo e custo) | v1.1, 21/09/2026 | [GPTI-GrupoC-Plano_de_Projeto.md](documents/doc/gpti/GPTI-GrupoC-Plano_de_Projeto.md) |
| Dicionário da EAP | v1.0, 14/09/2026 | [GPTI-GrupoC-Dicionario_EAP.md](documents/doc/gpti/GPTI-GrupoC-Dicionario_EAP.md) |
| Status Report 1 (escopo do M1) | status de 06/10/2026 | [GPTI-GrupoC-Status_Report_1.md](documents/doc/gpti/GPTI-GrupoC-Status_Report_1.md) |
| Status Report 2 (prazo, custo, recursos) | status de 02/11/2026 | [GPTI-GrupoC-Status_Report_2.md](documents/doc/gpti/GPTI-GrupoC-Status_Report_2.md) |
| Status Report 3 (partes interessadas, comunicação, riscos) | status de 16/11/2026 | [GPTI-GrupoC-Status_Report_3.md](documents/doc/gpti/GPTI-GrupoC-Status_Report_3.md) |
| Status Report 4 | status de 07/12/2026 | [GPTI-GrupoC-Status_Report_4.md](documents/doc/gpti/GPTI-GrupoC-Status_Report_4.md) |
| Prototipagem — Semana 04 (PSW) | entrega 29/09/2026 | [01-prototipagem.md](documents/doc/initial-prototyping/01-prototipagem.md) |
| Refinamento da prototipagem — Semana 5 (PSW) | entrega 29/09/2026 | [02-refinamento-prototipagem.md](documents/doc/diagrams-and-matrices/02-refinamento-prototipagem.md) |
| Código-fonte (PSW), versão auditada | commit `2160327`, 07/12/2026 | [Repositório HubBCC](https://github.com/HubBCC-Team/HubBCC) |
| README do repositório (instruções de execução, arquitetura, situação dos testes) | Versão da raiz do repositório | [README.md](README.md) |
| Manual (instalação, perfis e utilização) | Documentação da PSW | [manual.md](documents/doc/manual.md) |
| Boas práticas (arquitetura e convenções) | Documentação da PSW | [boasPraticas.md](documents/doc/boasPraticas.md) |
| Registros de riscos, questões e mudanças | Em cada status report | [SR4](documents/doc/gpti/GPTI-GrupoC-Status_Report_4.md) |
| Lições aprendidas | Seção 8 deste termo | Este documento |

Os registros de riscos, questões e mudanças estão **dentro dos status reports**; os documentos consultados não mostram arquivos separados para eles.

## 11. Decisões do patrocinador e assinaturas

### 11.1 Decisões pedidas (SR4)

Marque uma opção por decisão. A coluna "Efeito" vem do SR4.

| ID | Decisão | Opções | Efeito | Recomendação da GPTI | Decisão do patrocinador |
|---|---|---|---|---|---|
| D-04 | Aceite do M1 (pendente desde o SR1) | A: aceitar com ressalvas (1.4.2, 1.4.3, 1.4.4); B: recusar; C: tratar com o M2 | 0 h, R$ 0 | **C** | [ ] A  [ ] B  [ ] C |
| D-05 | Aceite do M2 | A: contra o dicionário original; B: parcial, com a lista da seção 5; C: não aceitar | A e B: 0 h. C: no mínimo +7,75 h (R$ 146,06), **sem capacidade** | **B** (A é inviável) | [ ] A  [ ] B  [ ] C |
| D-06 | Destino das pendências (seção 5) | A: trabalho futuro, com dono e data; B: executar agora com horas extras | A: 0 h. B: no mínimo +7,75 h, sem estimativa para Q-01 a Q-04 | **A**, com as datas da seção 5 | [ ] A  [ ] B |
| D-07 | Ciência do encerramento para liberar a equipe e arquivar | A: dar ciência e arquivar; B: manter aberto | 0 h, R$ 0 | **A**, depois de D-05 e D-06 | [ ] A  [ ] B |

Decisão adicional necessária para fechar o registro: **MUD-03** (recuperação de senha).

### 11.2 Assinaturas

**Aceite parcial.** Este termo lista o que passou (seção 4) e o que ficou pendente (seções 4 e 5). Assinatura sem pendência listada não encerra o projeto; a lista está completa até onde os documentos permitem.

**Gerentes do projeto (autoria deste termo):**

| Nome | Assinatura | Data |
|---|---|---|
| Erick Martins Silva | Erick Martins Silva | 07 / 12 / 2026 |
| Gabriel Centeio Freitas | Gabriel Centeio Freitas | 07 / 12 / 2026 |
| Guilherme Andrade Taveira | Guilherme Andrade Taveira | 07 / 12 / 2026 |
| Rafael Penela Grande Ferreira | Rafael Penela Grande Ferreira | 07 / 12 / 2026 |

**Equipe PSW (confirma o estado final do código e a lista de pendências técnicas):**

| Nome | Assinatura | Data |
|---|---|---|
| Geovanne Gomes de Souza | ______________________ | __ / __ / ____ |
| Marina Motta Sampaio | ______________________ | __ / __ / ____ |
| Mina Iura Mathias Monteiro | ______________________ | __ / __ / ____ |
| Samuel Trindade Sabino da Silva | ______________________ | __ / __ / ____ |

**Patrocinador — ciência do encerramento.** Com a assinatura abaixo, o projeto é considerado **encerrado**, a equipe é liberada e a documentação, arquivada, conforme as decisões D-04 a D-07 marcadas na seção 11.1.

**Assinar aqui para encerrar o projeto:**

Diogo Silveira Mendonça (patrocinador)

Assinatura: ______________________________________

Data: __ / __ / ____