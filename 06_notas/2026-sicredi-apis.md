# Sicredi — APIs da conta PJ (CL-PEND-014)

**Status:** pedido a enviar ao gerente em 02/12/2026. Resposta ainda não recebida.
**Enquanto isso:** `config_banco.modo = sem_integracao` em todos os tenants. Vale a lista aprovada da SPEC-4-002 (o sócio paga pelo app do Sicredi). Nenhuma rotina de banco roda.

## Pergunta pronta para o gerente

> Bom dia. Preciso saber se a conta PJ da Agrospy Consultoria (CNPJ da AgroSpy e da AgroSmart) tem acesso às APIs do Sicredi e como habilito:
>
> 1. **DDA** — consulta dos boletos registrados contra o CNPJ. A conta tem API para isso ou só pelo internet banking?
> 2. **Pagamento de boletos** — existe API para enviar um lote de pagamentos aprovados, ou o pagamento é só pelo app/internet banking?
> 3. Se existir API: qual o ambiente de homologação (sandbox), como peço as credenciais e se exige certificado digital de cliente (mTLS).
> 4. Quem é o contato técnico do banco para eu tirar dúvidas da integração.
>
> Não preciso de acesso a saldo nem a extrato — só DDA e envio de pagamento aprovado.

## O que já está pronto no sistema (não depende da resposta)

- `config_banco` por tenant, com `modo`, `dda_ativo`, `pagamento_ativo`, contas e observação.
- Selo "Banco não integrado — pague pelo app do Sicredi com a lista aprovada" nas telas.
- Rota de envio que **só aceita Administrador logado e só conta `aprovada`** (RN-132).
- Recusa de reenvio da mesma conta enquanto houver envio `agendado`, `pago` ou `verificar`.
- Leitura do DDA com deduplicação pela chave do boleto (RN-131).
- Provado em 02/12/2026: conta `lancada` → 409; aprovada → enviada; reenvio → 409; DDA não roda em `sem_integracao` e não duplica em `homologacao`.

## O que muda quando a resposta chegar

1. Credenciais no cofre (`SICREDI_*`) — só o Administrador cadastra.
2. Trocar a linha única que hoje devolve o resultado simulado pela chamada oficial (`$http.send`, timeout 30 s).
3. Homologar no sandbox e só depois o Administrador muda para `producao` (RN-135: "os próximos envios vão para o banco de verdade").
4. Se exigir mTLS com certificado de cliente e o runtime não permitir, fica registrado como não viável e a lista aprovada continua sendo o caminho.
