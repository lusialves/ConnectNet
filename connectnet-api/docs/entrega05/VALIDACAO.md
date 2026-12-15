# ConnectNet - Registro de Validação | Entrega 05

**Data:** 13/12/2026**Data:** 13/12/2026**Data:** 13/12/2026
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

## Pendências

* Preservar o package-lock.json já atualizado neste ZIP (body-parser 2.4.0 e qs 6.17.2).
* Publicar os projetos no GitLab, a API no Render e a UI na Vercel.
* Executar, se desejado, as suítes adicionais de banco e navegador em ambiente compatível; não confundir com a validação manual já realizada.
* Configurar o banco remoto e verificar a integração, permissões e persistência online.
* Conferir a conclusão dos cartões do Trello e preencher o PDF com os endereços reais.

Registro elaborado com base nos resultados de terminal e nas capturas de tela apresentados durante a validação. Não representa execução de testes remotos nem certificação de segurança.
