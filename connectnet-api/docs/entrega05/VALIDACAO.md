# ConnectNet - Registro de Validação | Entrega 05

**Validação local:** 13/12/2026
**Ambiente:** Windows, Node.js v24.18.0, XAMPP (módulo MySQL na porta 3306).

## Validação funcional no navegador

| Operação | Evidência observada |
| --- | --- |
| Login administrativo | Painel carregado com dados de demonstração |
| Cadastro de cliente | Total de clientes ativos de 2 para 3 |
| Cadastro de plano | Total de planos de 3 para 4 |
| Pagamento | Recebimentos de R$ 89,90 para R$ 199,80; saldo pendente de R$ 109,90 para R$ 0,00 |
| Chamados | Um chamado resolvido; abertos/em atendimento de 2 para 1 |
| Exportação CSV | Arquivo aberto no Excel com as duas faturas pagas |
| Perfis | Administrador, suporte e cliente acessados com menus específicos |

## Testes automatizados e dependências

Após `npm audit fix`, o terminal apresentou duas dependências atualizadas, 81 pacotes auditados e zero vulnerabilidades reportadas. `npm test` executou 25 testes em modo demo: 25 aprovados, zero falhas, zero ignorados. Tempo informado: 5963,2153 ms. O servidor voltou a iniciar normalmente.

O teste de integração HTTP entre dois servidores locais foi aprovado na preparação do pacote, antes da atualização de dependências no computador de validação. Na revisão adicional do ZIP atualizado, `npm test` (25/25) e `npm run test:integration` (1/1) passaram com Node.js 22.16.0 e as dependências incluídas no arquivo. O teste automatizado visual foi bloqueado pela política do navegador do ambiente de revisão.

## Persistência local

Banco independente: `connectnet_entrega5`.

| Tabela | Inicial | Após cadastro |
| --- | ---: | ---: |
| chamado | 2 | 2 |
| cliente | 3 | 4 |
| fatura | 2 | 2 |
| plano | 3 | 3 |
| usuario | 5 | 6 |
| Total | 15 | 17 |

O cadastro criou um cliente e sua conta de acesso. A permanência do cliente após reiniciar o servidor foi confirmada pelo responsável pela execução. Não foi realizada migração dos bancos anteriores.

## Validação complementar em 15/12/2026

### Testes automatizados locais

| Comando | Resultado |
| --- | --- |
| `npm ci` e `npm audit` | 81 pacotes auditados; 0 vulnerabilidades reportadas |
| `npm test` | 25/25 aprovados em modo demo |
| `node --test tests/demo-dates.test.cjs` | 8/8 aprovados |
| `npm run test:integration` | 1/1 aprovado (proxy, sessão, CSRF, CRUD e CSV) |
| **Total** | **34 aprovados, 0 falhas** |

### Ambiente online

- UI: https://connectnet-connectnet-ui.vercel.app/
- API: https://connectnet-api-t6so.onrender.com
- Persistência: TiDB Cloud, modo `mysql`, com TLS.
- A equipe informou que os registros permaneceram após reiniciar o Render; não foi disponibilizada uma segunda exportação do banco após o reinício.

### Evidências funcionais online

| Evidência | Resultado observado |
| --- | --- |
| 01–03 | Painel administrativo, cadastro e atualização de cliente |
| 04 | Cadastro de plano |
| 05 | Geração de duas faturas; duas já existentes preservadas |
| 06–07 | Registro de pagamento e download do CSV |
| 08 | Cadastro de chamado |
| 09–10 | Perfil cliente: plano, fatura própria e menus restritos |
| 11–12 | Perfil suporte: painel e listagem de chamados; opções de edição sem exclusão |
| 13–14 | Layout em tela reduzida: painel e login |

Veja [evidências online](evidencias-online/). Foram ocultados dados de contato, identificação do cliente de teste e campos de credenciais nas cópias destinadas à documentação; originais permanecem com a equipe.

### Conferência do banco remoto

| Tabela | Inicial esperado | Exportação de 15/12/2026 |
| --- | ---: | ---: |
| chamado | 2 | 3 |
| cliente | 3 | 4 |
| fatura | 2 | 4 |
| plano | 3 | 4 |
| usuario | 5 | 6 |
| **Total** | **15** | **21** |

Fonte: [CSV exportado do TiDB](evidencias-online/15-contagem-tidb.csv). O painel final registra R$ 229,80 em recebimentos e R$ 249,80 a receber, totalizando R$ 479,60.

## Limitações e verificações finais

- As suítes adicionais automatizadas de banco e navegador não foram confirmadas. A validação online foi manual, apoiada em capturas e relato da equipe.
- O isolamento de dados e as permissões foram testados pela API local e observados na interface online; não houve auditoria integral dos endpoints remotos.
- Revisar o usuário de banco com permissões mínimas, as evidências históricas e o acesso do professor aos repositórios privados. Não publicar credenciais reais.
- O plano gratuito do Render pode suspender o serviço por inatividade; sessões em memória podem expirar em reinicializações, sem perda dos registros de negócio.
- Conferir cartões do Trello e entregar PDF com os links oficiais. Ajuste visual de espaçamento no título móvel deve ser conferido após aplicação.

Registro consolidado em 16/12/2026 com base nas saídas do terminal, capturas, CSV e confirmação da equipe. Não constitui certificação de segurança.
