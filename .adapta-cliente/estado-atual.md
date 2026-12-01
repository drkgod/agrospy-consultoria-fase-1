# Estado atual — Adapta Cliente

- schema_version: adapta-cliente-state/v3
- task_id: pendente (próxima: fase 4, SPEC-4-002 — contas a pagar com aprovação)
- aguardando_teste: nenhuma (P11: sem teste humano)
- em_espera: "Ler a pasta do Drive a cada 10 minutos" (fase 3; falta o aplicativo OAuth do Google no cofre)
- em_espera_2: nada além do Drive
- executor: Pardal (ETHOS/Maestro)
- owner_informativo: Agrospy
- spec: 04_fase-atual/specs/spec-4-002-*.md (próxima, na ordem do 00-INDICE)
- etapa: fase 3 em construção; fases 4 e 5 liberadas na mesma fila (emenda de 23/11/2026)
- ciclo: continuo — fila única: resto da SPEC-3-003 → SPEC-3-004 → SPEC-3-005 → SPEC-3-006 → fase 4 (fase-4.md) → fase 5 (fase-5.md), sem pedir autorização nem teste entre as tarefas e sem parar entre as fases; o que depender da Agrospy (segredo, KML, contrato, e-mails, API do Sicredi, conta DocuSign) fica em espera e é avisado uma vez no fim
- teste_humano: não se aplica (P11)
- verificacao_automatica: fase 2 concluída em 17/11/2026 (18/18), com evidência no histórico do repositório
- sistema: comercial
- skip_projeto: 64376
- skip_versao: 0.0.318 (01/12/2026)
- ultima_acao: 01/12/2026 [MAESTRO] SPEC-3-006 fechada nas 6 subtarefas (selo na ficha, faturamento/e-mail da nota, KML provado) e conferência visual da SPEC-3-003 feita. SPEC-4-001 concluída: banco do financeiro, telas e envio de e-mail provado (lib inline — o runtime não aceita require local).
- proxima_acao: fase 4 — SPEC-4-002 (contas a pagar com aprovação), depois 4-003 a 4-010
- atualizado_em: 2026-12-01T18:30:00-03:00
