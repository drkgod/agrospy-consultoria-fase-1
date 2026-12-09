# Fase 5 — Tarefas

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


- [x] Registrar a auditoria das operações críticas @Agrospy
  > CONCLUÍDA 09/12/2026 (v0.0.377–0.0.382). Evidência: 05_entregas/fase-5/spec-5-001/
  > Cada operação crítica (troca de responsável, perfil, aprovação de pagamento, contrato, fechamento de RDV, golpe, chaves de IA) fica registrada com quem e quando, sem edição. Fecha pela prova automática. SPEC-5-001, CA-5-01 a CA-5-03.
  - [x] Gravar a trilha de auditoria das ações críticas @Agrospy
    > CONCLUÍDA. Ganchos na mesma transação (lançar/aprovar/pagar geram 1 linha cada; pagamento com data futura não gera); 58 eventos antigos migrados; varredura de 109 linhas: 0 e-mail/telefone/CPF/linha digitável. Limite: ator vazio nas alterações feitas pela API de registros (vínculos, configurações).
    > Uma linha por ação da lista, na mesma operação, sem dados pessoais; ninguém altera nem apaga. O histórico anterior é copiado. Fecha pela prova automática. SPEC-5-001, CA-5-01 e CA-5-02.
  - [x] Mostrar a auditoria para o Administrador @Agrospy
    > CONCLUÍDA. Tela /config/auditoria; Gestão/Administrativo/Comercial 403; criar/alterar/apagar 403; outro tenant 0; filtro = consulta direta = CSV (10 linhas).
    > Tela com filtros por período, ação e pessoa, detalhe do antes e depois e exportação em CSV. Fecha pela prova automática. SPEC-5-001, CA-5-03.
- [x] Desligar usuário sem perder a carteira @Agrospy
  > CONCLUÍDA 09/12/2026 (v0.0.380–0.0.384). Evidência: 05_entregas/fase-5/spec-5-002/
  > Quem sai da empresa é desligado numa tela só: a carteira vai para outra pessoa com histórico e o acesso é cortado. O relatório de uso orienta os ajustes finais. Fecha pela prova automática. SPEC-5-002, CA-5-04 a CA-5-06.
  - [x] Desligar usuário com transferência da carteira @Agrospy
    > CONCLUÍDA. comercial2: 2 produtores + 9 oportunidades transferidos, 11 linhas de troca, 3 chaves revogadas, sessão antiga 401, chave 401; repetir 400 sem eventos novos; teste.multi perde só a Teste A e a sessão segue; Gestão 403; destino inválido 400; a si mesmo 400. Elenco restaurado depois. 409 do último Administrador verificado só no código (o elenco não tem cenário sem 2º admin).
    > Produtores, oportunidades abertas e ações vão ao destino escolhido; vínculo, chaves, notificações e sessão são cortados. O último Administrador não sai. Fecha pela prova automática. SPEC-5-002, CA-5-04 e CA-5-05.
  - [x] Mostrar o relatório de uso do app @Agrospy
    > CONCLUÍDA. Relatório semanal = consulta direta (despesas app 7 / maestro 1); erro provocado gravado sem valores ("Falhou salvar valor [n] de [e-mail]"). Tempo médio de registro: sem dado até o app mandar iniciado_em.
    > Por semana: quem usa, visitas por origem, tempo do registro, despesas por origem e telas com erro. Fecha pela prova automática. SPEC-5-002, CA-5-06.
- [/] Ver as áreas dos produtores no mapa @Agrospy
  > CONSTRUÍDA 09/12/2026 (v0.0.380/0.0.384). Leitor provado fora do navegador; EM ESPERA a prova na tela publicada e os KML reais (CL-PEND-017). Evidência: 05_entregas/fase-5/spec-5-003/
  > O arquivo KML de cada propriedade vira contorno no mapa da ficha e no mapa da carteira, com nome e área de cada talhão. Fecha pela prova automática. SPEC-5-003, CA-5-07 a CA-5-09.
  - [/] Desenhar as áreas do KML na ficha do produtor @Agrospy
    > 09/12/2026 (v0.0.386): atalho "Mapa das áreas" na ficha do produtor quando há KML — a publicar.
    > Leitor: 3 talhões → 3 polígonos com nomes; KMZ = KML; só ponto → 1 ponto; inválido → erro tratado; área = @turf/area (erro 0,0000%). Cache com hash (409 com hash velho) no servidor. Falta: publicar a tela e abrir na ficha (rota /produtores/:id/mapa).
    > Aba "Mapa" em satélite com os talhões, área calculada e aviso quando difere do cadastro. Aceita KML e KMZ. Fecha pela prova automática. SPEC-5-003, CA-5-07 e CA-5-08.
  - [/] Mostrar o mapa da carteira @Agrospy
    > Tela /mapa construída (só produtores que a pessoa lista; filtro por responsável; toque abre a ficha). Falta publicar e provar no navegador.
    > Produtores da carteira no mapa, coloridos pela classificação, só os que cada pessoa pode ver; o toque abre a ficha. Fecha pela prova automática. SPEC-5-003, CA-5-09.
- [x] Sugerir produtores para reabordar (LOOP-02) @Agrospy
  > CONCLUÍDA 09/12/2026 (v0.0.380–0.0.383). Evidência: 05_entregas/fase-5/spec-5-004/
  > Toda semana, cada vendedor recebe no app até 5 produtores esquecidos com o motivo e a sugestão de abordagem; ele decide. O loop mede quantos viram contato. Fecha pela prova automática. SPEC-5-004, CA-5-10 a CA-5-12.
  - [x] Sugerir com IA os produtores para reabordar @Agrospy
    > CONCLUÍDA. Fixture de 12 produtores: escolhe 3 de prioridade 1, 1 de prioridade 2 e o 5º por ordem; nenhum de outro vendedor; 28 dias e "não é cliente" 180 dias respeitados; máximo 5 por semana; IA desligada → texto da regra. Filtro de saída da IA (link/telefone/instrução → regra) no código.
    > Seleção por regra (sem contato há 60 dias, serviço da safra passada, janela próxima) e texto da IA com o motivo e a abordagem. Fecha pela prova automática. SPEC-5-004, CA-5-10.
  - [x] Mostrar as sugestões e registrar a decisão do vendedor @Agrospy
    > CONCLUÍDA. Aceitar cria a oportunidade "Reabordagem" com próxima ação em hoje+3; descartar exige motivo; Operador e Administrativo 403.
    > Grupo "Sugeridos pela IA" nas prioridades: aceitar cria a ação de reabordar; descartar pede motivo. Nada é enviado ao produtor. Fecha pela prova automática. SPEC-5-004, CA-5-11.
  - [/] Configurar e rodar o ciclo de reativação no Maestro @Agrospy
    > Plano B no ar: rotina segunda 09:00 (conversão + ciclo + novas sugestões). Provado com relógio: contato em 7 dias → virou_contato; 14 dias sem contato → expirada; ciclo grava taxa 16,7%, baseline, alvo 30% e veredito. EM ESPERA: instruções no Maestro do sócio (CL-PEND-016).
    > Conta quantas sugestões viraram visita, oportunidade ou ação em 14 dias, compara com a meta e registra o veredito semanal. Fecha pela prova automática. SPEC-5-004, CA-5-12.
- [/] Validar o sistema inteiro de ponta a ponta @Agrospy
  > EM ANDAMENTO 09/12/2026: suíte montada e rodada. Evidência: 05_entregas/fase-5/validacao/
  > Regressão automática das fases 1 a 5 nas empresas de teste, relatório final com pendências e riscos e a decisão de go-live do Diogo com o consultor. Fecha pela prova automática. SPEC-5-005, CA-5-13 a CA-5-15.
  - [x] Montar a regressão automática das fases 1 a 5 @Agrospy
    > CONCLUÍDA. 07-sistemas/comercial/tools/regressao/rodar.mjs grava um JSON por cenário (VF-01 a VF-20).
    > Um comando roda os 20 cenários de validação contra o app publicado e guarda a evidência de cada um. Fecha pela prova automática. SPEC-5-005, CA-5-13.
  - [/] Rodar a validação e publicar o relatório final @Agrospy
    > Rodada de 09/12: 12 verdes, 7 pendentes (precisam de navegador, áudio real ou das telas publicadas), 1 em espera (Gmail/Sicredi), 0 vermelhos. Falta: publicar as telas e rodar os pendentes no navegador.
    > Rodada final sem falha aberta, com as integrações em espera listadas, e relatório por fase com placar, evidências, pendências e riscos. Fecha pela prova automática. SPEC-5-005, CA-5-14 e CA-5-15.
  - [ ] Registrar a decisão de go-live com o Diogo @Agrospy
    > Último passo do projeto: com o relatório final, o Diogo e o consultor registram se liberam o uso pleno. É decisão, não teste. SPEC-5-005, CA-5-15.
