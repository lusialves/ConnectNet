# ConnectNet - Projeto API | Entrega 05

A API REST do ConnectNet concentra a autenticação, as regras de negócio e o acesso ao banco de dados do sistema de gerenciamento de provedores de internet.

---

## Funcionalidades (MVP)

* Sessões autenticadas e permissões por perfil.
* Gerenciamento de clientes, planos, faturas e chamados.
* Geração de mensalidades, registro de pagamentos e exportação CSV.
* Persistência MySQL/MariaDB ou demonstração em memória.

## Arquitetura e Tecnologias

Node.js 22 ou superior, Express, mysql2 e JavaScript. Endpoints com prefixo `/api/v1`. A pasta `frontend/` contém a interface para execução local integrada; o projeto UI independente é utilizado na Vercel.

## Estrutura do Projeto

```text
connectnet-api/
├── backend/
├── database/schema.sql
├── docs/
├── frontend/
├── tests/
├── .env.example
├── .gitignore
├── package-lock.json
├── package.json
├── render.yaml
└── README.md
```

## Como Executar o Projeto

Na raiz deste projeto (pasta `connectnet-api/` quando estiver no repositório geral), com Node.js 22 ou superior, instale as dependências:

```bash
npm ci
```

Para iniciar em modo demo, sem banco de dados, deixe `DB_MODE=demo` no `.env` ou não crie esse arquivo. Para persistência, siga a seção de configuração do banco antes de iniciar.

```bash
npm start
```

Para desenvolvimento com reinicialização automática ao editar arquivos, utilize `npm run dev`. Mantenha o terminal aberto enquanto o servidor estiver em execução; interrompa com `Ctrl + C`.

Acesse `http://127.0.0.1:3000/login.html` ou `http://127.0.0.1:3000/api/v1/saude`. Sem `.env`, o modo demo utiliza dados fictícios voláteis. Com `DB_MODE=mysql`, o servidor usa o banco configurado e os registros permanecem após reiniciar. A documentação de rotas está em [API.md](docs/API.md) e [OpenAPI](docs/openapi.json).

## Configuração do Banco de Dados (MySQL)

### Ambiente local

1. Inicie um servidor MySQL/MariaDB compatível (por exemplo, pelo XAMPP).
2. Crie o `.env` a partir do modelo somente se ainda não existir. No CMD do Windows:

   ```cmd
   if not exist .env copy .env.example .env
   ```

   Em PowerShell:

   ```powershell
   if (-not (Test-Path .env)) { Copy-Item .env.example .env }
   ```

3. Ajuste os parâmetros de conexão à sua instalação. Exemplo local, sem credenciais reais:

   ```dotenv
   DB_MODE=demo
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=connectnet_entrega5
   DB_EXISTING=false
   DB_SSL=false
   COOKIE_SECURE=false
   UI_ORIGIN=
   SEED_PASSWORD="SUA_SENHA_LOCAL_DE_TESTE"
   ```

4. Para inicializar um banco novo e exclusivo do projeto, execute:

   ```bash
   npm run db:setup
   ```

   O script cria a estrutura SQL e insere exemplos se não houver registros em `plano`, `cliente` ou `usuario`. O usuário do banco deve possuir os privilégios necessários. O script não migra bancos anteriores; não é necessário repeti-lo para iniciar um banco já configurado.

5. Altere `DB_MODE=mysql` no `.env`, salve e execute `npm start`.

A estrutura contém cinco tabelas: `plano`, `cliente`, `usuario`, `fatura` e `chamado`. Sessões são mantidas em memória do servidor e expiram após o prazo configurado (8 horas por padrão) ou quando o processo é reiniciado. No modo MySQL, os registros de negócio permanecem no banco. O `SEED_PASSWORD` define a senha inicial das contas fictícias durante o primeiro setup; alterações posteriores nessa variável não modificam senhas já gravadas.

## Validação e testes

Na raiz deste projeto, com as dependências de desenvolvimento instaladas (`npm ci`):

```bash
npm audit
npm test
npm run test:integration
```

| Comando | Finalidade |
| --- | --- |
| `npm test` | 25 testes da API em modo demo por padrão |
| `npm run test:integration` | Teste HTTP local entre dois servidores, com proxy, sessão e API |
| `npm run test:mysql:api` | Testes da API com MySQL/MariaDB compatível |
| `npm run test:mysql` | Suíte da API e testes adicionais de integridade; exige MySQL 8+ (não MariaDB) |
| `npm run test:ui` | Testes automatizados de interface |
| `npm run test:proxy` | Testes de interface via proxy |
| `npm run test:ui:mysql` | Testes de interface com banco de teste |

Antes dos três testes de interface, instale o navegador do Playwright:

```bash
npx playwright install chromium
```

Os testes com banco criam e removem schemas temporários `connectnet_test_*`. Utilize uma instância isolada de teste com privilégios CREATE/DROP DATABASE e `DB_EXISTING=false`. Nunca execute essas suítes contra produção. As suítes adicionais não são pré-requisitos para iniciar a aplicação.

Em 13/12/2026, os 25 testes da API em modo demo passaram após a atualização das dependências, e a auditoria NPM reportou zero vulnerabilidades. A revisão adicional repetiu os testes da API e o teste HTTP com sucesso. A persistência após reiniciar o servidor foi confirmada no XAMPP. As suítes automatizadas adicionais de banco e navegador e a implantação remota ainda não foram confirmadas. Consulte [VALIDACAO.md](docs/entrega05/VALIDACAO.md).

## Publicação no Render

Provisione um banco MySQL externo compatível, com usuário próprio e acesso de rede permitido a partir do Render. O arquivo `render.yaml` não provisiona o banco.

### Configuração do serviço

Crie um Web Service conectado ao repositório Git. Se utilizar o repositório geral, selecione `connectnet-api` como Root Directory. Se utilizar o repositório exclusivo da API, deixe esse campo vazio. A configuração abaixo corresponde ao serviço criado manualmente pelo painel; `render.yaml` é uma referência de implantação, não um serviço já publicado.

| Campo | Valor |
| --- | --- |
| Runtime | Node |
| Build Command | `npm ci --omit=dev` |
| Start Command | `npm start` |
| Health Check Path | `/api/v1/saude` |

### Variáveis de ambiente

Configure diretamente no painel do Render, nunca no Git:

| Variável | Valor ou orientação |
| --- | --- |
| `NODE_VERSION` | `22.16.0`, conforme `render.yaml` |
| `HOST` | `0.0.0.0` |
| `DB_MODE` | `mysql` |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | Dados do banco remoto provisionado |
| `DB_EXISTING` | `true`, para um banco previamente provisionado |
| `DB_SSL` | `true` quando o provedor exigir TLS; use `DB_SSL_CA` se necessário, sem desativar a verificação do certificado |
| `DB_INIT` | `true` na primeira inicialização de um banco exclusivo e vazio; depois altere para `false` ou remova |
| `SEED_PASSWORD` | Senha exclusiva com no mínimo 12 caracteres, diferente da senha demo, para inicializar contas fictícias |
| `COOKIE_SECURE` | `true` |
| `UI_ORIGIN` | Origem HTTPS real da Vercel, sem barra final; pode ficar vazia na verificação inicial de saúde da API |

O Render define `PORT` automaticamente. Após a primeira inicialização, confira o endpoint `/api/v1/saude` no endereço HTTPS atribuído ao serviço. Configure o proxy da UI com essa URL. Depois de publicar a UI, atualize `UI_ORIGIN`, reaplique a configuração do serviço e teste o login pelo domínio da Vercel.

Use apenas dados fictícios e encaminhe as credenciais de avaliação por canal privado. O `.env.example` pode ser versionado como modelo local; `.env`, `node_modules/`, tokens e senhas reais devem permanecer fora do repositório.

## Links

- Repositório histórico: [ConnectNet – GitHub](https://github.com/lusialves/ConnectNet).
- Planejamento: [Trello – ConnectNet](https://trello.com/b/iS5eRal6/connetnet).
- Repositório API no GitLab e URL do Render: pendentes de publicação e validação.

A API é parte do projeto acadêmico ConnectNet, desenvolvido para o curso de Tecnologia em Sistemas para Internet da UESPI (EAD – UAPPI), Polo Jerumenha.
