# ConnectNet - Projeto UI | Entrega 05

Interface web do sistema de gerenciamento de provedores de internet ConnectNet.

---

## Funcionalidades (MVP)

* Tela de login e painel administrativo dinâmico (SPA).
* Gestão de clientes, planos, faturas e chamados, conforme permissões do perfil.
* Indicadores, pesquisa, filtros e exportação CSV de faturas.
* Painéis específicos para administrador, suporte técnico e cliente.

## Arquitetura e Tecnologias

HTML5, CSS3 e JavaScript nativo. A interface consome a API REST por caminhos relativos `/api/v1`, mantendo a sessão e o CSRF na mesma origem através do proxy configurado na Vercel.

## Estrutura do Projeto

```text
connectnet-ui/
├── public/
│   ├── index.html
│   ├── login.html
│   ├── css/
│   └── js/
├── configure-render.cjs
├── vercel.json
├── .gitignore
├── package.json
└── README.md
```

## Como Executar o Projeto

A interface não possui dependências próprias nem script `npm start`. Para testar localmente, utilize Node.js 22 ou superior e execute os comandos abaixo na pasta `connectnet-api/` do projeto geral:

```bash
npm ci
npm start
```

Abra [http://127.0.0.1:3000/login.html](http://127.0.0.1:3000/login.html). O Express serve uma cópia da interface e mantém a API na mesma origem. Para utilizar o banco persistente, configure a API conforme seu README.

Não abra apenas os arquivos HTML diretamente no navegador nem utilize um servidor estático isolado sem proxy para testar a autenticação. Mantenha `connectnet-ui/public/` e `connectnet-api/frontend/` sincronizados quando alterar a interface. As duas cópias foram conferidas na revisão anterior.

## Publicação na Vercel

### 1. Configurar o destino da API

A API precisa estar publicada no Render antes de configurar a interface. Com Node.js 22 ou superior, abra o terminal na raiz deste projeto (`connectnet-ui/` no repositório geral) e execute:

```bash
npm run configure -- https://connectnet-api-t6so.onrender.com
```

O comando acima usa o domínio HTTPS publicado do Render, sem caminho adicional. Caso o serviço mude de endereço, atualize-o. O comando atualiza o destino do proxy no `vercel.json`. Versione essa alteração e não publique com o domínio fictício original.

### 2. Configurar a implantação

A implantação foi realizada a partir do GitHub `lusialves/ConnectNet`, branch `main`, com Root Directory `connectnet-ui`. Para reproduzir, importe o repositório no painel da Vercel. Se utilizar um repositório geral com os dois projetos, selecione a pasta `connectnet-ui` como Root Directory. Se utilizar o repositório exclusivo da UI, deixe esse campo vazio.

| Campo | Valor |
| --- | --- |
| Framework Preset | Other |
| Build Command | Sem build (vazio) |
| Output Directory | `public` |

O arquivo `vercel.json` configura a saída estática e o encaminhamento de `/api/v1/*` para a API do Render. Não é necessário configurar uma URL da API diretamente no JavaScript.

### 3. Integrar e validar

Após obter o domínio HTTPS real da Vercel, configure `UI_ORIGIN` no Render com essa origem exata, sem barra final. Mantenha `COOKIE_SECURE=true` na API publicada e reaplique as configurações do serviço. Verifique a resposta de `/api/v1/saude` pelo domínio da UI e teste a página de login, os três perfis, as operações de cada módulo, a exportação CSV, a responsividade e a persistência dos dados.

## Validação

Em 13/12/2026, as telas, as operações principais e os três perfis foram verificados no navegador em modo demo integrado à API local. A persistência MySQL também foi confirmada no ambiente local. Em 15/12/2026, a equipe validou manualmente o acesso online dos três perfis, operações administrativas, exportação CSV, responsividade de login e painel e persistência após reinicialização do Render, com TiDB Cloud. O teste HTTP entre servidores locais passou; a suíte automatizada de navegador não foi confirmada.

Para testar o proxy no navegador local, execute na pasta `connectnet-api/`, após instalar as dependências:

```bash
npx playwright install chromium
npm run test:proxy
```

## Links

- Repositório histórico: [ConnectNet – GitHub](https://github.com/lusialves/ConnectNet).
- Planejamento: [Trello – ConnectNet](https://trello.com/b/iS5eRal6/connetnet).
- Repositório UI: [GitLab](https://gitlab.com/lusia-group/connectnet-ui).
- Interface publicada: [Vercel](https://connectnet-connectnet-ui.vercel.app/).
- API: [Render](https://connectnet-api-t6so.onrender.com).

A UI é parte do projeto acadêmico ConnectNet, desenvolvido para o curso de Tecnologia em Sistemas para Internet da UESPI (EAD – UAPPI), Polo Jerumenha.
