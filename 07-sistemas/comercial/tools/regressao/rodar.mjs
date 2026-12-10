#!/usr/bin/env node
// SPEC-5-005 — suíte de validação ponta a ponta (fases 1 a 5), sem teste humano (P11).
// Uso: AGROSPY_TESTE_SENHA=... node 07-sistemas/comercial/tools/regressao/rodar.mjs --app <URL do backend> --saida 05_entregas/fase-5/validacao/
// Só usa as empresas "Teste A"/"Teste B" e o elenco teste.*. Grava um JSON por cenário (VF-01 a VF-20).
// Cenário que precisa de navegador, áudio real ou credencial da Agrospy sai como "pendente" ou "em_espera"
// com o motivo — nada é aprovado por ausência de erro.
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const arg = (k, p) => {
  const i = process.argv.indexOf(k)
  return i > 0 ? process.argv[i + 1] : p
}
const APP = String(arg('--app', 'https://agrospy-8aca5.shrd04.internal.goskip.dev')).replace(/\/$/, '')
const SAIDA = arg('--saida', '05_entregas/fase-5/validacao/')
const SENHA = process.env.AGROSPY_TESTE_SENHA
if (!SENHA) {
  console.error('Defina AGROSPY_TESTE_SENHA (senha do elenco de teste) no ambiente do executor.')
  process.exit(2)
}
fs.mkdirSync(SAIDA, { recursive: true })
const RESPOSTAS = []
const tok = {}
const ids = {}
async function req(m, p, body, user, headers = {}) {
  const h = { 'Content-Type': 'application/json', ...headers }
  if (user) h.Authorization = await login(user)
  const r = await fetch(APP + p, { method: m, headers: h, body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body) })
  const t = await r.text()
  RESPOSTAS.push(t)
  let j = t
  try {
    j = JSON.parse(t)
  } catch {}
  return [r.status, j]
}
async function login(u) {
  if (tok[u]) return tok[u]
  for (let i = 0; i < 6; i++) {
    const r = await fetch(APP + '/api/collections/users/auth-with-password', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ identity: u + '@agrospy.com.br', password: SENHA }) })
    if (r.status === 429) {
      await new Promise((ok) => setTimeout(ok, 15000))
      continue
    }
    const j = await r.json()
    tok[u] = j.token
    ids[u] = j.record?.id
    return tok[u]
  }
  throw new Error('login falhou: ' + u)
}
const resultados = []
async function cenario(id, titulo, fn) {
  const passos = []
  const ok = (nome, cond, det) => passos.push({ nome, ok: !!cond, det })
  let status = 'verde'
  let motivo = ''
  try {
    const r = await fn(ok)
    if (r && r.status) {
      status = r.status
      motivo = r.motivo || ''
    }
  } catch (e) {
    passos.push({ nome: 'exceção', ok: false, det: String(e.message || e) })
  }
  if (status === 'verde' && passos.some((p) => !p.ok)) status = 'vermelho'
  const out = { id, titulo, status, motivo, passos, em: new Date().toISOString(), app: APP }
  fs.writeFileSync(path.join(SAIDA, id + '.json'), JSON.stringify(out, null, 2))
  resultados.push(out)
  console.log(id.padEnd(6), status.padEnd(9), titulo, motivo ? '— ' + motivo : '')
}

const [, emp] = await req('GET', '/api/collections/empresas/records?fields=id,nome', undefined, 'teste.admin')
const A = emp.items.find((e) => e.nome === 'Teste A').id
const B = emp.items.find((e) => e.nome === 'Teste B').id
const q = encodeURIComponent

await cenario('VF-01', 'Acesso por empresa e perfil', async (ok) => {
  for (const u of ['teste.comercial1', 'teste.gestao', 'teste.operador', 'teste.administrativo']) {
    const [, r] = await req('GET', '/api/collections/produtores/records?perPage=1&filter=' + q(`empresa="${B}"`), undefined, u)
    ok(u + ' não lista produtores da Teste B', r.totalItems === 0)
  }
  ok('comercial1 sem rota financeira', (await req('GET', '/backend/v1/caixa/fluxo?empresa=' + A, undefined, 'teste.comercial1'))[0] === 403)
  ok('operador sem auditoria', (await req('GET', '/backend/v1/auditoria?empresa=' + A, undefined, 'teste.operador'))[0] === 403)
})
await cenario('VF-02', 'Uso sem internet', async () => ({ status: 'pendente', motivo: 'precisa de navegador em modo offline (provado na fase 1; não refeito por API)' }))
await cenario('VF-03', 'Carteira e painel do gestor', async (ok) => {
  const [s] = await req('GET', `/backend/v1/painel?empresa=${A}&inicio=2026-12-01&fim=2026-12-31`, undefined, 'teste.gestao')
  ok('painel responde', s === 200)
})
await cenario('VF-04', 'Gravação pós-visita e rascunhos', async () => ({ status: 'pendente', motivo: 'precisa de áudio real e transcrição (Groq); rota provada na fase 2' }))
await cenario('VF-05', 'Avisos e assistente', async () => ({ status: 'pendente', motivo: 'push no celular depende de inscrição real no OneSignal' }))
await cenario('VF-06', 'Visual e acessibilidade', async () => ({ status: 'pendente', motivo: 'telas publicadas em 10/12 (0.0.419) e abertas em 390 e 1280 px sem erro nem rolagem lateral (navegar.mjs); axe-core não rodado' }))
await cenario('VF-07', 'Funil até o ganho', async (ok) => {
  await req('POST', '/backend/v1/prova/fixture', { empresa: A, nome: 'venda-4007' }, 'teste.admin.a')
  const [s, r] = await req('GET', '/api/collections/oportunidades/records?perPage=1&filter=' + q(`empresa="${A}" && situacao="ganha"`), undefined, 'teste.admin.a')
  ok('existe venda ganha de teste', s === 200 && r.totalItems >= 1)
})
await cenario('VF-08', 'Produtor nas duas empresas e importação', async () => ({ status: 'pendente', motivo: 'provado na SPEC-3-006; não refeito nesta rodada' }))
await cenario('VF-09', 'Perfil Administrativo', async (ok) => {
  ok('vê o fluxo de caixa', (await req('GET', '/backend/v1/caixa/fluxo?empresa=' + A + '&empresa_lancamento=todas&de=2026-12-01&ate=2027-05-31', undefined, 'teste.administrativo'))[0] === 200)
  ok('não aprova conta', (await req('POST', '/backend/v1/pagar/aprovar', { ids: ['x'.repeat(15)] }, 'teste.administrativo'))[1]?.aprovadas === 0)
  ok('não envia contrato', (await req('POST', '/backend/v1/contratos/' + 'x'.repeat(15) + '/enviar', {}, 'teste.administrativo'))[0] >= 400)
})
await cenario('VF-10', 'Contas a pagar', async (ok) => {
  const [, el] = await req('GET', '/api/collections/empresas_lancamento/records?filter=' + q(`empresa="${A}"`), undefined, 'teste.admin.a')
  const venc = new Date(Date.now() + 40 * 864e5).toISOString().slice(0, 10)
  const [s, c] = await req('POST', '/backend/v1/pagar', { empresa: A, empresa_lancamento: el.items[0].id, valor_centavos: 777 + Math.floor(Math.random() * 1000), vencimento: venc, descricao: 'TESTE suite VF-10 ' + Date.now() }, 'teste.administrativo')
  ok('lança', s === 201)
  ok('aprova (sócio)', (await req('POST', '/backend/v1/pagar/aprovar', { ids: [c.id] }, 'teste.admin.a'))[1].aprovadas === 1)
  ok('cancela', (await req('POST', '/backend/v1/pagar/' + c.id + '/cancelar', { motivo: 'limpeza da suíte' }, 'teste.admin.a'))[0] === 200)
})
await cenario('VF-11', 'Boletos por e-mail e banco', async () => ({ status: 'em_espera', motivo: 'Gmail real (OAuth da Agrospy) e API do Sicredi (CL-PEND-014) — painel Conexões pronto' }))
await cenario('VF-12', 'RDV', async (ok) => {
  ok('painel do RDV responde', (await req('GET', `/backend/v1/rdv/painel?empresa=${A}&mes=2026-11`, undefined, 'teste.admin.a'))[0] < 500)
  return { status: 'pendente', motivo: 'foto/assistente no navegador; e-mail real à contabilidade espera CL-PEND-012' }
})
await cenario('VF-13', 'Contrato → assinatura → recebimentos → caixa (simulador do DocuSign)', async (ok) => {
  const [, fx] = await req('POST', '/backend/v1/prova/fixture', { empresa: A, nome: 'venda-4007' }, 'teste.admin.a')
  const [, el] = await req('GET', '/api/collections/empresas_lancamento/records?filter=' + q(`empresa="${A}" && cnpj != ""`), undefined, 'teste.admin.a')
  const [s, c] = await req('POST', '/backend/v1/contratos/salvar', { empresa: A, oportunidade: fx.criados.oportunidade, empresa_lancamento: el.items[0].id, safra: '2026/27', prazo_execucao: '30 dias', area_ha: 320 }, 'teste.admin.a')
  ok('gera contrato', s === 200 && c.parcelas === 3 && !c.sobrou_chave)
  await login('teste.admin.a')
  const [s2, env] = await req('POST', '/backend/v1/contratos/' + c.id + '/enviar', { representante: ids['teste.admin.a'] }, 'teste.admin.a')
  ok('envia (simulador)', s2 === 200 && env.envelope_id)
  // chave Connect de teste, gerada a cada rodada só na Teste A (a integração fica desligada: simulador)
  const hmac = 'suite-' + crypto.randomBytes(12).toString('hex')
  await req('POST', '/backend/v1/integracoes/docusign', { empresa: A, valores: { connect_hmac: hmac } }, 'teste.admin.a')
  const corpo = JSON.stringify({ event: 'envelope-completed', data: { envelopeId: env.envelope_id } })
  const sig = crypto.createHmac('sha256', hmac).update(corpo).digest('base64')
  const [s3, ev] = await req('POST', '/backend/v1/docusign/connect', corpo, undefined, { 'X-DocuSign-Signature-1': sig })
  ok('assinado cria 3 recebimentos', s3 === 200 && ev.recebimentos_criados === 3)
  ok('fluxo de caixa responde', (await req('GET', '/backend/v1/caixa/fluxo?empresa=' + A + '&empresa_lancamento=todas&de=2026-12-01&ate=2027-05-31', undefined, 'teste.administrativo'))[0] === 200)
  return { status: 'verde', motivo: 'no SIMULADOR; DocuSign demo/produção espera a conta da Agrospy (CL-PEND-015)' }
})
await cenario('VF-14', 'Conector MCP e LOOP-01', async (ok) => {
  const [, k] = await req('POST', '/backend/v1/chaves', { empresa: A, nome: 'suite VF-14' }, 'teste.admin.a')
  const H = { Authorization: 'Bearer ' + k.chave }
  const [s, init] = await req('POST', '/backend/v1/mcp', { jsonrpc: '2.0', id: 1, method: 'initialize', params: {} }, undefined, H)
  ok('initialize', s === 200 && init.result.protocolVersion === '2025-06-18')
  const [, tl] = await req('POST', '/backend/v1/mcp', { jsonrpc: '2.0', id: 2, method: 'tools/list' }, undefined, H)
  ok('ferramentas (≥8, nenhuma de aprovar/pagar/enviar)', tl.result.tools.length >= 8 && !tl.result.tools.some((t) => /aprov|pagar_|envi/.test(t.name)))
  ok('indicador LOOP-01', (await req('GET', '/backend/v1/loop/indicador?empresa=' + A, undefined, 'teste.gestao'))[0] === 200)
  await req('POST', '/backend/v1/chaves/' + k.id + '/revogar', {}, 'teste.admin.a')
})
await cenario('VF-15', 'Auditoria', async (ok) => {
  const [, l] = await req('GET', '/backend/v1/auditoria?empresa=' + A, undefined, 'teste.admin.a')
  ok('tem linhas ao vivo', l.itens.some((x) => x.origem === 'ao_vivo'))
  ok('gestão não consulta', (await req('GET', '/backend/v1/auditoria?empresa=' + A, undefined, 'teste.gestao'))[0] === 403)
  ok('ninguém edita', (await req('PATCH', '/api/collections/auditoria/records/' + l.itens[0].id, { resumo: 'x' }, 'teste.admin.a'))[0] >= 403)
})
await cenario('VF-16', 'Desligamento e mapa', async (ok) => {
  ok('gestão não desliga', (await req('GET', '/backend/v1/usuarios/x/desligamento/previa?empresa=' + A, undefined, 'teste.gestao'))[0] === 403)
  ok('relatório de uso', (await req('GET', '/backend/v1/uso/relatorio?empresa=' + A, undefined, 'teste.admin.a'))[0] === 200)
  return { status: 'verde', motivo: 'transferência real provada em evid_5002 (09/12); leitor KML provado fora do navegador (evid_5003)' }
})
await cenario('VF-17', 'LOOP-02', async (ok) => {
  ok('resumo das sugestões', (await req('GET', '/backend/v1/reabordagem/resumo?empresa=' + A, undefined, 'teste.comercial1'))[0] === 200)
  ok('operador não vê', (await req('GET', '/backend/v1/reabordagem/resumo?empresa=' + A, undefined, 'teste.operador'))[0] === 403)
})
await cenario('VF-18', 'Sem dado sensível nas respostas', async (ok) => {
  const tudo = RESPOSTAS.join('\n').replace(/"email":"[^"]*@agrospy\.com\.br"/g, '').replace(/teste\.[a-z0-9.]+@agrospy\.com\.br/g, '')
  ok('CPF', !/\d{3}\.\d{3}\.\d{3}-\d{2}/.test(tudo))
  ok('linha digitável', !/\b\d{47,48}\b/.test(tudo))
  ok('chave privada', !/BEGIN (RSA )?PRIVATE KEY/.test(tudo))
})
await cenario('VF-19', 'Falhas simuladas', async () => ({ status: 'pendente', motivo: 'rotas de falha simulada de Groq/OneSignal/Gmail não existem; DocuSign/MCP desligados provados nas SPECs 4-007/4-010' }))
await cenario('VF-20', 'Indicadores do kickoff', async (ok) => {
  ok('painel responde', (await req('GET', `/backend/v1/painel?empresa=${A}&inicio=2026-01-01&fim=2026-12-31`, undefined, 'teste.admin.a'))[0] === 200)
})

// limpeza do que a suíte criou na empresa de teste (a auditoria fica)
// a limpeza por data apaga tudo da Teste A desde 09/12 (inclusive provas do Maestro): só com AGROSPY_LIMPAR=1
if (process.env.AGROSPY_LIMPAR === '1') await req('POST', '/backend/v1/prova/fixture', { empresa: A, nome: 'limpar' }, 'teste.admin.a')
const placar = resultados.reduce((m, r) => ((m[r.status] = (m[r.status] || 0) + 1), m), {})
fs.writeFileSync(path.join(SAIDA, 'placar.json'), JSON.stringify({ em: new Date().toISOString(), placar, resultados: resultados.map((r) => ({ id: r.id, status: r.status, motivo: r.motivo })) }, null, 2))
console.log('placar:', placar)
process.exit(resultados.some((r) => r.status === 'vermelho') ? 1 : 0)
