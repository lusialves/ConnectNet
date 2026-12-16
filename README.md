# ConnectNet - Sistema de Gerenciamento de Provedor de Internet | Projeto Final

O **ConnectNet** é uma plataforma web de gerenciamento desenvolvida para atender às demandas operacionais de Provedores de Serviços de Internet (ISPs) de pequeno e médio porte. O projeto visa substituir processos manuais e planilhas descentralizadas por um sistema integrado para administrar clientes, planos, faturas e chamados de suporte.
---

## Funcionalidades (MVP)

* **Painel Administrativo Dinâmico (SPA):** Interface de página única com navegação entre módulos, indicadores e menus conforme o perfil autenticado. A sessão é controlada pelo servidor e identificada por um cookie `HttpOnly`.
* **Gestão de Clientes:** Cadastro, edição, listagem, busca e exclusão de assinantes, com vínculo a um plano e criação da conta de acesso do cliente. A exclusão respeita os vínculos com faturas e chamados para preservar o histórico.
* **Gestão de Planos:** Cadastro e administração dos pacotes de internet, incluindo nome, velocidade e valor mensal.
* **Gestão de Faturas:** Emissão individual e geração mensal por competência, acompanhamento de vencimento e situação do pagamento, valores em Reais (R$), controle de duplicidade e **exportação CSV com filtros e permissões por perfil**.
* **Central de Chamados:** Abertura e acompanhamento de tickets com prioridades Baixa, Média e Alta e status Aberto, Em atendimento e Resolvido.
* **Segurança e Autenticação:** Validação de credenciais no servidor, senhas armazenadas com hash `scrypt`, sessão por cookie `HttpOnly` e `SameSite=Strict`, proteção CSRF e permissões por perfil. Clientes acessam somente os seus dados.

---

## Arquitetura e Tecnologias

O sistema utiliza uma arquitetura Cliente-Servidor, com frontend e backend organizados em pastas separadas. Na execução local, o Express serve a interface e a API no mesmo endereço. Para a Entrega 05, a interface e a API foram organizadas em projetos independentes para publicação na Vercel e no Render, respectivamente, mantendo a organização interna da API adotada nas entregas anteriores.

* **Frontend:** HTML5, CSS3 e JavaScript nativo (Vanilla JS), com navegação SPA e consumo assíncrono da API REST por meio de `fetch`.
* **Backend:** Node.js 22 ou superior e Express. A porta padrão é `3000`, e os endpoints utilizam o prefixo `/api/v1`.
* **Banco de Dados:** MySQL/MariaDB, com cinco tabelas relacionais, InnoDB, `utf8mb4` e acesso pelo driver `mysql2`. Na validação local desta entrega foi utilizado o banco `connectnet_entrega5`, no XAMPP.
* **Integração e publicação:** proxy de mesma origem na UI, com encaminhamento das requisições `/api/v1/*` à API. A UI está publicada na Vercel, a API no Render e a persistência utiliza TiDB Cloud (compatível com MySQL), com TLS. A equipe confirmou o acesso e a permanência dos registros após reinicialização da API.

---

## Estrutura do Projeto

```text
ConnectNet/
├── connectnet-api/
│   ├── backend/
│   │   ├── server.js            # Ponto de entrada da aplicação
│   │   ├── scripts/setup-db.js  # Criação do banco e dados de exemplo
│   │   └── src/                 # Autenticação, regras e persistência
│   ├── database/schema.sql      # Cinco tabelas relacionais
│   ├── docs/                    # Documentação da API e testes
│   ├── frontend/                # Interface para execução local integrada
│   ├── tests/                   # Testes da API, banco e interface
│   ├── .env.example             # Modelo das variáveis de ambiente
│   ├── .gitignore
│   ├── package-lock.json
│   ├── package.json
│   ├── render.yaml              # Configuração de publicação da API
│   └── README.md
├── connectnet-ui/
│   ├── public/
│   │   ├── index.html           # Painel principal
│   │   ├── login.html           # Tela de autenticação
│   │   ├── css/
│   │   └── js/
│   ├── configure-render.cjs     # Configuração do destino do proxy
│   ├── vercel.json              # Configuração de publicação da UI
│   ├── .gitignore
│   ├── package.json
│   └── README.md
└── README.md                    # Documentação geral do projeto
```

O arquivo `.env` é criado localmente a partir de `.env.example`. As dependências são instaladas em `node_modules/`. Esses arquivos locais devem permanecer fora do versionamento. O `package-lock.json` deve ser versionado para reproduzir as versões das dependências. Antes do commit, confira se `.env`, `node_modules/` e logs temporários não estão incluídos.

---

## Stakeholders e Permissões

* **Clientes:** Consulta do plano contratado e das próprias faturas, além de abertura e acompanhamento dos próprios chamados.
* **Administradores:** Gerenciamento de clientes, planos, faturas e chamados, geração de mensalidades e acesso aos indicadores administrativos.
* **Suporte Técnico:** Abertura e acompanhamento de chamados, atualização de status e definição de prioridades. Esse perfil não administra o financeiro nem exclui registros.

As permissões são verificadas pela API e refletidas nos menus e nas ações disponíveis na interface.

---

## Como Executar o Projeto

### Pré-requisitos

* **Node.js 22 ou superior** (validação local realizada com Node.js 24.18.0; revisão adicional com Node.js 22.16.0).
* **Servidor MySQL ou MariaDB**, por exemplo, o módulo MySQL do XAMPP.
* **Git**, para clonar e atualizar o repositório.
* **VS Code**, recomendado para edição e terminal.

O phpMyAdmin ou o MySQL Workbench podem ser utilizados para consultar o banco de dados. O servidor de banco precisa estar em execução para o modo persistente.

---

### 1. Obter o código da Entrega 05

O repositório histórico é [ConnectNet – GitHub](https://github.com/lusialves/ConnectNet). A versão da Entrega 05 está na branch `main`. A clonagem pode ser feita com:

```bash
git clone https://github.com/lusialves/ConnectNet.git
cd ConnectNet/connectnet-api
npm ci
```

Se já possuir o código atualizado da Entrega 05, abra a pasta existente `connectnet-api/` e execute apenas `npm ci` quando precisar instalar as dependências. Se utilizar o repositório exclusivo da API no GitLab, clone-o pelo endereço de clonagem disponibilizado no projeto e execute o comando na raiz desse repositório. O repositório exclusivo da API está em [GitLab](https://gitlab.com/lusia-group/connectnet-api).

### 2. Configurar o Banco de Dados (MySQL)

Execute os comandos dentro de `connectnet-api/`, onde estão `package.json` e `.env.example`.

1. Crie o arquivo `.env`, apenas se ainda não existir. No CMD do Windows:

   ```cmd
   if not exist .env copy .env.example .env
   ```

2. Inicie o MySQL no XAMPP e configure o `.env` com os dados da sua instalação:

   ```dotenv
   DB_MODE=demo
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=connectnet_entrega5
   SEED_PASSWORD="SUA_SENHA_LOCAL_DE_TESTE"
   ```

   Defina `COOKIE_SECURE=false` para execução local por HTTP e mantenha `UI_ORIGIN` vazio. A configuração acima é apenas um exemplo local. Preserve o `.env` já configurado e não divulgue senhas. O usuário do banco precisa ter as permissões necessárias.

3. Inicialize as tabelas e os dados fictícios em um banco exclusivo do projeto, na primeira configuração:

   ```bash
   npm run db:setup
   ```

   O script cria ou confere as tabelas `plano`, `cliente`, `usuario`, `fatura` e `chamado`. Se já existirem registros em `plano`, `cliente` ou `usuario`, os exemplos não são inseridos novamente.

4. Altere o modo de persistência no `.env`:

   ```dotenv
   DB_MODE=mysql
   ```

O banco `connectnet_entrega5` é independente dos bancos das entregas anteriores. O setup não migra automaticamente seus registros.

### 3. Configurar e Iniciar o Backend

Na pasta `connectnet-api/`, execute:

```bash
npm start
```

O comando executa `backend/server.js`. A aplicação fica disponível por padrão em [http://127.0.0.1:3000](http://127.0.0.1:3000). Mantenha o terminal aberto enquanto utiliza o sistema. Para desenvolvimento, utilize `npm run dev`.

Para uma demonstração sem banco de dados, configure `DB_MODE=demo` e reinicie o servidor. Nesse modo, os dados são voláteis e os exemplos são restaurados a cada reinicialização.

### 4. Executar o Frontend

Com a aplicação iniciada, abra [http://127.0.0.1:3000/login.html](http://127.0.0.1:3000/login.html). A interface é servida pelo Express para manter a mesma origem da API e dos cookies de sessão.

#### Contas de exemplo

| Perfil | E-mail |
| --- | --- |
| Administrador | admin@connectnet.local |
| Suporte técnico | suporte@connectnet.local |
| Cliente | cliente@connectnet.local |

Em modo demo, utilize a senha de demonstração indicada na tela de login. No banco persistente, a senha inicial das contas de exemplo corresponde ao valor de `SEED_PASSWORD` usado no primeiro setup; alterar essa variável posteriormente não redefine as senhas existentes. Utilize somente dados fictícios para avaliação e não publique credenciais reais.

As sessões expiram após 8 horas por padrão ou após a reinicialização do processo Node.js. Em modo `mysql`, os dados cadastrados permanecem no banco.

#### Validação e testes

Para verificar a saúde da API, acesse [http://127.0.0.1:3000/api/v1/saude](http://127.0.0.1:3000/api/v1/saude).

Na pasta `connectnet-api/`, execute:

```bash
npm audit
npm test
npm run test:integration
node --test tests/demo-dates.test.cjs
```

Para as verificações automatizadas de interface, instale o navegador do Playwright e execute:

```bash
npx playwright install chromium
npm run test:ui
```

Para testar o proxy no navegador, execute `npm run test:proxy` após instalar o Chromium. Para testar a API com MySQL/MariaDB local, use `npm run test:mysql:api`. A suíte completa `npm run test:mysql` exige MySQL 8+ (não MariaDB). Consulte [a documentação da API](connectnet-api/README.md). Os testes criam e removem bancos temporários; use uma instância de teste com privilégios adequados, nunca um banco remoto de produção.

**Resultados da validação local (13–16/12/2026) e online (15–16/12/2026):**

| Verificação | Resultado |
| --- | --- |
| Testes automatizados da API em modo demo | 25 aprovados, 0 falhas |
| Auditoria NPM após atualização local de duas dependências | 0 vulnerabilidades reportadas, inclusive na reexecução em 16/12/2026 |
| Teste de integração HTTP local entre UI e API | 1 aprovado, 0 falhas |
| Testes de datas de demonstração | 8 aprovados, 0 falhas |
| Total de testes automatizados locais | 34 aprovados, 0 falhas na reexecução final de 16/12/2026 |
| Login e navegação dos três perfis | Validados no navegador |
| Cadastro de cliente e plano, pagamento, exportação CSV e resolução de chamado | Validados no modo demo |
| Gravação de cliente e criação da conta de acesso no XAMPP | Validadas |
| Persistência do cliente após reinicialização da aplicação | Validada |
| Suíte automatizada de banco e interface da Entrega 05 | Não confirmada nesta etapa |
| Funcionamento online (Render/Vercel/TiDB) | Login dos três perfis, operações administrativas e persistência após reinicialização confirmados pela equipe |
| Responsividade online | Login e painel administrativo verificados visualmente em tela reduzida |
| Deploy final da API e da UI (16/12/2026) | Render: Live; Vercel: Ready / Production; login e funcionamento confirmados |
| Validação após reforço de segurança do banco remoto | Funcionamento online confirmado pela equipe após restrição de IPs e troca da conta administrativa por conta exclusiva da API |

A auditoria e os 25 testes foram executados no computador de validação após `npm audit fix`. Em 16/12/2026, foram reexecutados `npm audit`, `npm test`, `node --test tests/demo-dates.test.cjs` e `npm run test:integration`, com 34 testes aprovados, nenhuma falha e zero vulnerabilidades reportadas pelo NPM. A ausência de vulnerabilidades reportadas corresponde à auditoria daquela data e não equivale a uma certificação de segurança. A validação online foi manual; as suítes automatizadas adicionais de banco e navegador não foram confirmadas. Consulte [o registro de validação](connectnet-api/docs/entrega05/VALIDACAO.md).

---

## Segurança do Ambiente Remoto

Em 16/12/2026, foram implementadas medidas adicionais de proteção no ambiente publicado:

* Substituição da conta administrativa `root` utilizada pela API por uma conta exclusiva de aplicação, com permissões `SELECT`, `INSERT`, `UPDATE` e `DELETE` limitadas ao banco `connectnet`. A conta administrativa foi preservada para manutenção.
* Restrição das conexões públicas ao banco por lista de IPs autorizados, contemplando as faixas de saída do Render e o acesso local autorizado. A regra de liberação irrestrita foi removida.
* Manutenção da conexão TLS entre API e banco de dados, com credenciais armazenadas nas variáveis de ambiente privadas do Render.
* Preservação do banco existente (`DB_MODE=mysql`, `DB_EXISTING=true`, `DB_INIT=false`, `DB_SSL=true`), sem repetir a inicialização nem modificar as senhas dos perfis do sistema.
* Validação manual do funcionamento do sistema após as alterações de rede e a substituição das credenciais, conforme confirmação da equipe.

A conta de aplicação não deve ser utilizada para criar ou alterar estruturas do banco. Operações administrativas e testes que exigem criação e remoção de bancos devem utilizar ambientes separados e credenciais apropriadas. Não divulgue senhas, tokens, dados pessoais ou credenciais de infraestrutura. Essas medidas reduzem a exposição do ambiente, mas não equivalem a uma auditoria integral de segurança.

---

## Publicação e Entrega Final

O código é organizado em dois projetos: `connectnet-api/` (Render) e `connectnet-ui/` (Vercel). O enunciado da Entrega 05 exige os links dos projetos no GitLab, mesmo que o histórico de desenvolvimento também seja mantido no GitHub.

### Ordem de implantação

1. Versionar os códigos-fonte e a documentação, sem arquivos de configuração privados ou dependências instaladas. Disponibilizar os projetos no GitLab e garantir acesso ao professor.
2. Provisionar um banco MySQL remoto compatível, com credenciais próprias e acesso de rede pelo Render. O banco do XAMPP não fica acessível automaticamente ao ambiente remoto.
3. Publicar a API no Render. Configurar o build, a inicialização, a conexão com o banco e o endpoint de saúde conforme o [README da API](connectnet-api/README.md).
4. Configurar o endereço HTTPS real da API e publicar a interface na Vercel, conforme o [README da UI](connectnet-ui/README.md).
5. Ajustar `UI_ORIGIN` no Render com o domínio HTTPS da Vercel e validar a autenticação, os módulos, as permissões e a persistência pela internet.
6. Conferir o Trello, registrar evidências e elaborar o PDF com os links exigidos pela atividade.

### Links e situação da entrega

| Recurso | Endereço ou situação |
| --- | --- |
| Repositório histórico | [GitHub – ConnectNet](https://github.com/lusialves/ConnectNet) |
| Gerenciamento do projeto | [Trello – ConnectNet](https://trello.com/b/iS5eRal6/connetnet) — quadro atualizado: 24 cartões concluídos, nenhum a fazer ou em andamento |
| Repositório API no GitLab | [connectnet-api](https://gitlab.com/lusia-group/connectnet-api) |
| Repositório UI no GitLab | [connectnet-ui](https://gitlab.com/lusia-group/connectnet-ui) |
| API no Render | [API REST](https://connectnet-api-t6so.onrender.com) — Live; [endpoint de saúde](https://connectnet-api-t6so.onrender.com/api/v1/saude) |
| UI na Vercel | [Sistema ConnectNet](https://connectnet-connectnet-ui.vercel.app/) — Ready / Production |
| PDF da Entrega 05 | Elaborado em 16/12/2026 (`ConnectNet_Entrega05_Final.pdf`); submissão acadêmica ainda não confirmada |

### Registro de encerramento — 16/12/2026

A publicação final de código, documentação e evidências foi realizada nos três repositórios, com os seguintes commits de referência da versão validada online (anteriores a esta atualização de documentação):

| Repositório | Branch | Commit de referência |
| --- | --- | --- |
| GitHub — projeto completo | `main` | `99a16d2` |
| GitLab — API | `main` | `e2c5274` |
| GitLab — UI | `main` | `76a7011` |

Os novos deploys foram confirmados nos painéis do Render e da Vercel. O acesso aos links do GitLab e do Trello em janela anônima foi confirmado pela equipe.

As [evidências online](connectnet-api/docs/entrega05/evidencias-online/) incluem 14 capturas de tela (perfis, operações administrativas e responsividade) e um CSV com a contagem de registros do TiDB. O [registro de validação](connectnet-api/docs/entrega05/VALIDACAO.md) reúne a documentação técnica e os resultados anteriores ao encerramento.

---

## Sobre o Projeto

O **ConnectNet** foi desenvolvido em 2026 para o curso de Tecnologia em Sistemas para Internet da **Universidade Estadual do Piauí – UESPI (EAD - UAPPI)**, Polo Jerumenha.

O objetivo central da aplicação é substituir processos manuais e planilhas descentralizadas por um sistema integrado, reduzir falhas de faturamento e melhorar o acompanhamento do suporte técnico em provedores de banda larga.

**Discentes / Desenvolvedoras:**

* Adrielly Ferraz de Oliveira
* Caroline Borges Albuquerque
* Lusia Alves da Silva Sousa Neta
