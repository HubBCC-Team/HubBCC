# AV2 de PSW — HubBCC

Repositório HubBCC-Team/HubBCC, branch `main`, commit `2a9d651a`.

A nota do produto é a do grupo. Quem não tem commit em código da aplicação de 07/10 até 08/12 às 18:30 recebe 60% dessa nota.

| Aluno | Nota |
| --- | ---: |
| Marina Motta Sampaio | 97 |
| Geovanne Gomes de Souza | 97 |
| Mina Iura Mathias Monteiro | 97 |
| Samuel Trindade Sabino da Silva | 97 |

## Nota do produto: 97/100

| Bloco | Pontos | Máximo |
|---|---|---|
| API e persistência | 22 | 25 |
| Validação | 15 | 15 |
| Autenticação JWT | 30 | 30 |
| Controle de acesso | 30 | 30 |

## Pontos e arquivos

| Item | Arquivo | O que foi visto | Pontos |
|---|---|---|---|
| API Express no lugar do json-server | `backend/app.js`, `backend/routes/*` | Rotas de autenticação, oportunidades, candidaturas, agendamentos, atendimentos, atividades, disciplinas e ofertas | 5/8 |
| ↳ editar perfil | `frontend/src/service/authService.js` (`PATCH /usuarios/:id`) | A rota não existe na API (404). Salvar o telefone na tela Perfil mostra erro | −1 |
| ↳ recuperar senha | `frontend/src/service/authService.js` (`POST /auth/recuperar-senha`) | A rota não existe (404). A tela mostra "Registro nao encontrado" | −1 |
| ↳ excluir oportunidade | `frontend/src/service/oportunidadeService.js` (`excluirOportunidade`), `backend/routes/candidaturas.js` (`DELETE /:id`) | A tela apaga as candidaturas antes da oportunidade, mas essa rota só aceita aluno e admin. O monitor dono recebe erro e não consegue excluir oportunidade que tenha candidatura | −1 |
| Persistência | `backend/prisma/` | Prisma com PostgreSQL. Dados e comprovante mantidos após reiniciar API e banco | 12/12 |
| Front consome a API | `frontend/src/api/axios.js` | Chamadas feitas à API Express | 5/5 |
| Zod no front | `frontend/src/schemas/*` | Usado nos formulários | 5/5 |
| Zod no back | `backend/schemas/*` | Schemas aplicados nas rotas, com as regras do front | 7/7 |
| Erro de validação na resposta | `backend/routes/*` | 400 com os campos inválidos | 3/3 |
| Login, cadastro e rota | `backend/routes/auth.js`, telas de login e cadastro | Funcionam | 8/8 |
| Hash de senha | `backend/routes/auth.js` | bcrypt (`$2b$12$`) | 6/6 |
| Token devolvido, reenviado e apagado no logout | `frontend/src/contexts/AuthContext.jsx`, `frontend/src/api/axios.js` | Funciona | 8/8 |
| Renovação | `backend/routes/auth.js` (`/auth/refresh`) | Troca o refresh token; o antigo passa a ser recusado. O front renova pelo interceptor | 8/8 |
| Dono vem do token e listas filtradas | `backend/routes/*` | `criadorId` e `usuarioId` vêm do token; valores forjados no corpo são ignorados | 10/10 |
| Sem token → 401 | `backend/middlewares/autenticacao.js` | 401 nas rotas testadas | 5/5 |
| Recurso alheio → 403/404 | `backend/routes/*` | 403 em oportunidade, candidatura, atividade, comprovante, oferta, agendamento e atendimento de outro usuário | 10/10 |
| Perfis com tela própria | `frontend/src/App.jsx`, `components/rotas/RotaPrivada` | Monitor: criar e editar oferta e oportunidade, avaliar candidaturas. Admin: disciplinas | 5/5 |

## O que foi executado

PostgreSQL 16 e Node 20 em containers Docker descartáveis; migrações aplicadas com `prisma migrate deploy`; API e Vite iniciados. Contas de teste: dois alunos, dois monitores e um admin. Não há seed, então os perfis de monitor e admin foram definidos direto no banco.

| Execução | Resultado |
|---|---|
| Cadastro enviando `perfil: "admin"` | Conta criada como aluno |
| E-mail repetido / dados inválidos / senha errada | 409 / 400 com campos / 401 |
| Login e renovação do token | 200; refresh antigo 401; refresh token recusado como token de acesso |
| Monitor cria oportunidade; aluno tenta criar | 201 / 403 |
| Segundo monitor edita e exclui a oportunidade do primeiro | 403 |
| Candidatura repetida | 409 |
| Atividade com PDF / sem arquivo / tipo inválido / acima de 2 MB | 201 / 400 / 400 / 400 |
| Download do comprovante pelo dono / outro usuário / sem token | Arquivo idêntico / 403 / 401 |
| Outro aluno lê, edita e exclui atividade alheia | 403 |
| Aluno tenta aprovar a própria atividade | Recusado |
| Reinício da API e do banco | Candidaturas, atividades, agendamentos e comprovante mantidos |
| Tela: cadastro, nova atividade com anexo e clique duplo (80 ms) | Funciona; um registro criado |
| Tela: logout e acesso a rota privada | Armazenamento limpo e retorno ao login |
| Tela: editar perfil / recuperar senha | Erro nas duas |
| Tela: monitor exclui oportunidade própria com candidatura | Erro; oportunidade continua no banco |

## Observações

- Não há seed nem instrução no README para criar monitor ou admin.
- O logout da tela não chama `/auth/logout`, então o refresh token não é revogado no servidor.
- O front não envia `Idempotency-Key`.
- Não há tela para o admin aprovar atividades; a rota `PATCH /atividades/:id/avaliar` existe na API.
- A tela de avaliar candidaturas identifica o candidato como "Aluno #1", sem o nome.
- O erro de validação de ofertas não traz o campo `mensagem` usado nas outras rotas.
- O botão "Resetar dados de teste" do Perfil ainda menciona o `db.json`.
