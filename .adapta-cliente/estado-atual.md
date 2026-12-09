# Estado atual — Adapta Cliente

- schema_version: adapta-cliente-state/v3
- task_id: pendente (próxima: publicar as telas de 09/12 e rodar os cenários pendentes da SPEC-5-005 no navegador)
- aguardando_teste: nenhuma (P11: sem teste humano)
- em_espera: Drive a cada 10 min e Gmail dos boletos (chaves do Google no painel Conexões); DocuSign real (CL-PEND-015); Sicredi (CL-PEND-014); KML reais (CL-PEND-017); conector MCP no Maestro do sócio (CL-PEND-016)
- em_espera_2: ícone PNG 512×512 gerado (07-sistemas/comercial/assets/icone-512.png) — subir pelo editor do Skip; decisão de go-live (SPEC-5-005)
- executor: Pardal (ETHOS/Maestro)
- owner_informativo: Agrospy
- spec: 04_fase-atual/specs/spec-5-005-validacao-ponta-a-ponta-das-fases-1-a-5.md
- etapa: fases 4 e 5 construídas e provadas por API (09/12/2026); telas novas na prévia, sem publicar; validação final em andamento
- ciclo: continuo — fila única: resto da SPEC-3-003 → SPEC-3-004 → SPEC-3-005 → SPEC-3-006 → fase 4 (fase-4.md) → fase 5 (fase-5.md), sem pedir autorização nem teste entre as tarefas e sem parar entre as fases; o que depender da Agrospy (segredo, KML, contrato, e-mails, API do Sicredi, conta DocuSign) fica em espera e é avisado uma vez no fim
- teste_humano: não se aplica (P11)
- verificacao_automatica: fase 2 concluída em 17/11/2026 (18/18), com evidência no histórico do repositório
- sistema: comercial
- skip_projeto: 64376
- skip_versao: 0.0.385 (09/12/2026) — backend no ar; produção publicada ainda em 0.0.369 (telas novas na prévia)
- ultima_acao: 09/12/2026 [CONSULTORIA] SPECs 4-007 a 4-010 e 5-001 a 5-004 construídas e provadas; painel Conexões e APIs; suíte da 5-005 rodada (12 verdes, 7 pendentes, 1 em espera, 0 vermelhos). Provas em 05_entregas/fase-4 e fase-5. ATENÇÃO MAESTRO: antes de editar fase-4.md/fase-5.md, puxe a versão nova (o commit de 05/12 tinha desfeito marcas de 4-002 a 4-005; restauradas).
- proxima_acao: (1) publicar as telas novas (lista no relatório de 09/12); (2) Administrador preencher as chaves em Configurações → Conexões e APIs; (3) rodar os cenários pendentes da 5-005 no navegador e registrar a decisão de go-live
- atualizado_em: 2026-12-09T15:30:00-03:00
