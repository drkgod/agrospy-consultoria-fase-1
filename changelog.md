## [09/12/2026] — Consultoria executa o resto do escopo: fase 4 (4-007 a 4-010), fase 5 e painel Conexões
- Pedido do Rodrigo em 09/12/2026: executar todo o escopo e deixar um painel de administração para as APIs. Skip 64376 de 0.0.369 para 0.0.385 (backend aplicado; telas novas só na prévia, sem publicar).
- Painel **Conexões e APIs** (`/config/conexoes`, só Administrador): Google (Drive e Gmail), DocuSign, Sicredi, OneSignal e Groq; chave nunca volta para a tela (só os 4 últimos caracteres), liga/desliga, "Testar conexão" só de leitura, passo a passo ao lado de cada campo, auditoria sem o valor. Coleção `integracoes` sem regra de API; os hooks leem o cofre do Skip primeiro.
- SPEC-4-007 contratos: modelos com versão e modelo fictício, geração da venda ganha, envio e status (Connect com HMAC + consulta a cada 30 min). Provado com o simulador; DocuSign real em espera (CL-PEND-015).
- SPEC-4-008 recebimentos e fluxo de caixa: parcelas do contrato assinado, aviso de cobrança e de atraso (rotina 07:00), baixa, fluxo por empresa igual ao cálculo direto.
- SPEC-4-009 conector MCP (`/backend/v1/mcp`): chaves por pessoa, 10 ferramentas (8 da SPEC + LOOP-01 e LOOP-02), lançar despesa de RDV.
- SPEC-4-010 LOOP-01: indicador, baseline, ciclo semanal (rotina do Skip segunda 08:00) e contestação.
- SPEC-5-001 auditoria (ganchos nas operações das fases 1–4, histórico migrado, tela e CSV); SPEC-5-002 desligamento com transferência, relatório de uso e erros do app; SPEC-5-003 mapa por KML (leitor provado; tela a publicar); SPEC-5-004 LOOP-02; SPEC-5-005 suíte `tools/regressao/rodar.mjs` (12 verdes, 7 pendentes, 1 em espera, 0 vermelhos).
- Correções no caminho: o perfil `administrativo` não existia no select de `vinculos.perfil` (a 0069 não gravou) — corrigido na 0081 com o usuário `teste.administrativo`; marcas das tasks 4-002 a 4-005 que um commit do Maestro de 05/12 tinha desfeito em `fase-4.md` foram restauradas.
- 2ª rodada (v0.0.386): leitura real do Gmail dos boletos e envio/DDA do Sicredi ligados ao painel (desligados sem chave); botões "Gerar contrato" na oportunidade ganha, "Novo contrato" e "Mapa das áreas" na ficha; suíte 5-005 refeita (12 verdes, 7 pendentes, 1 em espera, 0 vermelhos).
- Fase 3: rotina do Drive a cada 10 min pronta e desligada até as chaves do Google; ícone PNG 512×512 gerado em `07-sistemas/comercial/assets/` (subir pelo editor do Skip).

## [23/11/2026] — Emenda da consultoria: fases 4 e 5 na mesma fila
- Decisão da consultoria com o Diogo na call de 23/11/2026: as fases 4 e 5 foram liberadas junto com a fase 3, numa fila só, para o Maestro construir até o fim sem parar.
- Fase 4 (`04_fase-atual/fase-4.md`, 10 SPECs e 47 tasks): empresas do lançamento (AgroSpy, AgroSmart e Rumo Agro) e perfil Administrativo; contas a pagar com aprovação dos sócios, terça e quinta; boletos por e-mail só de fornecedor cadastrado, com o botão Golpe; DDA e pagamento pelo Sicredi se houver API; RDV com foto e leitura automática; fechamento mensal com envio à contabilidade; contratos com assinatura pelo DocuSign; recebimentos e fluxo de caixa por empresa; conector MCP; LOOP-01.
- Fase 5 (`04_fase-atual/fase-5.md`, 5 SPECs e 17 tasks): auditoria, desligamento de usuário, mapa das áreas por KML, LOOP-02 e validação ponta a ponta com a decisão de go-live.
- SPEC-3-006: emenda com endereço de faturamento, e-mail da nota e arquivo KML por propriedade (2 tasks novas na fase 3).
- Fase 3: as datas de conclusão que estavam no fim da linha do título foram para uma linha `>` ("Concluída em …"), sem mudar status nem datas.
- Continua sem teste humano (P11). O que depender da Agrospy fica em espera e é avisado uma vez no fim.

## [17/11/2026] — Fase 2 concluída e Fase 3 liberada
- Fase 2 encerrada com 18/18 tasks, sem teste humano (P11).
  - As tasks de teste b33bfdb7 e 2bb2808a foram excluídas.
  - O que sobrou de técnico foi para a SPEC-3-001: notificação no celular (antes 2ae01199), pasta do Drive a cada 10 min, 90 dias, dados de teste e espelho do código.
  - Histórico em `05_entregas/fase-2/`.
- Fase 3 publicada em `04_fase-atual/`, com 6 SPECs e 34 tasks (IDs pelo portal):
  - pendências técnicas da fase 2;
  - visual de app e navegação;
  - telas no novo visual;
  - funil, proposta e desfecho;
  - painéis e fila priorizada;
  - produtor nas duas empresas e importação.
- Regras da fase:
  - sem teste humano;
  - visual da SPEC-3-002 em toda tela;
  - espelho do código a cada task;
  - dados de teste só nas empresas "Teste A" e "Teste B".

## [17/11/2026] — Emenda: sem teste humano
- Decisão do consultor: nenhuma task nem SPEC da Agrospy espera teste, demonstração ou "testei, pode seguir" de pessoa. Vale para a fase 2 e para as próximas (`04_fase-atual/emenda-2026-11-17-sem-teste-humano.md`).
- SPECs 2-001 a 2-004: `## Teste do cliente: Não se aplica`.
- b33bfdb7 virou "Provar a entrega dos avisos de atraso e da cópia no celular", e 2bb2808a virou "Fechar a fase 2 com a regressão automática de ponta a ponta" (CA-2-18 reescrito). Os IDs foram mantidos.
- RN-50: guarda dos áudios em 90 dias (decisão do Diogo em 09/11). Conversas do assistente: 90 dias. O Comercial continua vendo todos os produtores da empresa.
- A lista própria do Maestro (`fase-2.md`) foi arquivada em `06_notas/`; o estado atual foi reescrito para o fechamento da fase.

## [22/10/2026] — Emenda P10: fase 2 sem WhatsApp
- O agente de campo no WhatsApp foi trocado por um assistente dentro do app (SPEC-2-003 reescrita: `spec-2-003-assistente-de-campo-no-app.md`), como alinhado na 2ª consultoria.
- A SPEC-2-004 deixa de ter a porta do WhatsApp; o Plaud e os gravadores entram pelo app e pela pasta do Drive.
- Os IDs das tasks foram mantidos. A task 47f28655 passou para a SPEC-2-003 como "Perguntar ao assistente por voz".

## [22/10/2026] — Fase 1 concluída e Fase 2 liberada
- Fase 1 encerrada com 34/34 tasks concluídas e teste final do Diogo (22/10). Tasks e SPECs da fase 1 movidas para `05_entregas/fase-1/`.
- Fase 2 (Captura em campo e avisos) publicada em `04_fase-atual/`: 4 SPECs (pós-visita por áudio no app, avisos da próxima ação, agente de campo no WhatsApp, gravações do Plaud e de outros gravadores) e 21 tasks com ID do portal.
- Execução fluida: construção em sequência e teste humano só na última task de cada SPEC.

## [0.0.72] - 2026-10-15 — task 684e8557: visão do gestor (SPEC-1-005, CA-1-22)
- Tela "Visão do gestor" na rota /visao-gestor (só Gestão/Administrador; não-gestão é redirecionado para /): tabela por responsável (Atrasadas/Hoje/Próx. 7 dias/Total abertas/Visitas 7d) com linha de totais, filtro por responsável e seção "Produtores sem oportunidade aberta" (clique abre a ficha). No celular a tabela vira cards por responsável (sem rolagem horizontal).
- Serviço: carteiraService.visaoGestor(empresaId) — 3 consultas paginadas (oportunidades abertas, visitas 7d, produtores) agregadas por responsável com o mesmo agrupamento RN-26 da Minha carteira; listarProdutoresDaEmpresaSemOportunidadeAberta para a equipe toda.
- Menu: item "Visão do gestor" no header só para gestao/administrador.
- Provas: RED 2 (comercial1 sem filtro de responsável: 9/9 só as próprias — o servidor limita); GREEN reconciliação tela × base 100% (u2jks1t7: 0/0/5/9 visit 9; bzieexh15: 0/0/0/0 visit 1; total 0/0/5/9 visit 10 — igual à consulta direta); gestão vê a empresa inteira (2 responsáveis).
- Versão no ar: v0.0.72 (5cb9670), publicada 15/10 15:31 UTC.

## [0.0.71] - 2026-10-15 — botão "Sair" no header (pedido do Diogo)
- Header de todas as telas ganhou o botão "Sair" ao lado de "Trocar empresa": encerra a sessão (authStore limpo + empresa ativa removida) e volta ao login, permitindo trocar de usuário. Provado no navegador: clique → /login com formulário limpo.
- Versão no ar: v0.0.71 (cf078e3), publicada 15/10 13:44 UTC.

## [0.0.70] - 2026-10-15 — task baad9730: Minha carteira (SPEC-1-005, CA-1-20/21)
- Tela "Minha carteira" na rota `/` (tela inicial de Comercial/Gestão/Administrador; Operador cai em Produtores): contadores Atrasadas/Hoje/Próximos 7 dias/Depois no fuso de Brasília (RN-26), ordem RN-27, item com produtor/linha/próxima ação/data/dias de atraso, ações rápidas concluir/reagendar no próprio item e seção "Produtores sem oportunidade aberta" (RN-28).
- Serviço novo `src/services/carteira.ts` (hojeBrasilia, listarMinhasAbertas, agrupar, diasDeAtraso, listarProdutoresSemOportunidadeAberta).
- Componente `AcaoOportunidadeForm` extraído da ficha (concluir/reagendar) — ficha e carteira usam o mesmo formulário.
- Hook `proxima_acao_vigente.js`: recusa data passada no concluir/reagendar (CA-1-21) e RN-19 alinhada ao fuso de Brasília (antes UTC).
- Layout: botão "Carteira" no header para não-Operador.
- Provas: RED 1 (4 oportunidades ontem/hoje/+3/+10) → GREEN com grupos corretos; reagendar para ontem 400 com mensagem; concluir sem resultado 400; concluir moveu o item de Hoje para Próximos 7 dias (API + tela); reconciliação tela × base 1/1/3/4 = 100%; comercial só vê as próprias (9/9 do responsável); ficha re-testada sem regressão.
- Correções no caminho: JSVM do PocketBase não tem `Intl` (ReferenceError em runtime — hook reffeito com UTC−3) e não expõe declarações top-level nos callbacks; import de oportunidadesService na ficha (crash do ErrorBoundary).
- Versão no ar: v0.0.70 (06079a3), publicada 15/10 02:11 UTC.

## [0.0.66] - 2026-10-14 — SPEC-1-003 completa: linhas de negócio + concluir/reagendar
- **FECHAMENTO (15/10, teste humano aprovado pelo Diogo — "aprovado, continue"):** tasks ae167e8a + 448d4044 + 9705e5f8 + 6850e423 + 623899c6 concluídas; fase.md, STATUS e changelog atualizados; espelho consolidado e GitHub sincronizado. Próxima: Minha carteira (baad9730).
- Tela "Linhas de negócio" do Administrador (CA-1-14): criar, renomear, desativar/reativar; linha fixa protegida pelo hook; menu só para admin. Admin de teste criado (teste.admin@agrospy.com.br, migração 0028 + recálculo acesso_*).
- Ficha: botão "Concluir / Reagendar" em cada oportunidade (resultado + próxima ação/data; reagendar só data) — provado por API: concluir avança para 21/10, reagendar para 28/10, histórico guarda as 2 ações.
- Visita: terceiro destino "Atualizar oportunidade aberta" (escolhe a aberta, resultado + próxima ação/data).
- Fix de acesso: vínculos criados por migração não passam pelo hook de recálculo — 0026/0027 recalculam acesso_* de todos (getString não reflete set em relação múltipla: salvar sempre). Gestão voltou a ver visitas/oportunidades.
- Provas API: admin cria 200, comercial cria 400, oportunidade com linha desativada 400, apagar linha 403.
- Versão no ar: v0.0.66 (33ba99e).

## [0.0.62] - 2026-10-14 — task ae167e8a (SPEC-1-003): visita e oportunidade + áudio — TESTE APROVADO
- Diogo: "funcionou a gravação" + "a transcrição funcionou"; transcrição de arquivo gravado dispensada por ele (sem API externa por ora).
- Visit a: botão "Registrar visita" na ficha do produtor (faltava no bundle — 3 patches só no espelho), formulário curto (data, assuntos, "Mais detalhes"), próximo passo em 1 toque, histórico Visitas/Oportunidades na ficha.
- Backend: coleções linhas_negocio (carga 8 Agrospy/5 Rumo + fixa Relacionamento), visitas, oportunidades e acoes_oportunidade (histórico imutável) — migrações 0019-0025; hooks: destino obrigatório, próxima ação vigente, data passada recusada, linha fixa, responsável padrão do produtor.
- Emenda áudio (pedido 14/10): gravar no app (MediaRecorder) + anexar do celular (m4a/mp3/wav/ogg/aac/amr/3gp/webm, 25 MB), player na ficha, upload multipart (FormData com empresa) provado por API com download íntegro.
- Emenda transcrição por voz (pedido 14/10): botão "Transcrever o que eu falar" (Web Speech API, pt-BR, contínuo) adiciona o dito ao campo assuntos — sem conflito com gravação de áudio (só aparece quando não está gravando). Sem transcrição de arquivo gravado (requer API externa — decisão futura).
- 22 provas de API verdes (RED 1-4 + GREEN + hook da próxima ação); usuários de teste recriados por migração idempotente 0023.
- Lições duras: migrações só rodam no publish; diretório real é pocketbase/; patches de tela precisam ser conferidos no arquivo do Skip (o botão não subiu); FormData com arquivo exige empresa; runtime sem startOfDay — datas por string; no create hook a ação atual não está no histórico.
- Versão final no ar: v0.0.62 (a56c629).

- 2026-10-08 · [Pardal] · Task e6893843 concluída: teste humano aprovado pelo Diogo ("testei e está funcionando"). Revalidação do zero: RED 1 reprovado pela API do backend (sem token, empresas totalItems=0), login do Diogo autenticando e 2 vínculos ativos (Administrador nas duas empresas) pela API, fluxo login → escolha → topo → trocar reexercitado no navegador, versão no ar (c040650) igual à testada (isPublished=true).

## 2026-10-08 — task e6893843: conclusão após teste humano

Teste humano aprovado. Verificação independente refeita do zero: RED 1 pela API do backend do
Skip (listagem de empresas sem token → totalItems 0), login do Diogo autenticando, vínculos
ativos com expand de empresa, e o fluxo visual reexercitado no navegador na versão publicada.
fase.md, STATUS.md, changelog e estado atualizados; aprendizado capturado (URL do backend para
provas de API). Próxima: f1624dc7 analisada, aguardando autorização.

# Histórico de execução — Agrospy

- 2026-10-07 · [Pardal] · Task e6893843 implementada: login, escolha de empresa e identidade visual; versão 0.0.7 (c040650) publicada. Fluxo provado no navegador (login → escolha → topo → trocar). Aguardando teste humano do Diogo. A migração 0003 (usuário do Diogo com senha temporária) não vai ao espelho/GitHub por conter credencial (regra de segredos); permanece apenas no Skip.

## 2026-10-07 — task e6893843: login e escolha de empresa

Implementadas as coleções `empresas` (seed idempotente Agrospy #153A1D e Rumo Agro #37474F
provisória) e `vinculos` (único por usuário+empresa), o usuário do Diogo com vínculo
Administrador nas duas empresas (senha com hash via setPassword), as telas de entrada e de
escolha de empresa, o cabeçalho com identidade da empresa ativa e o botão “Trocar empresa”
(RN-05), com guards de rota por sessão e empresa ativa. Duas correções durante o QA: imports
da logo (.png → .svg) e hash de senha (set → setPassword). Versão 0.0.7 (c040650) com QA
completo verde e publicada em https://agrospy-8aca5.goskip.app às 21:37 UTC. Fluxo completo
provado no navegador: login → escolha entre as duas empresas → topo com identidade → trocar
empresa volta à escolha. Pendente para a conclusão: prova RED 1 pela API (listagem sem token).

- 2026-10-07 · [Pardal] · Task 3f7fb2d0 concluída: projeto no Skip com as 6 SPECs guardadas, versão 0.0.4 (44b71de) publicada e testada pelo cliente. Evidência: QA completo do Skip, skip_project_status (isPublished=true) e confirmação "Testei e está funcionando".

## 2026-10-07 — task 3f7fb2d0: projeto criado e SPECs guardadas no Skip

Executada a task 3f7fb2d0 (SPEC-1-001, pré-condições): projeto Skip 64376 "Agrospy" confirmado e
conector operando; as 6 SPECs da fase (00-INDICE + SPEC-1-001 a 1-005) copiadas para `docs/specs/`
no projeto. Versão 0.0.4 (`44b71de`) aplicada com QA completo (setup, análise estática, build,
integrações e testes) e publicada em https://agrospy-8aca5.goskip.app às 21:02 UTC.
Subtarefas c1886bd3 (conector) e ceeec8f6 (projeto + SPECs) concluídas; task 3f7fb2d0 em
andamento aguardando teste humano do Diogo na URL de produção. Plataforma registrada em
`07-sistemas/comercial/plataforma.md` e espelho inicial em `07-sistemas/comercial/codigo/`.

## 2026-10-07 — repositório GitHub criado

Criado o repositório privado [drkgod/agrospy-consultoria-fase-1](https://github.com/drkgod/agrospy-consultoria-fase-1) e enviada a branch `main` com o pacote da fase 1. Commit inicial: `9ea68b1`.

## 2026-10-07 — pacote da fase 1 preparado

Criados `04_fase-atual/fase.md`, o índice e as 5 SPECs em `04_fase-atual/specs/`, com 36 tasks e seus IDs, responsáveis, prazos, descrições e hierarquia preservados.

Preparadas as pastas `05_entregas/`, `06_notas/` e `07-sistemas/`, além de `README.md` e `STATUS.md`.

Validados o formato `fase-format:2`, o vínculo de cada task com uma única SPEC e a presença de TDD. O pacote foi relido e comparado com a fonte. As tasks continuam abertas; este registro trata da preparação dos documentos.
## [0.0.14] - 2026-10-12 — Task 3 (f1624dc7) implementada, aguardando teste humano
- Skip v0.0.14 (ba2fa1c) publicada em https://agrospy-8aca5.goskip.app (prova: lastPublishedRef = versionHash).
- Campos acesso_* em users + hooks de recálculo (create/update/delete de vinculos); e-mail denormalizado no vínculo.
- Regras de vinculos/empresas validadas em PocketBase local (v0.23.12) antes de aplicar: padrão @collection self-join (users_via_acesso_admin/empresas).
- Tela /usuarios (lista + criar com senha temporária + alterar perfil + desativar/reativar com confirmação); menu Usuários só para administrador.
- Rumo Agro: cor #304A54 na migração + logo real enviada ao campo `logo` da empresa (JPEG 77 KB servido pela API).
- Correções durante o ciclo: createRule de users bloqueia acesso_* no corpo (RED 4); bug de re-render na tela /usuarios (deps por id); limpeza/recarga de acesso_* (0008) e remoção de usuários de teste órfãos.
- Provas: login/escolha/menu/tela no navegador; API — empresas 2 itens (admin) vs 1 (operador), vínculo alheio 404, criação de vínculo por operador 400, autoelevação PATCH 404.

## [0.0.15] - 2026-10-12 — Task 3: ajustes finais
- Correção das regras de empresas/vinculos com padrão @collection self-join validado em PocketBase local (0007); createRule de users bloqueia acesso_* no corpo (0006, RED 4).
- Migração 0008: recálculo de acesso_* de todos os usuários + remoção de usuários de teste órfãos.
- Logo real da Rumo Agro no campo `logo` da empresa (JPEG, servida pela API); fallback da Agrospy para o SVG da marca na tela de escolha (fix re-render com deps por id).
- Provas: empresas 2 itens (admin) vs 1 (operador); vínculo alheio 404; criação de vínculo/usuario por operador 400; PATCH autoelevação 404; navegador: login → escolha (com logos) → menu Usuários → tela com lista.

## [0.0.19] - 2026-10-12 — Task 3: bug do teste corrigido (auto-rebaixamento do último admin)
- Bug relatado ("escolho o perfil e a página some"): o sistema permitia o próprio admin trocar o próprio perfil para não-admin — sem outro admin, a tela /usuarios fechava (e o menu sumia).
- Correção em 3 camadas: UI bloqueia com toast explicativo (Usuarios.tsx); hook server-side recusa o update com 400 (proteção do último admin ativo); migração 0010 restaurou o perfil do Diogo.
- Lição técnica: e.record.original() não existe no runtime de hooks do Skip — ler o estado anterior com $app.findRecordById (v0.0.17 falhou por engolir esse erro em try/catch).
- Provas: API — auto-rebaixamento 400, auto-desativação 400, perfil permanece administrador; navegador — /usuarios carrega como admin (v0.0.19, ba2fa1c→90f2231 publicada).

## [0.0.20] - 2026-10-13 — Task 3 (f1624dc7) CONCLUÍDA
- Teste humano aprovado pelo Diogo ("agora deu certo") após correção do crash client-side no Safari do iPhone.
- v0.0.20 (f562866): selects nativos no lugar do popover Radix + ErrorBoundary global; hook de proteção do último administrador (v0.0.19); perfil restaurado (0009/0010).
- Usuários de teste criados (f1425ca3): teste.gestao/comercial/operador@agrospy.com.br, teste.comercial@rumoagro.com.br e teste.multi@agrospy.com.br (comercial na Agrospy + operador na Rumo) — senha Teste#2026.
- Lições: crash no Safari não aparece no teste no Chrome — logs do servidor (0 PATCH, só GETs) provam onde cai; e.record.original() indisponível nos hooks do Skip; migração idempotente não re-executa (correção de regra exige migração nova).

## [0.0.31] - 2026-10-13 — task 147a4f1b: cadastro de produtor e propriedade (SPEC-1-002)
- Coleções produtores/propriedades/eventos (0011) com índices; regras de acesso por perfil (0012/0013; createRule corrigida na 0014 — fix não re-executa em migração idempotente).
- Hooks (request): documento único por empresa (RN-08), indicação exige quem indicou (RN-07), responsável/criado_por automáticos (RN-10), evento de troca de responsável com de/para/por (RN-11).
- Frontend: /produtores (lista + busca + criar com origem/indicação), ficha com propriedades e troca de responsável.
- Lições: Model hook não tem e.requestInfo() (usar Request hooks); col.newRecord() não existe (usar new Record(col)); migração idempotente não re-executa fix de regra (exige migração nova).
- Provas API: comercial cria sem responsável (200, hook preenche), indicação sem indicador 400, doc repetido 400, propriedade de outra empresa 400, operador lista 200, troca de responsável cria evento. Navegador: lista + cards + menu Produtores.

## [0.0.37] - 2026-10-13 — task 147a4f1b: emenda do Diogo (tecnologia + localização)
- 1º teste humano APROVADO ("o teste funcionou").
- Campos novos: nivel_tecnologia (select baixa/media/alta/muito_alta), tecnologias (textarea livre — automações, AP, implementos) no produtor; link_maps (Google Maps, clicável) na propriedade (migração 0015).
- Bugs corrigidos: crash "NIVEIS is not defined" na ficha/lista (patch aplicado pela metade); loop de fetch com 429 na ficha (deps do useEffect por empresaId, não pelo objeto do getAtiva()); ErrorBoundary agora exibe a mensagem do erro (diagnóstico 10x mais rápido).
- Provas API: criação com nível/tecnologias 200, propriedade com link 200, PATCH nível 200, edição persistida 200, doc duplicado na edição 400.
- Pendências do fechamento: espelho completo, GitHub consolidado, limpeza dos registros de teste (DELETE exige superusuário).

## [0.0.39] - 2026-10-13 — task 147a4f1b: emenda 2 (editar/excluir propriedade)
- Ficha: cada propriedade ganhou Editar (form inline) e Excluir (confirmação inline, sem popup).
- Backend: deleteRule de propriedades (0016; reaplicada na 0017 porque o DELETE ainda respondia 403 após o publish da 0.0.38 — regra não chegou ao banco).
- Provas API: PATCH propriedade 200 (nome/área/link), DELETE 204, lista atualizada. Navegador: botões renderizados na ficha real do teste do Diogo.

## [FECHAMENTO] - 2026-10-15 — task baad9730 CONCLUÍDA
- Teste humano aprovado pelo Diogo: "testei 'minha carteira' e funcionou - pode concluir".
- Emenda durante o teste: botão "Sair" no header (v0.0.71, cf078e3) — troca de usuário.
- Fase 1: 20/36 tasks concluídas. Próxima: visão do gestor (684e8557).

## [FECHAMENTO] - 2026-10-15 — task 684e8557 CONCLUÍDA
- Teste humano aprovado pelo Diogo: "Testei e funcionou — pode concluir".
- SPEC-1-005 completa (Minha carteira + visão do gestor). Fase 1: 21/36 tasks concluídas.
- Restam para a fase: offline (4da366fe + 3 sub), testes de acesso (ed490cca + 2 sub), cadastro da equipe (6af46d50), testes de falha (f5877532 + 2 sub), demonstração (8187b1f6), call de validação (7acbab78) e revisão de evidências (99563d4a).

## [0.0.73–0.0.81] - 2026-10-15 — task 4da366fe: offline/modo avião (SPEC-1-004, CA-1-15/16)
- Instalável (CA-1-15): manifest.webmanifest + service worker da casca (network-first, API nunca cacheada), index.html com manifest/theme-color/apple-touch-icon, título "Agrospy". /sw.js e /manifest servidos (200 provado por curl).
- Fila offline em IndexedDB nativo (src/services/fila-offline.ts): enfileirar com id_local (UUID v4), dependências (propriedade→produtor, oportunidade→visita_origem), envio na ordem produtor→propriedade→visita→oportunidade→ação com troca do id_local pelo id do servidor, idempotência por consulta prévia, falhas 401 (mantém pendente)/403/404/400 (precisa_revisao com motivo), RN-25 (fila por usuário), descarte só em revisão (RN-22).
- Telas de criação enfileiram offline: Produtores (criar), ProdutorFicha (propriedade nova), RegistrarVisita (visita + oportunidade dependente; áudio offline bloqueado com aviso — fase 2). Edição offline bloqueada (RN-21).
- Indicador de conexão no topo (todas as telas): "Sem conexão — N aguardando envio" + "Sincronizar agora"; ao reconectar envia e mostra "Enviado". Pendências de envio (/pendencias) com motivo, Tentar de novo e Descartar com confirmação. Sair com pendências pede confirmação (RN-24). Carteira mostra data/hora da última sincronização e lê do cache offline (CA-1-15).
- RED 1 CONFIRMADO COMO BUG REAL: os índices únicos de id_local NUNCA existiram — causa-raiz: no JSVM, newQuery({query: sql}) vira "[object Object]" e o try/catch de 0011/0021/0022 engoliu o erro. 2 POSTs com o mesmo id_local criavam 2 registros. Correção: 0030 dedup (newQuery posicional) + 0031 col.addIndex (caminho gerenciado) nas 5 coleções. Prova: 1º POST 200, 2º POST 400, 1 registro no servidor.
- Versões: 0.0.73→0.0.81 (81463d7), publicada 15/10 18:07 UTC.
## [0.0.82] - 2026-10-15 — fix: erro no teste do offline
- CAUSA: /logo-agrospy.svg retornava 404 (o logo só existia em src/assets, empacotado pelo Vite, não em public/). O arquivo estava na lista SHELL do service worker → cache.addAll falhava → SW NUNCA instalava → nada ficava em cache → app não abria no modo avião (prova: 0 registros de SW no navegador).
- FIX 1: logo real copiado para public/logo-agrospy.svg (200 provado).
- FIX 2: cache.addAll → Promise.allSettled (cache tolerante: um arquivo do shell que falhar não derruba a instalação).
- PROVA: SW registrado e ativado (1 registro, estado activated); cache agrospy-shell-v1 com 5 entradas (/ , /index.html, /logo-agrospy.svg, /favicon.ico, /manifest.webmanifest); index.html confirmado em cache. Diogo deve fechar e reabrir o app (1x com internet para o novo SW assumir) e repetir o modo avião.## [0.0.83] - 2026-10-20 — fix2: falhas do teste offline do Diogo (passos 3-5)
- CAUSAS: (1) item enfileirado offline gravava os dados SEM o campo `empresa` → servidor recusava a criação → item ia para precisa_revisao em silêncio → nada subia ao reconectar; (2) após enfileirar offline, a tela ainda recarregava a lista do servidor → falhava → "Não foi possível carregar os produtores" (mensagem enganosa); (3) "Tentar de novo" em Pendências recriava+apagava o item (podia se autoapagar); (4) itens em revisão não tinham caminho visível.
- FIX: fila-offline.ts grava `empresa` no payload (e injeta item.empresa no envio, resgatando itens antigos); status 0 (rede caiu no meio) mantém pendente; novo método reencaminhar(); Produtores.tsx com fallback offline (cópia local + itens da fila, com aviso "Sem conexão — exibindo os dados do aparelho"); Pendencias.tsx usa reencaminhar(); IndicadorConexao.tsx com banner vermelho de revisão → atalho para /pendencias.
- PROVA: QA verde, publicada 20/10 17:56 UTC (f355b3d); login e carteira verificados no navegador.
- NOTA: espelho local estava defasado (subagente já corrigiu no GitHub); re-sincronizar espelho local na próxima rodada.## [0.0.84] - 2026-10-20 — ed490cca: testes de acesso multiempresa (prova por fora da tela)
- ISOLAMENTO ENTRE EMPRESAS: 100% bloqueado nas duas direções (Rumo→Agrospy e Agrospy→Rumo): listar produtores/visitas/oportunidades = 0 registros; abrir registro específico = 404; criar = 400/403. Nota de método: o primeiro teste acusou "1 produtor visível" — artefato do script (urllib.parse.quote com safe padrão corrompia o filtro); com filtro correto, zero.
- MATRIZ PERFIL × RECURSO (Agrospy, via API): gestao — ver todos (9), criar 200, editar alheio 200, criar linha de negócio 400; comercial1/comercial2 — ver todos, criar 200, editar SÓ o próprio (alheio 404), criar LN 400; operador — ver todos, criar 400, editar 404, criar LN 400.
- GAP CORRIGIDO: fixture 0023 não tinha usuário com perfil 'administrador' — a tela Linhas de negócio (só aparece p/ ehAdmin) e o createRule de LN (exige acesso_admin) ficavam sem prova. Migração 0032 cria teste.admin@agrospy.com.br (senha Teste#2026, vínculo administrador na Agrospy). Prova: admin cria LN 200; comercial continua 400.
- LIMPEZA: produtores "MATRIZ" dos testes arquivados (deleteRule null — regra da casa: registro não se apaga); LN de prova desativada.
- Versão 0.0.84 (b6afce0) publicada 20/10 19:27 UTC. Falta: tabela perfil × recurso na tela (teste visual) e o mesmo teste com usuário real do Diogo.## [0.0.85–0.0.86] - 2026-10-20 — 6af46d50: prova de ponta a ponta da tela Usuários + 2 bugs de servidor corrigidos
- PROVA do fluxo completo (mesmo caminho da tela, via API, com teste.admin@agrospy.com.br): criar usuário (200) → criar vínculo com perfil (200) → listar equipe (15 vínculos visíveis, incluindo diogo.rojas@agrospy.com.br e diogo.rojas@rumoagro.com.br como administradores, rodrigo.ferreira@rumoagro.com.br como gestão) → trocar perfil (200) → desativar acesso (200 após fix 0.0.86) → usuário desativado perde acesso a produtores (0 registros, login ainda válido mas sem dados).
- BUG 1 (0.0.85, migração 0033): teste.admin ficou com acesso_* zerado — a 0032 setou os campos direto no user, fora do fluxo dos hooks, e um recálculo posterior zerou. Migração 0033 refaz o recálculo de TODOS os usuários com a mesma lógica dos hooks (idempotente). Prova: acesso_admin repovoado, admin volta a ver os 15 vínculos e a criar LN (200).
- BUG 2 (0.0.86, migração 0034): campo `ativo` (bool REQUIRED) rejeitava false via API — "validation_required: Cannot be blank" no PATCH {ativo:false} e no CREATE com ativo=false (PocketBase trata false como blank em bool required). A tela "Desativar" estava quebrada para TODOS os usuários. Correção: required sai do campo (false é valor legítimo); hooks e regras já filtram ativo=true. Prova: PATCH {ativo:false} → 200, usuário desativado com 0 acesso.
- LIMPEZA: usuário/vínculo de prova desativados (regra da casa: registro não se apaga); LN de prova desativada.
- Versões: 0.0.85 (112029a) e 0.0.86 (cc43557) publicadas 20/10 à noite.## [0.0.87] - 2026-10-22 — f5877532: falhas de envio provadas (nada se perde)
- PROVAS via API (6 cenários): (1) visita reenviada 2x com mesmo id_local → 200/400 e EXATAMENTE 1 registro no servidor; (2) produtor reenviado 3x → 200/400/400 e 1 registro; (3) registro inválido (sem nome) → 400 com motivo claro por campo ("nome: Cannot be blank"); (4) criação na outra empresa → 400 bloqueado; (5) token inválido → listas vazias (200/0 — comportamento do PB: listRule falha = 0 resultados) e criação bloqueada (400); (6) sem token → 400.
- FIX: a fila agora guarda o motivo CLARO por campo na revisão ("nome: Cannot be blank" em vez de "Registro recusado pelo servidor") — extraído de response.data do PocketBase.
- Mapeamento fila × falha (código publicado): 401 (sessão expirada) → mantém pendente; status 0 (rede caiu no meio) → mantém pendente; 400/403/404 → precisa_revisao com motivo + banner vermelho + Pendências de envio com Tentar de novo/Descartar.
- Versão 0.0.87 (2976e0f) publicada 22/10 14:48 UTC.## [0.0.88] - 2026-10-22 — f5877532/ed490cca: matriz completa + CA-1-18 provados; ciclo contínuo
- MATRIZ COMPLETA (d37a78c4, REFACTOR/REGRESSÃO da SPEC-1-001): executada por API com os 4 perfis — admin/gestão: tudo 200 (editar alheio incluído); comercial: criar 200, editar PRÓPRIO 200, editar ALHEIO 404 (prova corrigida: o alvo anterior era do próprio comercial1 — agora com alheios reais: comercial1→produtor do gestao 404, comercial2→de comercial1 404, operador→404); operador: criar 400, editar 404, leitura 200.
- OPORTUNIDADES (CA-1-04): comercial1 vê 9, ZERO alheias vazadas; edita oportunidade do multi 404; multi edita a PRÓPRIA 200. RED 3 (multi = Gestão na Rumo, Comercial na Agrospy): não ganha visão de gestor na Agrospy — vê só as próprias.
- RED 4 (CA-1-05): comercial tenta gravar acesso_admin no próprio user → 404 (campo só via hook).
- CA-1-18 provado: token malformado → 400 genérico; FIX na fila: authRefresh antes de marcar revisão — se a sessão não renova, mantém pendente e pede login (nada se perde); se renova, revisão com motivo. Vínculo desativado: login válido, criação 400, listagem 0.
- CA-1-19 provado: edição offline bloqueada (navigator.onLine nas 3 telas de criação); fila filtra por usuário (RN-25); documento repetido → 400 "Já cadastrado nesta empresa (documento existente)".
- Limpeza: produtores MATRIZ2 arquivados; oportunidade de prova do multi com ação de conclusão registrada (situacao fica 'aberta' por desenho — ganho/perda é fase 3, hook confirma).
- Versão 0.0.88 (10d0940) publicada 22/10 17:02 UTC. Fase 1: 33/36 checkboxes.
- RESTAM 3 tasks humanas: 8187b1f6 (demo no celular), 7acbab78 (call com Rodrigo), 99563d4a (revisão de evidências).## [0.0.89–0.0.90] - 2026-10-22 — FASE 2 INICIADA: ficha de perfil e classificação do produtor
- Base: escopo do guardanapo aprovado pelo Diogo (artifacts/escopo_sistema_vendas_agrospy.md) — Fase 2 = ficha de perfil, classificação de potencial/época, apoio de IA, destaque da revisita, indicadores semanais.
- Migração 0035: 5 campos novos em produtores — perfil_tecnologia (adepto/parcial/nao_adepto), perfil_ap (faz/fez/nunca), perfil_estrutura (texto), status_comercial (potencial/nao_potencial/cliente), epoca_efetividade (texto). Aditivos, regras da Fase 1 mantidas. Prova: PATCH com os 5 campos 200; valor inválido 400.
- Tela (0.0.90): ficha do produtor com os 5 campos novos no formulário de edição (2 selects de perfil, estrutura em texto, classificação e época). VAZIO e abrirEdicao/salvarEdicao atualizados.
- fase-2.md criado com 6 tasks (f2-001 a f2-006), incluindo apoio de IA com revisão obrigatória do usuário (nada entra sem revisão — regra do guardanapo).
- Versões: 0.0.89 (6c70ee2) e 0.0.90 (be9f973) publicadas 22/10.
- NOTA: as 3 tasks humanas da Fase 1 (demo 8187b1f6, call 7acbab78, evidências 99563d4a) continuam abertas — aguardam o Diogo/Rodrigo; a Fase 2 segue em paralelo.
## [0.0.91–0.0.96] - 2026-10-28 — Fase 2: classificação na visita, indicadores semanais e destaque da revisita
- f2-002 (0.0.91 a6b7673): classificar potencial/não e época DIRETO no formulário da visita (select + campo), aplicado ao produtor ao salvar; falha de classificação não derruba a visita.
- f2-005 (0.0.92 ac93e2c): os 3 indicadores semanais do guardanapo na Visão do gestor — prospecções, visitas com potencial (cruza status do produtor) e oportunidades criadas, com comparação vs semana anterior e semana de segunda a domingo (Brasília).
- BUG DE BASE (0.0.93/0.0.94 88f0b69/e351d2f): as coleções de negócio nasceram SEM created/updated — filtrar por período dava 400 e ordenar por -created também. Migração 0036 adiciona as datas autodate nas 5 coleções; 0037 faz backfill (visitas→data, oportunidades→criado_em_aparelho/visita de origem/proxy da próxima ação). Provas: filtro por created 200, sort -created 200, datas preenchidas em todos os registros.
- BUG (0.0.95 71b1317): a Visão do gestor mostrava IDs no lugar dos nomes para perfil GESTÃO — a listRule de vinculos só permitia Administrador ou o próprio. Migração 0038 inclui acesso_gestao em list/view (create/update seguem só do Administrador). Prova na tela: nomes aparecem.
- f2-004 (0.0.96 3edfbec): Destaque da revisita na ficha — demandas atendíveis na época atual (parser de "set-dez", "09", "setembro"), última conversa, necessidades e acordos da última visita. Prova na tela: card exibindo "1 demanda(s) atendível(is) agora" com a demanda e a última conversa.
- RESTA f2-003 (resumo com IA): precisa de decisão do Diogo — depende de provedor de IA com chave de API e da regra de revisão humana. Não implementado sem autorização.

## [0.0.97–0.0.98] - 2026-10-29 — SPEC-2-001 / task 0b522b2b: fila de rascunhos (CONCLUÍDA)
- Migração 0039: coleção `rascunhos` com todos os campos da SPEC (empresa, autor, origem app_audio/app_texto/arquivo_gravador/drive, midia protegida 25 MB, texto_original, chave_dedup única, hash_conteudo único por empresa, id_local, criado_em_aparelho, status com os 7 valores, transcricao, proposta JSON, produtor, motivo_falha, tentativas, visita_criada, confirmado_por, confirmado_em, created/updated). Regras: list/view = autor ou Gestão/Administrador da empresa; create = autor + admin/gestão/comercial; update = mesma da leitura; delete = null (RN-29, RN-35).
- Hook `rascunhos_update.js`: campos controlados pelo servidor travados na API (empresa, autor, origem, midia, chave_dedup, hash_conteudo, status, transcricao, proposta, visita_criada, confirmado_por, confirmado_em) — as rotas usam $app.save e não passam por hook de request.
- Frontend (0.0.98): serviço `rascunhos.ts` (listar, contarParaRevisar, buscar, descartar) e tela `/rascunhos` com status, produtor sugerido, transcrição/texto, motivo de falha e descarte com confirmação; item "Rascunhos" no menu (Operador não vê).
- PROVAS RED 1 (CA-2-04) todas verdes: Rumo lista 0 e abre 404; autor tenta mudar status pela API → 400 "O campo status só pode ser alterado pelo sistema"; gestão lista (1); Operador cria → 400. Tela verificada no navegador com o rascunho de teste.
- Versões: 0.0.97 (fc8ef87) e 0.0.98 (40e4af9) publicadas 29/10 13:32 e 13:33 UTC.

## [0.0.99–0.0.100] - 2026-10-29 — SPEC-2-001 / task 68c2ec27: confirmar, corrigir ou descartar (CONCLUÍDA)
- Rota `POST /backend/v1/rascunhos/{id}/confirmar` (API v0.36: handler `e`, `e.auth`, `e.request.pathValue`, `e.requestInfo().body`, `$apis.requireAuth`): confere autor/Gestão-Administrador da empresa (RN-29/RN-30), exige status `pronto_para_revisar`, valida que a visita é da mesma empresa e tem `id_local = rasc-<id>`, copia a mídia para `visitas.audio`, grava confirmado/visita_criada/confirmado_por/confirmado_em. Idempotente: já confirmado devolve a visita existente.
- Serviço `confirmacao-rascunho.ts`: grava visita/oportunidades pela API da fase 1 com o token do usuário (todas as regras e hooks valem — o servidor nunca cria visita por $app.save), com `id_local` determinístico (`rasc-<id>`, `rasc-<id>-<n>`) e verificação prévia de existência; `prepararDados` valida produtor/assuntos/destino/oportunidade/motivo antes de enviar.
- BURACO DE SEGURANÇA ACHADO E FECHADO (0.0.100): o CREATE aceitava `status` arbitrário — dava para nascer um rascunho já `pronto_para_revisar`, pulando transcrição e validação. Novo hook `rascunhos_create.js` força `recebido`, `tentativas 0` e limpa visita_criada/confirmado_por/confirmado_em/motivo_falha. Prova: criar forçando "pronto_para_revisar" → gravado `recebido`.
- PROVAS: rota confirmar 200 com visita; segunda chamada devolve `ja_confirmado: true` (mesma visita); segunda visita com o mesmo id_local → 400 (índice único); rascunho não-pronto → 400 com mensagem clara.
- Versões: 0.0.99 (3e9fedc) e 0.0.100 (7894984) publicadas 29/10.

## [2026-10-29, tarde] — BLOQUEIO TÉCNICO no meio da SPEC-2-001
- O conector do Skip passou a responder **Forbidden** em todas as chamadas (leitura, escrita, status do projeto). Não é erro de código: é o conector perdendo autorização no meio da sessão. A ÚLTIMA operação que chegou ao servidor foi a publicação da versão **0.0.100 (7894984)**, com a coleção `rascunhos`, o hook de create e a rota de confirmação.
- O que ficou pronto e provado ANTES do bloqueio (no ar, v0.0.100):
  - 0b522b2b **fila de rascunhos** — coleção 0039 com todas as regras da SPEC, hook de campos travados, tela `/rascunhos` e item de menu. RED 1 verde (Rumo lista 0 / abre 404; autor não muda status pela API; gestão vê; operador bloqueado).
  - 68c2ec27 **confirmar/corrigir/descartar** — rota `/backend/v1/rascunhos/{id}/confirmar` (API v0.36: `e.auth`, `e.request.pathValue`, `$apis.requireAuth`), serviço `confirmacao-rascunho.ts` gravando pela API da fase 1 com `id_local` determinístico. Provado: confirmar 200, repetir devolve a mesma visita (`ja_confirmado: true`), segunda visita com o mesmo `id_local` → 400.
  - **Buraco de segurança fechado** — o CREATE aceitava `status` arbitrário (dava para nascer `pronto_para_revisar`, pulando transcrição). Hook `rascunhos_create.js` força `recebido`. Provado.
- O que NÃO foi entregue por causa do bloqueio: **5f42475d** (rota `/processar` com transcrição Groq + proposta `$ai.chat`), **6b4bcbde** (gravação offline do áudio), e portanto o teste `abc5e491`.
- Nota de transparência: tentei 6 vezes reenviar a rota de processamento; a falha é do conector, não do arquivo (a mesma chamada já havia funcionado minutos antes com outros arquivos).

## [0.0.105–0.0.108] - 2026-10-29 — SPEC-2-001 / task 5f42475d: áudio → rascunho (CONCLUÍDA)
- **Diagnóstico antes do código** (regra do Diogo: precisão, não chute). Três rotas de diagnóstico rodadas no servidor provaram o mecanismo real, e derrubaram duas suposições minhas:
  - `$filesystem.fileFromRecord()` **não existe** no runtime (TypeError) — a rota que eu ia publicar quebraria 100% das transcrições;
  - `require('fs')` e `ReadFile` **não existem**;
  - `$os.readFile(caminho)` **existe e lê os bytes** (25.807 bytes conferidos); caminho = `dataDir() + '/storage/' + collection.id + '/' + record.id + '/' + nome`;
  - o Skip **não transcreve áudio** (nenhuma menção a áudio/whisper no guia de IA) — confirma o Groq previsto na SPEC;
  - `TRANSCRICAO_API_KEY` já estava no cofre (cadastrada 14:10).
- Rota `POST /backend/v1/rascunhos/{id}/processar` (0.0.105): texto_original dispensa transcrição; senão Groq whisper-large-v3 com multipart montado byte a byte (o `$http.send` não tem `files`/`form`); depois `$ai.chat` (fast) só JSON; validação no servidor (ids da empresa, linha ativa, data ≥ hoje, valores de lista da fase 1); campos incertos marcados; falha conta tentativa e volta para `recebido`, 3ª vira `falhou`.
- **PROVA REAL (GREEN 1)**: áudio com voz sintética → transcrição "Visita ao teste produtora, falamos de sementes de pastagem e da correção do solo. Volto no dia 5 de novembro para levar a proposta." → proposta com assuntos, destino `nova_oportunidade`, linha, próxima ação e data **2026-11-05**; produtor vazio e marcado em `campos_incertos` (a IA não reconheceu — comportamento correto da SPEC).
- **FALHA SILENCIOSA ACHADA E CORRIGIDA (0.0.106)**: a rota de confirmar engolia o erro da cópia do áudio (`catch` + console.error) — a visita era confirmada **sem o áudio**. Agora a cópia é verificada e, se falhar, a confirmação é recusada com mensagem clara, sem perder o rascunho.
- **PROVA REAL (GREEN 2)**: confirmar 200; segunda chamada devolve `ja_confirmado: true` com a mesma visita; áudio copiado para `visitas.audio` e **baixado íntegro: 74.133 bytes = 74.133 bytes do original**.
- Tela de revisão `/rascunhos/:id` (0.0.108): transcrição visível, produtor com aviso de "a IA não identificou", assuntos editáveis, destino, linha, descrição, próxima ação e data; botões Confirmar / Descartar / Voltar. Verificada no navegador com rascunho real.
- Achados de cadastro (para o teste do Diogo): `produtores.origem` aceita **somente** `outro` entre os valores testados (`indicacao`, `prospeccao`, `evento`, `site` recusados) e exige `municipio` + `origem` — a tela de cadastro precisa conferir isso antes do teste de campo.
- Versões: 0.0.105 (d06b382), 0.0.106 (510a3e2), 0.0.108 (eb9dc7b) publicadas 29/10.

## [0.0.109–0.0.111] - 2026-10-29 — SPEC-2-001: gravação offline, duplicata clara e rotina
- **Botão "Gravar pós-visita"** (`GravarPosVisita.tsx`): grava pelo microfone; com internet cria o rascunho e chama `/processar`; sem internet guarda no aparelho e sobe sozinho quando a conexão volta (escuta `online`). Mostra "N gravação(ões) aguardando envio".
- **Fila de áudio** (`audio-offline.ts`): store próprio no IndexedDB (o DB subiu para a versão 2 sem perder a fila da fase 1), SHA-256 do áudio em base64 calculado no aparelho (`crypto.subtle.digest`) — a mesma regra do `hash_conteudo` do servidor; `chave_dedup = id_local` para subir uma vez só.
- **Rotina de 10 min** (`rascunhos_rotina.js`): devolve a `recebido` o que travou em `transcrevendo` há mais de 15 min e marca `falhou` o que estourou 3 tentativas — nada fica preso sem aparecer na tela com "Tentar de novo".
- **DUPLICATA COM RESPOSTA CLARA (0.0.110)** — antes o índice único devolvia erro técnico (`validation_not_unique` em `empresa`/`hash_conteudo`), que o app mostraria como "Failed to create record". Agora o hook de create responde **409** com mensagem legível: "Esta gravação já foi enviada." (mesma pessoa) ou "Esta gravação já foi enviada por outra pessoa da empresa." — e **não abre o rascunho alheio** (devolve `rascunho: ''`).
- **Fila trata 409 como enviado** (0.0.111): limpa o item e não conta como falha (CA-2-05).
- **PROVAS**: mesma `chave_dedup` → 409 com mensagem; mesmo `hash_conteudo` com chave nova → 409 sem expor o rascunho de outro autor.
- **NÃO PROVADO AINDA**: o GREEN 3 (desligar a rede, gravar e religar) exige o teste no aparelho — o código está no ar, a prova é do teste do Diogo.
- Pendente de decisão do Diogo: retenção dos áudios (RN-50, proposta de 30 dias) e o teste final `abc5e491`.
- Versões: 0.0.109 (b48fd38), 0.0.110 (1aa2a57), 0.0.111 (d242efd) publicadas 29/10.

## [2026-10-29, fim do dia] — Tela verificada e estado da SPEC-2-001
- Tela `/rascunhos` verificada no navegador: botão "Gravar pós-visita" presente, contador de rascunhos prontos, cada item com transcrição e os botões "Revisar e confirmar" / "Descartar".
- Tela `/rascunhos/:id` verificada: transcrição visível, aviso "a IA não identificou, escolha" no produtor (campo incerto), assuntos preenchidos e editáveis, destino, linha de negócio, descrição, próxima ação e data pré-preenchidos.
- **4 de 5 subtarefas da SPEC-2-001 concluídas**: 0b522b2b (fila), 68c2ec27 (confirmar/descartar), 5f42475d (áudio→rascunho). A 6b4bcbde tem o código no ar e depende da prova no aparelho.
- **Falta o teste do Diogo** (abc5e491) e a resposta sobre o prazo de guarda dos áudios (RN-50, proposta de 30 dias).

## [0.0.112] - 2026-10-29 — SPEC-2-001 / RN-50: retenção dos áudios
- Rotina diária `retencao_rascunhos` (03:30 UTC = 00:30 Brasília):
  - rascunho `descartado` ou `falhou` há mais de 30 dias perde `midia`, `transcricao`, `texto_original` e `proposta` — fica só o registro de que existiu;
  - rascunho `confirmado` perde a `midia` **somente** depois de conferir que `visitas.audio` está preenchido; se a visita não existir ou estiver sem áudio, o arquivo é preservado (é a única cópia).
- Prazo de 30 dias é o padrão proposto na SPEC; o Diogo confirma no teste final (abc5e491).
- Versão 0.0.112 (ea9bda3) publicada 29/10 17:23 UTC.
- **Estado da SPEC-2-001**: 4 de 5 subtarefas concluídas (fila, confirmar/descartar, áudio→rascunho, retenção). A 6b4bcbde (gravar sem internet) tem o código no ar; a prova do modo avião é do teste no aparelho. Falta só o teste do Diogo (abc5e491).

## [fim do dia 29/10] — Onde a SPEC-2-001 parou
- **No ar e provado (v0.0.112, ea9bda3)**: fila de rascunhos, revisar/confirmar/descartar, áudio→rascunho com transcrição real do Groq, gravação sem internet (código), retenção de 30 dias, duplicata com resposta clara (409).
- **Pendente**: a rota `retomar` ("Tentar de novo" do rascunho `falhou`) foi escrita em `pocketbase/hooks/rascunhos_retomar.js` mas **não chegou a ser publicada** — o apply_changes falhou e o status do projeto não respondeu no fim da sessão. Ao reconectar: publicar esse arquivo, ligar o botão na tela e rodar a prova.
- **Falta o teste do Diogo** (abc5e491): gravar sem sinal, conferir o rascunho, confirmar e ver a visita na ficha; e responder o prazo de guarda dos áudios (RN-50).
- **Achados de cadastro para o teste**: `produtores.origem` aceita só `outro` entre os testados, e `municipio`+`origem` são obrigatórios — a tela de cadastro precisa cobrir isso ou o vendedor trava no campo.

## [0.0.114–0.0.120] - 2026-10-30 — SPEC-2-001 fechada para o teste do Diogo
- **Rota `descartar`** (0.0.115): o status é campo travado pela API, então o descarte passa pela rota nova (`POST /backend/v1/rascunhos/{id}/descartar`) — antes o botão dava erro. Prova: 200 `descartado`; rascunho já confirmado é recusado.
- **Rota `retomar`** ("Tentar de novo"): a rota não carregava no deploy (404 real no log do servidor) — causa raiz: o arquivo antigo continuava registrado junto do novo (conflito de rota detectado pelo QA). Reescrita em `rascunho_tentar_novo.js` e publicada. Prova: rascunho `falhou` (3 tentativas, motivo "Transcricao recusada HTTP 400" com áudio inválido proposital) → `retomar` 200 → `recebido` com tentativas 0.
- **Botão "Tentar de novo"** na tela Rascunhos (só aparece em `falhou`): chama `retomar` + `processar` na hora; se falhar, a rotina de 10 min assume.
- **Botão "Gravar pós-visita" na ficha do produtor** (0.0.115) — antes só na tela Rascunhos.
- **Caminho de falha provado de ponta a ponta**: áudio inválido → 3 tentativas com motivo claro → `falhou` → "Tentar de novo" volta para `recebido`. Nada se perde.
- Diagnósticos temporários removidos (diag_arquivo, diag_bytes, diag_os, diag_rotas).
- Versões: 0.0.114 c142128 · 0.0.115 40b059e · 0.0.116 549d045 · 0.0.117 764de97 · 0.0.119 311ff0d · 0.0.120 a0fc83a (publicada 30/10 15:03 UTC).
- **SPEC-2-001 PRONTA PARA O TESTE HUMANO (abc5e491)** — faltam só o teste do Diogo e o prazo de guarda dos áudios.
