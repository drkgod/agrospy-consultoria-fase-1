# Conexões e APIs — o que o Administrador preenche

Tela: **Configurações → Conexões e APIs** (`/config/conexoes`), só para o Administrador da empresa. Cada empresa (Agrospy, Rumo Agro) tem as próprias chaves.

Regras do painel:
- A chave salva nunca volta para a tela; aparecem só os 4 últimos caracteres.
- Cada integração fica **desligada** até as chaves obrigatórias estarem preenchidas; o botão "Testar conexão" faz só chamada de leitura ou validação.
- Se a chave também existir no cofre do Skip (segredo), vale a do cofre.
- Toda alteração entra na Auditoria, sem o valor.

| Integração | Para quê | Campos obrigatórios | Documentação usada | Teste de conexão |
|---|---|---|---|---|
| Google (Drive e Gmail) | Pasta das gravações a cada 10 min (SPEC-3-001) e caixa dos boletos (SPEC-4-003) | ID do cliente OAuth, chave secreta, refresh token (escopos `drive.readonly` e `gmail.readonly`); ID da pasta; caixa dos boletos | developers.google.com/identity/protocols/oauth2/web-server; Drive API v3 `files.list`/`files.get`; Gmail API `users.getProfile` | troca o refresh token e lê o perfil do Drive/Gmail e o nome da pasta |
| DocuSign | Contratos (SPEC-4-007) | Integration Key, User ID, API Account ID, chave privada RSA; servidor (account-d = demonstração); chave HMAC do Connect | developers.docusign.com — JWT Grant, eSignature REST v2.1 Envelopes, Connect HMAC | JWT Grant + `/oauth/userinfo` (confere a conta e descobre o base URI) |
| Sicredi | DDA e pagamentos (SPEC-4-004) | x-api-key, usuário, código de acesso; cooperativa e posto; endpoints de DDA e pagamento **só quando o banco confirmar** | developer.sicredi.com.br — autenticação `POST /auth/openapi/token` (grant password, cabeçalho x-api-key) | só emite o token; DDA e pagamento continuam desligados até o Sicredi confirmar os endpoints da conta |
| OneSignal | Avisos no celular | App ID, App API Key | documentation.onesignal.com/docs/keys-and-ids | lê a lista de notificações do app (limite 1) |
| Groq | Leitura da nota do RDV e transcrição | Chave da API | console.groq.com/docs | lista os modelos |

Hoje (09/12/2026): OneSignal e Groq já estão no cofre do Skip (aparecem como "Configurada"). Google, DocuSign e Sicredi esperam as chaves da Agrospy.

Endereços que o Administrador vai precisar:
- Connect do DocuSign: `<backend>/backend/v1/docusign/connect` (aparece na própria tela).
- Conector MCP para o Maestro: `<backend>/backend/v1/mcp`, com `Authorization: Bearer agsp_…` (chave criada em Configurações → Conector para IAs).
