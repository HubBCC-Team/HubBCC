# AV2 de GPTI

Repositório: https://github.com/HubBCC-Team/HubBCC, branch `chore/docs-gpti`.

A nota abaixo soma os três relatórios e o termo de encerramento. A nota é do grupo. Os arquivos estão na branch `chore/docs-gpti`. O termo entrou nessa branch em 07/12, às 18:18.

| Aluno | Nota |
| --- | ---: |
| Erick Martins Silva | 82/100 |
| Gabriel Centeio Freitas | 82/100 |
| Guilherme Andrade Taveira | 82/100 |
| Rafael Penela Grande Ferreira | 82/100 |

| Relatório | Arquivo | Nota |
| --- | --- | ---: |
| Status Report 1 | `documents/doc/gpti/GPTI-GrupoC-Status_Report_1.md` | 24/25 |
| Status Report 2 | `documents/doc/gpti/GPTI-GrupoC-Status_Report_2.md` | 22/25 |
| Status Report 3 | `documents/doc/gpti/GPTI-GrupoC-Status_Report_3.md` | 17/25 |
| Termo de encerramento | `documents/doc/gpti/GPTI-GrupoC-Termo_de_Encerramento.md` | 19/25 |

## Status Report 1 — 24/25

**O que custou pontos.** Escopo do marco 1, 1 ponto. Na tabela da seção 2, o 1.4.2 aparece com "Verificado | Passou | Aceitar com ressalvas". Na terceira pergunta, o mesmo pacote está entre os que "não atendem ao aceite do dicionário". Um pacote não pode passar e falhar no mesmo relatório. Se o botão "Candidatar-se" fere o critério "aluno se candidata e consulta status", a linha deveria dizer "Falhou". Se não fere, o defeito é ressalva de qualidade, e o 1.4.2 sai da terceira pergunta.

**O que ficou bom.** Vocês rodaram o software com o manual de instalação e olharam o código, em vez de confiar na demonstração. A tabela percorre 1.4.1 a 1.4.7 com o critério do dicionário e a recomendação por pacote. Os defeitos são concretos: "Criar oferta" aparece para o aluno e as horas em análise entram na soma. A recuperação de senha, que está fora da EAP, foi registrada como MUD-03.

**Para melhorar.** Escrevam na seção 1 uma recomendação global em uma frase, como "não aceitar o M1 até 1.4.3 e 1.4.4", em vez de só a cor e o pedido de "ciência do parecer amarelo". Registrem também a versão (commit) que foi testada. Na matriz da seção 3, "Atendido" para REQ-01, 02, 08 e 09 dá a entender que o requisito fechou. Como esses requisitos ainda têm pacotes no M2, "atendido no M1" é mais preciso. O REQ-02 está "Atendido" com a Q-02 aberta.

## Status Report 2 — 22/25

**O que custou pontos.** Prazo, 3 pontos. Na tabela 4.1, a maioria das atividades já vencidas (D13.5, D14.2, D14.3, D15.2 e outras com fim planejado em 13/10 ou 27/10) tem "—" no início e no fim reais. Não há nenhuma data prevista de início e de término no lugar. Sem essas datas, a atividade parada não mostra quando vai acontecer, e o caminho crítico não chega a uma data. A seção 4.2 diz que a data do M2 "não é possível calcular". Há também datas reais que não batem com a situação: D12 tem fim real 06/10 e situação "Em andamento". O certo seria a data real quando há, e a data prevista (reprogramada) quando ainda não há. Daí sai a data prevista do M2.

**O que ficou bom.** A conta de valor agregado tem tabela por atividade, totais com origem, VPr, VC, IDP e IDC com a substituição dos valores, e o texto diz que as semanas 1 a 7 foram reconstituídas como o planejado. A seção 9 mostra hora por pessoa da PSW e da GPTI e conclui que o restante não cabe (déficit de 36 h em PSW). As decisões da seção 11 vêm com opções e efeito em horas, prazo e custo.

**Para melhorar.** Usem uma única regra de crédito para o projeto inteiro. A seção 5 declara 50/50, mas o D13 recebe frações por entidade ("Agendamento 50% (0,71) + Atendimento 25% (0,36)"), o que na prática é percentual estimado. Com 50/50, o D13 em andamento valeria 5 h. Na previsão, a EPT = ENT − CR mistura o ONT do projeto inteiro (332 h) com o CR só desde a S8 (26 h). Por isso o resultado de 334,87 h não faz sentido, como vocês mesmos notaram. Os números da opção recomendada também precisam fechar: a opção B da D-01 promete −36 h, mas os cortes nomeados somam 3 h mais uma "redução" sem número.

## Status Report 3 — 17/25

**O que custou pontos.** São 7 pontos de escopo, prazo e custo, 3 de partes interessadas, 2 de comunicações e 5 de riscos.

- **Partes interessadas, 3 pontos.** A tabela 9.3 traz papel, "ação de engajamento" e responsável, mas não a posição planejada de cada parte ao lado da atual. A seção 9.1 trata a GPTI pelos commits, mas não há engajamento individual dos alunos da PSW nem um plano de ação com prova de execução. O certo seria uma linha por pessoa ou parte, com a posição planejada, a atual, a evidência (commit, presença, entrega) e a ação.
- **Comunicações, 4 pontos.** Há só uma frase: "reunião semanal da GPTI; alinhamento com a PSW sobre escopo e capacidade; envio do SR3 ao patrocinador". Ela não separa o que foi enviado do que foi recebido e não diz para quem nem quando. Também não há ata ou mensagem que prove a reunião. O certo seria um registro com data, remetente, destinatário, assunto e o link da ata ou da mensagem.
- **Riscos, 1 ponto.** Várias respostas da seção 11 ainda são plano: "fechar Q-01 a Q-04 antes de iniciar D15–D19", "incluir teste de reinício", "priorizar D13.5 assim que D-01 for decidida". Falta dizer o que já foi feito e se funcionou, e quanto da reserva foi consumido e quanto resta.

**O que ficou bom.** A conta foi atualizada de ponta a ponta (VP 316, VA 262, CR 264, índices e ENT com premissa). A verificação da seção 10 separa o que foi e o que não foi verificado. Os riscos trazem situação, dono e os riscos novos RG06 e RG07. A seção 14 dá ao patrocinador opções com efeito em horas, prazo e custo, e uma data para decidir.

**Para melhorar.** A regra da seção 4 é "100% para atividades concluídas e verificadas", mas D12, D13 e D14 recebem 100% como "concluída em memória", sem atender ao critério do dicionário. Pela própria regra, elas ficariam em 50%. Confiram também a coerência entre tabelas: a seção 8 soma 154 h apontadas pela PSW, e a tabela de VA da seção 4 tem 26 h de CR da PSW no mesmo período.

## Termo de encerramento — 19/25

As duas portas passam. As lições estão na seção 8. O campo do patrocinador está na seção 11.2, com o título "**Patrocinador — ciência do encerramento.**", a frase "**Assinar aqui para encerrar o projeto:**" e as linhas "Diogo Silveira Mendonça (patrocinador)", "Assinatura: ______" e "Data: __ / __ / ____", em branco.

São 5 pontos do termo de abertura, 4 das seis áreas, 2 do que ficou de fora, 3 de desempenho e arquivo e 5 de lições.

**O que custou pontos.**

- **Seis áreas, 2 pontos.** Na seção 7.2, RT02 e RG08 terminam como "Materializado, aberto". Um termo de encerramento fecha os riscos: cada um tem que ser encerrado, com o desfecho, ou transferido formalmente com um dono fora do projeto.
- **O que ficou de fora, 2 pontos.** As pendências da seção 5 ficam como "trabalho futuro", com as datas em branco. As decisões D-04 a D-07 da seção 11.1 estão sem marcação, e MUD-01, MUD-02 e MUD-03 seguem sem decisão. A seção 4.3 admite: "Nenhum pacote foi retirado do escopo por mudança aprovada". O que fica de fora precisa sair por solicitação de mudança aprovada, ou o termo precisa cancelar e registrar a condição e a causa.
- **Desempenho e arquivo, 2 pontos.** O commit `3bcd32d` (07/12, 17:42) trocou MongoDB por PostgreSQL no Termo de Abertura, no Plano e nos SR1 a SR3, sem solicitação de mudança. O código usa PostgreSQL, então a correção faz sentido. Mas a linha de base só muda com solicitação de mudança aprovada, e um relatório de status já entregue registra o que era verdade naquela data. O Termo de Abertura continua "Versão: 1.0" e o Plano continua "v1.1, 21/09/2026", sem nota de versão. O certo seria abrir uma MUD, aprovar e subir a versão dos documentos com uma nota do que mudou.

**O que ficou bom.** A seção 3 confronta cada objetivo e critério de sucesso do termo de abertura com o resultado e a causa, como as horas "Em análise" contadas no total. As lições da seção 8 são do grupo, têm fato com data, causa e uso, e quem não estava no projeto consegue aprender com elas, como a L1 (D13.5 parada até a decisão D-01) e a L2 (prazos "propostos" que ninguém pactuou).

**Para melhorar.** A seção 9.3 diz que "Plano, cronograma e planilha de valor agregado" estão "Atualizado", mas não há planilha no repositório, e o Plano segue na versão de 21/09. Só declarem como atualizado o que está no GitHub, com link. Os links da seção 10 usam o caminho `documents/doc/gpti/...` a partir de um arquivo que já está nessa pasta, por isso não abrem. Confiram cada link antes de entregar.
