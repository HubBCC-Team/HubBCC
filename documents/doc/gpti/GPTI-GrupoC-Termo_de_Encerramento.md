# Termo de Encerramento do Projeto — HubBCC

**Versão:** 1.0
**Data:** 07/12/2026 (limite de entrega; ideal era 30/11)
**Patrocinador:** Diogo Silveira Mendonça
**Gerentes do projeto:** Erick Martins Silva, Gabriel Centeio Freitas, Guilherme Andrade Taveira e Rafael Penela Grande Ferreira
**Equipe de desenvolvimento (PSW):** Geovanne Gomes de Souza, Marina Motta Sampaio, Mina Iura Mathias Monteiro e Samuel Trindade Sabino da Silva
**Tipo de encerramento:** término do prazo com **aceite parcial e pendências nomeadas** (não é cancelamento; ver seção 2)

> **Como ler este termo.** É um documento resumido para o patrocinador, em quatro partes: **Aceite** (seção 4), **Desempenho** (seção 6), **Lições** (seção 8) e **Arquivo** (seção 10). Os detalhes e as contas estão nos documentos linkados, em especial o [Status Report 4](GPTI-GrupoC-Status_Report_4.md), que é o status final e a fonte dos números. Todo dado aqui vem dos documentos do projeto; onde falta evidência, o texto diz que falta. Nenhum item está marcado como aceito: **o aceite é decisão do patrocinador** (seção 11).

---

## 2. Base do encerramento e critério aplicado

O Termo de Abertura diz que o projeto termina na semana 12, quando a equipe GPTI registra **o aceite do M2 ou a lista do que não passou**, e o patrocinador dá ciência. Este termo é esse registro: a lista do que passou está na seção 4 e a do que não passou, nas seções 4 e 5.

**Qual das cinco razões de encerramento se aplica.** O prazo acabou e o objetivo foi cumprido só em parte. O projeto **não está sendo cancelado** por proposta da GPTI, pelos motivos abaixo.

- A persistência, a autenticação por perfil e as APIs de oportunidades, candidaturas, ofertas, agendamentos e atividades foram **verificadas em execução** (9 de 16 pacotes).
- Os fluxos de oportunidades e de disciplinas passaram também na interface, em Chromium.
- As pendências estão listadas, com dono, e dependem de decisões que o patrocinador pode tomar (D-04 a D-07).

**Ponto a decidir pelo patrocinador (transparência).** O Termo de Abertura prevê cancelamento se a demonstração dos fluxos prioritários **não couber nas horas reservadas** e o patrocinador **não aprovar corte de escopo**. No fechamento, o planejado coube nas horas apontadas (PSW 80 × 80 h), mas só com três semanas extras de PSW. Sobraram 7,75 h sem capacidade e nenhum corte foi aprovado: MUD-04 ficou prejudicada, porque o patrocinador escolheu a extensão em D-01. Uma leitura literal poderia enquadrar o projeto nessa condição. A GPTI recomenda **encerrar com pendências**; a classificação final (encerramento com pendências ou cancelamento) é do patrocinador, em D-05 e D-06.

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
