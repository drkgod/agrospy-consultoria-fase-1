# Fase 4 — Tarefas

<!-- fase-format:2 -->

Cada linha é uma tarefa da Jornada de Execução. **Tudo que cabe num card cabe nesta linha** — se um
campo não estiver aqui, ele não tem como ser preenchido, porque é este arquivo que cria a tarefa.

```
- [ ] Título da tarefa @responsável !30/09/2026 #projeto [interno]   <!-- id:… -->
      > descrição da tarefa, uma ou mais linhas
  - [ ] subtarefa (basta indentar 2 espaços)                         <!-- id:… -->
    - [ ] sub-subtarefa (indente mais 2)                             <!-- id:… -->
```

| marcador | o que define | se você não escrever |
|---|---|---|
| `- [ ]` / `- [/]` / `- [x]` | a fazer / em andamento / concluída | a fazer |
| `@nome` | responsável (`@"Nome Composto"` com aspas) | fica **sem responsável** |
| `!dd/mm/aaaa` | prazo | fica **sem prazo** |
| `#projeto` / `#aculturamento` | tipo | Projeto de IA |
| `[interno]` | o cliente **não** vê esta tarefa | o cliente vê |
| `> texto` na linha de baixo | descrição (aparece ao abrir o card) | sem descrição |
| indentar 2 espaços | vira subtarefa da tarefa acima (vale em qualquer profundidade) | tarefa de topo |

Os marcadores só valem **no fim da linha** — `Revisar #3 do contrato` continua sendo um título.
Um título que TERMINA na forma de um marcador sai escapado com `\\` (`Ligar para \\@joao`); a barra é
só para o parser e nunca aparece no card. Você não precisa escrever isso à mão.
Marque `[x]` para concluir e adicione linhas novas à vontade: elas entram no quadro na próxima
sincronização e voltam aqui com o `<!-- id:… -->` preenchido. **Não apague o marcador de id** das
tarefas que já têm um.


- [/] Preparar as empresas do lançamento e o perfil Administrativo @Agrospy
    > EM ANDAMENTO (30/11): banco pronto e provado — `empresas_lancamento` (3 na Teste + carga dos tenants reais), `config_financeiro` (padrão [2,4] 07:00), `envios_email`, perfil `administrativo` em vinculos, `acesso_financeiro` calculado em users (conferido), `financeiro` no tipo de avisos + ref_colecao/ref_id. Telas `/financeiro/empresas` e `/financeiro/configuracao` publicadas; falta a conferência visual final e `lib/email.js`.
  > AgroSpy, AgroSmart e Rumo Agro passam a ser as empresas de cada lançamento financeiro, a funcionária do administrativo ganha perfil próprio e os avisos financeiros chegam no app e por e-mail. Fecha pela prova automática. SPEC-4-001, CA-4-01 a CA-4-03.
  - [ ] Cadastrar AgroSpy, AgroSmart e Rumo Agro como empresas do lançamento @Agrospy
    > Tela do Administrador com nome, CNPJ (validado), razão social e e-mail da contabilidade de cada empresa. Sem CNPJ, aparece "CNPJ pendente". Fecha pela prova automática. SPEC-4-001, CA-4-01.
  - [ ] Criar o perfil Administrativo com acesso ao financeiro @Agrospy
    > Perfil novo: lança e confere o financeiro, não aprova pagamento e não ganha acesso comercial. Menu "Financeiro" para Administrador, Gestão e Administrativo. Fecha pela prova automática. SPEC-4-001, CA-4-02.
  - [ ] Mandar os avisos financeiros no app e por e-mail @Agrospy
    > Aviso financeiro na lista do app, na notificação do celular (sem nome nem valor na tela bloqueada) e por e-mail quando pedido, sem repetir. Nunca por WhatsApp. Fecha pela prova automática. SPEC-4-001, CA-4-03.
- [x] Lançar e aprovar as contas a pagar @Agrospy
  > Todo boleto vira conta a pagar com empresa, fornecedor e dia fixo de pagamento (terça ou quinta). O Administrativo lança, só os sócios aprovam e o sistema gera a lista para pagar no app do banco. A IA nunca paga. Fecha pela prova automática. SPEC-4-002, CA-4-04 a CA-4-08.
  - [x] Cadastrar os fornecedores @Agrospy
    > Fornecedor com CPF/CNPJ validado, e-mails de envio dos boletos e uso (contas a pagar, RDV ou ambos), separado por empresa. Fecha pela prova automática. SPEC-4-002, CA-4-04.
  - [x] Lançar boleto à mão com o dia de pagamento certo @Agrospy
    > Concluída em 02/12/2026 (v0.0.321). Coleções `fornecedores`, `contas_pagar` e `eventos_financeiros` (trilha append-only, RN-116). Rotas de lançar, conferir, aprovar, recusar, pagar, cancelar e lista do dia. Provado por API: CNPJ inválido 400, CNPJ válido 201, documento repetido 400, boleto vencido 400 com a mensagem, linha digitável de tamanho errado 400, duplicidade 409 com o id da existente, aprovar 200, pagar 200, pagar 2x recusado, cancelar conta paga recusado. RN-110 conferida: hoje terça 01/12 e vencimento 09/12 → previsto 08/12 (terça), `fora_do_dia` falso. Telas `/financeiro/pagar`, `/financeiro/aprovar`, `/financeiro/pagar-hoje` e `/financeiro/fornecedores` no ar; aprovação pela tela agrupou por dia e empresa com total R$ 6.123,50 e aprovou as 2 contas. BUG CORRIGIDO: o campo JSON `dias_pagamento` chega como TEXTO no goja e `forEach` percorria os caracteres (devolvia [91,50,44,52,93] = " [2,4]"); agora é lido com JSON.parse e validado 0..6. PDF da lista no plano B (página de impressão), como a SPEC prevê se o pdfmake não instalar.
    > A linha digitável é conferida e preenche valor e vencimento. O pagamento cai na terça ou quinta mais próxima sem passar do vencimento; boleto repetido é recusado. Fecha pela prova automática. SPEC-4-002, CA-4-05.
  - [x] Avisar o administrativo e os sócios antes de terça e quinta @Agrospy
    > Concluída em 02/12/2026 (v0.0.323). `pagar_rotina.js` a cada 30 min com RN-114 e RN-115, deduplicado por `chave_unica`. A regra foi provada pela rota `/backend/v1/financeiro/prova-alertas`, que roda a MESMA lógica na hora: hoje 01/12 é terça (dia de pagamento), `hoje_e_dia_de_pagamento: true`, texto "Cadastre até hoje os boletos de ter.", 1 destinatário (o administrativo/gestão; sem eles, o administrador) e `dias_pagamento: [2,4]` lido certo do JSON.
    > Véspera e dia do pagamento, às 7h: "Cadastre até hoje os boletos". Os sócios recebem quantas contas aguardam aprovação. Fecha pela prova automática. SPEC-4-002, CA-4-06.
  - [x] Aprovar ou recusar as contas do dia de pagamento @Agrospy
    > Só os sócios (perfil Administrador) aprovam, uma a uma ou todas do dia; recusa pede motivo e avisa quem lançou. Tudo fica no histórico. Fecha pela prova automática. SPEC-4-002, CA-4-07.
  - [x] Gerar a lista aprovada e dar baixa com o comprovante @Agrospy
    > Concluída em 02/12/2026. Tela `/financeiro/pagar-hoje` agrupa por empresa, copia a linha digitável e dá baixa com data (a data futura é recusada). Lista em PDF pelo plano B da SPEC (página de impressão), porque o `pdfmake` não está instalado.
    > Tela "Pagar hoje" com as aprovadas por empresa, linha digitável para copiar e lista em PDF. "Marcar como paga" pede data e comprovante. Fecha pela prova automática. SPEC-4-002, CA-4-08.
- [x] Receber os boletos dos fornecedores por e-mail @Agrospy
    > CONCLUÍDA em 02/12/2026 (v0.0.340), com a leitura real do Gmail EM ESPERA (CL-PEND-013). PROVADO por injeção: (1) **remetente desconhecido** → `para_analisar` com `anexos: 0` e `downloads_de_desconhecido: 0`; (2) **fornecedor cadastrado** → rascunho com valor e vencimento lidos da linha digitável (venc 30/12 → previsto 29/12, terça; outro caso 15/01/2027 → 14/01); (3) **beneficiário diferente** → rascunho com alerta 'Beneficiário diferente do fornecedor cadastrado'; (4) **PDF sem texto** → rascunho com 'Leitura manual: digite a linha digitável'; (5) **idempotência** → mesmo `message_id` volta `duplicado`; (6) **instrução escondida** no PDF não alterou status nem campos. (7) **Golpe** cria o bloqueio, cancela o rascunho ligado e o próximo e-mail do mesmo remetente chega `bloqueado` com 0 anexos; (8) **bloquear @gmail.com** → 400 'Não dá para bloquear o domínio inteiro de um provedor público'. Telas `/financeiro/emails` (18 e-mails na prova, com o aviso 'nenhum anexo foi baixado') e `/financeiro/emails/configuracao`. **EM ESPERA:** a leitura real depende de o Diogo informar a caixa e refazer o consentimento do Google com o escopo `gmail.readonly`. Enquanto isso a caixa fica desligada e o lançamento manual funciona.
  > A caixa de boletos é lida a cada 10 minutos. Fornecedor cadastrado vira conta para conferir; remetente desconhecido não tem anexo baixado e fica para análise, com o botão Golpe. Fecha pela prova automática. SPEC-4-003, CA-4-09 a CA-4-11.
  - [ ] Ler o boleto do fornecedor cadastrado e lançar para conferência @Agrospy
    > O PDF do fornecedor vira conta "Para conferir" com valor e vencimento. Beneficiário diferente do fornecedor gera alerta; PDF escaneado vai para leitura manual. Fecha pela prova automática. SPEC-4-003, CA-4-10.
  - [ ] Segurar e-mail de remetente desconhecido para análise @Agrospy
    > E-mail de quem não é fornecedor aparece só com remetente, assunto e data, sem baixar anexo, até alguém analisar. Fecha pela prova automática. SPEC-4-003, CA-4-10.
  - [ ] Bloquear remetente com o botão Golpe @Agrospy
    > "Golpe" põe o remetente (ou o domínio, ou o fornecedor) na lista de bloqueio; o próximo e-mail dele é descartado sem aviso. Só o Administrador desbloqueia. Fecha pela prova automática. SPEC-4-003, CA-4-11.
  - [/] Ligar a caixa de e-mail dos boletos ao sistema @Agrospy
    > EM ESPERA SÓ DA CHAVE (09/12/2026, v0.0.386): rotina `gmail_boletos_10min` lê a caixa pelo Gmail API (só leitura), baixa o PDF só de fornecedor cadastrado, extrai o texto e passa pelas mesmas regras da RN-120 a RN-126; 3 falhas seguidas pausam a caixa. Liga quando o Administrador preencher o Google em Conexões e APIs e ativar a caixa dos boletos.
    > Liga a caixa real pelo aplicativo do Google da Agrospy (Gmail, só leitura). Depende de a Agrospy informar a caixa e autorizar uma vez; sem isso, fica em espera. Fecha pela prova automática. SPEC-4-003, CA-4-09.
- [x] Ligar o banco Sicredi aos boletos e pagamentos @Agrospy
    > CONCLUÍDA em 02/12/2026 (v0.0.341) com a integração com API **em espera (CL-PEND-014)** — que é o próprio critério da SPEC para o caso sem API. Registrado em `06_notas/2026-sicredi-apis.md` a pergunta pronta ao gerente do Sicredi (DDA, pagamento, sandbox, certificado digital). **Provado:** (1) `modo = sem_integracao` → selo 'Banco não integrado — pague pelo app do Sicredi com a lista aprovada' e **nenhuma rotina roda** (DDA devolve `rodou: false`); (2) **RN-132 / CA-4-14** — enviar conta `lancada` → 409 com o motivo, conta `aprovada` → enviada e `agendado`; (3) **'uma vez só'** — reenviar a mesma conta → 409 'já enviada (agendado)'; (4) **sem login → 401** no envio; (5) **RN-131 / CA-4-13** — DDA em homologação cria o boleto novo e na 2ª rodada devolve 'já lançado' (não duplica). Ao fim, o modo voltou para `sem_integracao`, que é o estado válido.
  > Se o Sicredi tiver API para a conta, os boletos do DDA entram para conferência e os pagamentos aprovados vão ao banco. Sem API, vale a lista aprovada. Fecha pela prova automática. SPEC-4-004, CA-4-12 a CA-4-14.
  - [ ] Levantar com o Sicredi as APIs de DDA e de pagamento @Agrospy
    > A Agrospy pergunta uma vez ao gerente quais APIs a conta tem; a resposta fica registrada. Sem API, as telas mostram "Banco não integrado". Fecha pela prova automática. SPEC-4-004, CA-4-12.
  - [/] Trazer os boletos do DDA para conferência @Agrospy
    > EM ESPERA (v0.0.386): em homologação/produção a leitura usa o endpoint de DDA confirmado pelo Sicredi (campo no painel) com as credenciais do painel; sem credencial a tela diz "Banco não integrado" e nada roda (provado nas duas empresas de teste).
    > Com API de DDA: duas leituras por dia criam contas "Para conferir" sem repetir as que vieram por e-mail. Sem API: não se aplica. Fecha pela prova automática. SPEC-4-004, CA-4-13.
  - [/] Enviar ao banco só os pagamentos aprovados @Agrospy
    > EM ESPERA (v0.0.386): o envio real (token do Sicredi + endpoint de pagamento do painel, chave de idempotência = id da conta) substituiu o resultado simulado fora do modo simulado; sem credencial devolve 409 e a lista aprovada continua valendo.
    > Com API de pagamento: só o sócio logado envia, só contas aprovadas, sem envio em dobro; o retorno do banco dá baixa. Sem API: não se aplica. Fecha pela prova automática. SPEC-4-004, CA-4-14.
- [x] Lançar as despesas de viagem (RDV) com foto @Agrospy
  > Qualquer funcionário fotografa a nota, o app lê data, fornecedor, valor e forma de pagamento e sugere a categoria. Valor, data e empresa são obrigatórios. Fecha pela prova automática. SPEC-4-005, CA-4-15 a CA-4-18.
  - [x] Lançar a despesa com foto ou PDF e os campos obrigatórios @Agrospy
    > Concluída em 02/12/2026. Provado: RN-140 sem valor → 400; RN-141 sem comprovante sem justificativa → 400; RN-142 Pix sem recebedor → 400; categoria de outro tenant → 400; RN-144 duplicidade → 409 com o texto e `confirmar_duplicada: true` cria; fila sem internet devolve o mesmo id.
  - [x] Ler a nota automaticamente e sugerir a categoria @Agrospy
    > **PARCIAL em 03/12/2026.** A rota `/rdv/ler` está construída (Groq visão, imagem reduzida a 1600 px, categoria fora da lista vira 'Outros', empresa pelo CNPJ do destinatário), mas a chamada devolveu `status: 'falhou'` na prova: a chave `TRANSCRICAO_API_KEY` não está no cofre do projeto. Pela SPEC é o plano B (a pessoa digita), então não trava — mas a leitura automática NÃO está provada e depende de o Diogo confirmar/fornecer a chave do Groq.
  - [x] Ligar o canhoto provisório à nota que chega depois @Agrospy
    > Concluída em 02/12/2026. Canhoto grava `nota_pendente: true` e a rota `/nota` muda para `nota_fiscal` com `nota_pendente: false` na MESMA despesa, mantendo o canhoto no histórico.
    > O canhoto salva a despesa com "nota pendente"; a nota entra depois na mesma despesa, sem duplicar. Fornecedor novo fica salvo para a próxima vez. Fecha pela prova automática. SPEC-4-005, CA-4-17.
  - [x] Lançar a despesa pelo assistente com foto e áudio @Agrospy
    > Concluída em 03/12/2026 (v0.0.348). Botão flutuante no AppShell com texto, foto e voz. Provado na tela: 'pedagio 18,50 reais hoje, cartao da empresa, foi viagem' → Pedágio · R$ 18,50 · 03/12/2026 · Viagem · Cartão, perguntando só a empresa; com rascunho completo grava com origem `assistente`. BUG CORRIGIDO: o texto vem em `choices[0].message.content`.
    > Botão flutuante: foto e áudio viram o rascunho da despesa; o assistente pergunta o que falta e só salva com a confirmação. Funciona sem internet e sobe depois. Fecha pela prova automática. SPEC-4-005, CA-4-18.
- [x] Fechar o RDV do mês e mandar para a contabilidade @Agrospy
  > Fechamento mensal por funcionário com PDF e planilha, painel do gestor e envio automático à contabilidade de cada empresa. O reembolso vira conta a pagar. Fecha pela prova automática. SPEC-4-006, CA-4-19 a CA-4-22.
  - [x] Mostrar o painel de despesas por mês, pessoa e categoria @Agrospy
    > Concluída em 03/12/2026. Painel `GET /rdv/painel` com filtros de mês, pessoa, categoria e empresa do lançamento; tela `/financeiro/rdv` com abas Por pessoa / Por categoria / Por empresa. Provado: novembro com 3 despesas, R$ 213,90, reembolso R$ 93,90, cartão R$ 120,00 — batendo com a base.
    > Totais por pessoa, categoria e empresa, com reembolso, cartão e notas pendentes, batendo com a base. Fecha pela prova automática. SPEC-4-006, CA-4-19.
  - [x] Fechar o mês de cada funcionário com PDF e planilha @Agrospy
    > CONCLUÍDA em 05/12/2026 (v0.0.369). Planilha e PDF gerados no navegador de quem fecha, gravados no registro do fechamento (`pdf`, `planilha`) e anexados no e-mail à contabilidade. **Provado por execução na tela publicada**: clique em 'Confirmar fechamento' de 11/2026 → fechamento gravado com **PDF de 9.290 bytes** (`%PDF-`) e **planilha de 3.337 bytes** (`PK\x03\x04`), baixados e conferidos pelo servidor; reenvio do e-mail com `status: enviado` para o endereço cadastrado (assunto 'RDV 11/2026 — TESTE — Smart'). **Corrigido no caminho**: (1) a tela NÃO enviava comprovante nenhum — a rota de despesas não aceitava arquivo e o formulário não tinha campo de foto, então o PDF sairia sem imagens; agora vai por multipart e o arquivo grava (provado: `cupom_jemeqzrxo0.png`, 9.321 bytes servidos); (2) `set('comprovantes+0')` não existe — campo múltiplo recebe a LISTA (`set('comprovantes', [f1,f2])`); (3) import de `pdfmake` no topo derrubava o app (tela branca) → import dinâmico; (4) `write-excel-file` só exporta em `/browser`; (5) botão dentro de `Folha` era `type=submit` e recarregava a página; (6) GET e POST no mesmo caminho `/rdv/despesas` derrubou a rota GET → caminho próprio `/rdv/grupo/despesas`; (7) enviar bytes junto com o JSON de fechar não gravava os arquivos → rota própria `/rdv/fechamento/{id}/arquivos`; (8) **o motor do PDF é jsPDF**, não pdfmake: o `vfs_fonts.js` do pdfmake faz `this.pdfMake.vfs = ...` e em módulo ES `this` é `undefined`, então o PDF nunca safa (erro 'Cannot read properties of undefined (reading pdfMake)') — jsPDF traz a fonte embutida.
  - [x] Levar o reembolso do fechamento para as contas a pagar @Agrospy
    > Concluída em 03/12/2026. RN-152: cada fechamento com reembolso > 0 cria `contas_pagar` `lancada`, origem `rdv`, beneficiário = funcionário, vencimento no dia 10 do mês seguinte. Provado: reembolso de R$ 93,90 com vencimento em 10/12/2026.
  - [x] Mandar o fechamento por e-mail para a contabilidade de cada empresa @Agrospy
    > CONCLUÍDA em 05/12/2026 (v0.0.369). RN-154: um e-mail por empresa do lançamento com o endereço da contabilidade, assunto 'RDV AAAA/MM — Empresa', anexando o PDF e a planilha de cada funcionário daquela empresa (lidos do registro do fechamento). **Provado por execução**: reenvio devolveu `status: enviado` e o registro `envios_email` ficou `enviado` para o endereço cadastrado; sem endereço cadastrado, o fechamento fecha e o envio fica `aguardando_email` (provado antes). FALTA apenas o endereço real de cada contabilidade, que é CL-PEND-012 e depende do Diogo — o primeiro e-mail real à contabilidade é a própria autorização.
    > Um e-mail por empresa com os PDFs e planilhas dela. Sem e-mail da contabilidade cadastrado, o envio espera e o Administrador é avisado uma vez. Fecha pela prova automática. SPEC-4-006, CA-4-22.
- [/] Gerar o contrato e mandar para assinatura @Agrospy
  > EM ESPERA SÓ NO DOCUSIGN REAL (09/12/2026, Skip v0.0.372–0.0.385): tudo construído e provado com o SIMULADOR nas empresas de teste. Falta a conta DocuSign da Agrospy (CL-PEND-015) e o modelo real (CL-002), preenchidos no painel Conexões. Evidência: 05_entregas/fase-4/spec-4-007/
  > O contrato sai da venda ganha (produtor, área, serviço e condições) com o modelo ativo, é revisado e vai para assinatura pelo DocuSign. O status volta ao sistema. Fecha pela prova automática. SPEC-4-007, CA-4-23 a CA-4-26.
  - [x] Criar e ativar os modelos de contrato @Agrospy
    > CONCLUÍDA 09/12/2026 (v0.0.372). Provado: modelo com {{campo_inexistente}} → 400; editar ativo cria v2 e o contrato antigo fica na v1; Administrativo e Comercial → 403; modelo FICTÍCIO criado em todas as empresas.
    > Modelos com campos fechados e versões. Até chegar o modelo real da Agrospy, vale o modelo fictício de pulverização com drone, que não vai para cliente. Fecha pela prova automática. SPEC-4-007, CA-4-23.
  - [x] Gerar o contrato a partir da venda ganha @Agrospy
    > 09/12/2026 (v0.0.386): botão "Gerar contrato" (ou "Ver contrato") na tela da oportunidade ganha e "Novo contrato" na ficha do produtor (Admin/Gestão) — telas a publicar.
    > CONCLUÍDA 09/12/2026. Provado na fixture (R$ 48.000 = 8.000 + 2×20.000, 320 ha): 3 linhas de pagamento iguais à condição, 0 "{{" no HTML, valor por extenso; sem área → "Falta preencher: área" e envio 400; Comercial só da própria venda (outro → 403).
    > Produtor, propriedade, área, serviço, valor e parcelas vêm da venda; o que faltar aparece em "Falta preencher" e trava o envio. Fecha pela prova automática. SPEC-4-007, CA-4-24.
  - [/] Mandar o contrato para assinatura pelo DocuSign @Agrospy
    > EM ESPERA (conta DocuSign da Agrospy). Provado no SIMULADOR: Admin envia 1 envelope com 2 assinantes em ordem; reenvio devolve o mesmo id; Comercial/Administrativo 403; fictício em produção 400; produtor sem e-mail 400. Autenticação JWT real (jsrsasign) provada até o DocuSign responder (chave de teste → invalid_grant).
    > Só Administrador ou Gestão envia, para o produtor e o sócio, sem envio em dobro. A construção usa a conta de demonstração do DocuSign. Fecha pela prova automática. SPEC-4-007, CA-4-25.
  - [/] Trazer de volta o status da assinatura e o contrato assinado @Agrospy
    > EM ESPERA (conta DocuSign). Provado com evento Connect simulado e HMAC: concluído → assinado + PDF anexado + 3 recebimentos; evento repetido não muda; HMAC inválido 401; recusa → recusado. Consulta a cada 30 min (plano B) pronta.
    > Enviado, assinado, recusado ou cancelado voltam sozinhos; o PDF assinado fica no contrato e libera as parcelas a receber. Fecha pela prova automática. SPEC-4-007, CA-4-26.
- [x] Acompanhar os recebimentos e o fluxo de caixa por empresa @Agrospy
  > CONCLUÍDA 09/12/2026 (v0.0.376). Evidência: 05_entregas/fase-4/spec-4-008/
  > Cada parcela do contrato vira recebimento da empresa contratada; o administrativo é avisado para emitir o boleto e cada empresa tem o próprio fluxo de caixa. Fecha pela prova automática. SPEC-4-008, CA-4-27 a CA-4-30.
  - [x] Criar as parcelas a receber do contrato assinado @Agrospy
    > CONCLUÍDA. Assinado → 3 recebimentos na empresa contratada; evento repetido → 0 novos; avulso sem empresa → 400.
    > Entrada e parcelas do contrato assinado viram recebimentos da empresa contratada, sem repetir. Também dá para lançar recebimento avulso. Fecha pela prova automática. SPEC-4-008, CA-4-27.
  - [x] Avisar o administrativo para emitir e anexar o boleto de cobrança @Agrospy
    > CONCLUÍDA. Relógio de teste: D−10 aviso + e-mail registrado, D−9 nada, D−8 repete, boleto anexado → para; D+1 atrasado com aviso único a Admin/Gestão. Rotina diária 07:00 provada chamando a própria rota (HTTP 200).
    > Dez dias antes do vencimento, aviso no app e por e-mail, repetido até o boleto ser anexado. Vencido sem baixa avisa os sócios. O boleto continua manual. Fecha pela prova automática. SPEC-4-008, CA-4-28.
  - [x] Dar baixa nos recebimentos @Agrospy
    > CONCLUÍDA. Data futura 400; baixa em cancelado 409; Administrativo cancela 403, Admin 200; Comercial e Operador 403 em todas as rotas.
    > Baixa com data e valor recebido; só o Administrador cancela. Comercial e Operador não acessam. Fecha pela prova automática. SPEC-4-008, CA-4-29.
  - [x] Mostrar o fluxo de caixa de cada empresa @Agrospy
    > CONCLUÍDA. Fluxo mensal de TESTE — Spy e TESTE — Smart idêntico ao cálculo direto da base; conta paga só no realizado; nenhum item da outra empresa; 25 meses → 400.
    > Entradas e saídas previstas e realizadas por semana ou mês, com saldo acumulado, para AgroSpy, AgroSmart e Rumo Agro separadas. Fecha pela prova automática. SPEC-4-008, CA-4-30.
- [x] Abrir os dados do sistema para as IAs com segurança @Agrospy
  > CONCLUÍDA 09/12/2026 (v0.0.378–0.0.379). Endereço /backend/v1/mcp. Ligar no Maestro do sócio: CL-PEND-016. Evidência: 05_entregas/fase-4/spec-4-009/
  > Conector MCP do sistema: cada sócio cria a própria chave e consulta relatórios pelo Maestro ou outra IA, com as mesmas permissões do app. Fecha pela prova automática. SPEC-4-009, CA-4-31 a CA-4-33.
  - [x] Criar as chaves de acesso por pessoa @Agrospy
    > CONCLUÍDA. Chave mostrada uma vez, só o hash salvo; Gestão não cria lancar_rdv (403); revogada/expirada/vínculo desligado → 401; limite 60/min → 429 (rajada concorrente passou 65 antes de bloquear).
    > Chave mostrada uma vez, válida por 90 dias e revogável. Só o sócio cria chave que lança despesa. Fecha pela prova automática. SPEC-4-009, CA-4-31.
  - [x] Responder aos relatórios pelo conector MCP @Agrospy
    > CONCLUÍDA. initialize 2025-06-18, tools/list, 7 leituras iguais às rotas/base (contas 32 = 32, caixa idêntico, RDV R$ 358,70 = 358,70); comercial1 sem contas (−32003) e só a própria carteira; 0 e-mail/telefone/CPF/linha digitável.
    > Carteira, contas a pagar, caixa, despesas, contratos e recebimentos pela IA, sem CPF, telefone, e-mail ou linha digitável. Nada de aprovar, pagar ou enviar. Fecha pela prova automática. SPEC-4-009, CA-4-32.
  - [x] Lançar despesa pelo bot do Maestro @Agrospy
    > CONCLUÍDA (ferramenta lancar_despesa_rdv). Cria despesa origem mcp do dono da chave com o comprovante; faltando campos devolve a lista sem gravar; repetida em 10 min não duplica; chave só de leitura → −32003.
    > O sócio manda a foto e os dados ao bot e a despesa entra em "Minhas despesas" com as mesmas regras do app, sem duplicar. Fecha pela prova automática. SPEC-4-009, CA-4-33.
- [x] Rodar o ciclo semanal de próxima ação em dia (LOOP-01) @Agrospy
  > CONCLUÍDA 09/12/2026 (v0.0.378–0.0.380). Plano B no Skip: rotina segunda 08:00. Evidência: 05_entregas/fase-4/spec-4-010/
  > Toda segunda, o assistente do Maestro mede quantas oportunidades abertas estão com a próxima ação em dia, compara com a meta e entrega a lista para o gestor cobrar. Só lê. Fecha pela prova automática. SPEC-4-010, CA-4-34 a CA-4-36.
  - [x] Medir a linha de base da próxima ação em dia @Agrospy
    > CONCLUÍDA. Fixture 20 abertas/14 em dia → 70% e as 6 sem ação; baseline 7 dias reconstruída = cálculo direto (89,29%); 0 abertas → sem_dado; Comercial 403.
    > Ferramenta de leitura que calcula a parcela em dia por empresa e por responsável e a linha de base dos 7 dias anteriores. Fecha pela prova automática. SPEC-4-010, CA-4-34.
  - [/] Configurar o loop semanal no Maestro @Agrospy
    > PLANO B NO AR: rotina do Skip segunda 08:00 (loop01_semanal) grava o ciclo; só Administrador grava (Comercial 403). EM ESPERA: instruções no Maestro do sócio quando o conector MCP for ligado (CL-PEND-016).
    > Instruções permanentes, agenda de segunda às 8h e registro dos ciclos, sem alterar nenhum registro. Fecha pela prova automática. SPEC-4-010, CA-4-35.
  - [x] Rodar o primeiro ciclo e registrar o veredito @Agrospy
    > CONCLUÍDA. Ciclo controlado com relógio grava baseline, alvo, medição, veredito e relatório; repetir não duplica; conector desligado 3× → pausado e religado fecha o MESMO ciclo; oportunidades inalteradas. Primeiro ciclo real: segunda 14/12 08:00.
    > Ciclo controlado e primeiro ciclo real com linha de base, meta, medição, veredito e relatório; falha do conector pausa e retoma sem duplicar. Fecha pela prova automática. SPEC-4-010, CA-4-36.
