# Zombie+ E2E com Playwright

Suite de testes end-to-end para a aplicação Zombie+. O objetivo é validar fluxos de login, cadastro de filmes e captação de leads via UI e API.

## Requisitos

- `Node.js` 18+ e `npm`.
- Navegadores suportados pelo Playwright (Chromium e Firefox). Instale com `npx playwright install` se necessário.
- `PostgreSQL` acessível em `localhost:5432` com:
  - Banco: `zombieplus`
  - Usuário: `postgres`
  - Senha: `pwd123`
- Aplicação Zombie+ em execução em `http://localhost:3000/` (frontend/admin).
- API de leads disponível em `http://localhost:3333/`.

> Observação: as credenciais de banco estão definidas em `tests/support/database.js`. Caso use outro ambiente, ajuste esse arquivo ou adote variáveis de ambiente.

## Instalação

- Instale dependências:
  - `npm install`
- (Opcional) Baixe os binários dos navegadores do Playwright:
  - `npx playwright install`

## Como Executar

- Garanta que a aplicação esteja rodando:
  - Frontend/admin em `http://localhost:3000/`.
  - API de leads em `http://localhost:3333/`.
- Rode toda a suíte:
  - `npx playwright test`
- Rode em um navegador específico:
  - `npx playwright test --project=chromium`
  - `npx playwright test --project=firefox`
- Rode um arquivo de teste específico:
  - `npx playwright test tests/e2e/leads.spec.js`
- Abra o relatório HTML:
  - `npx playwright show-report`

## Estrutura do Projeto

- `tests/e2e/`
  - Casos de teste de alto nível (ex.: `leads.spec.js`, `login.spec.js`, `movies.spec.js`).
- `tests/pages/`
  - Page Objects e componentes (ex.: `LoginPage.js`, `MoviesPage.js`, `LandingPage.js`, `Components.js`).
- `tests/support/`
  - Utilitários e setup dos testes (ex.: `index.js` com extensão de `page` e `database.js` para consultas diretas no Postgres).
- `playwright.config.js`
  - Configuração do Playwright (baseURL, projetos, reporter).

## Configuração do Playwright

- `baseURL`: `http://localhost:3000/`.
- `reporter`: `html`.
- Projetos:
  - `chromium` (Desktop Chrome) e `firefox` (Desktop Firefox).
- `webServer` está comentado. Portanto, suba o servidor da aplicação manualmente antes dos testes.

## Banco de Dados

- O utilitário `tests/support/database.js` usa `pg` para executar SQL contra o Postgres.
- Em `movies.spec.js`, antes de cadastrar um filme, é executado:
  - `DELETE FROM public.movies WHERE title = '<titulo>'`.
- Garanta que a tabela `public.movies` exista e tenha a coluna `title`. Adeque permissões de acesso conforme seu ambiente.

## Fluxos Cobertos

- Login no admin (`/admin/login`).
- Cadastro de filmes (seleção de distribuidora e ano; envio de formulário).
- Leads na landing page (modal “Fila de espera”, validações de campos e integração com API de leads).

## Dicas e Troubleshooting

- Erro de conexão em `http://localhost:3000/`:
  - Suba a aplicação do Zombie+ ou ajuste `baseURL` em `playwright.config.js`.
- Erro ao acessar `http://localhost:3333/leads`:
  - Suba sua API de leads ou ajuste o endpoint nos testes que usam `request.post`.
- Falha ao conectar no Postgres:
  - Verifique host/porta/credenciais e se o banco `zombieplus` existe.
  - Ajuste `tests/support/database.js` conforme seu ambiente.
- Seletores não encontrados:
  - A UI esperada está codificada nos Page Objects. Verifique se a versão da aplicação corresponde aos seletores (labels, placeholders, data-testid etc.).

## Scripts Úteis (opcional)

Se quiser adicionar scripts ao `package.json` para facilitar, sugerimos:

```json
{
  "scripts": {
    "test": "playwright test",
    "test:chromium": "playwright test --project=chromium",
    "test:firefox": "playwright test --project=firefox",
    "report": "playwright show-report"
  }
}
```

## Notas

- Este projeto usa `type: module`, então imports utilizam extensão `.js` explicitamente.
- Para variáveis de ambiente, há suporte comentado a `dotenv` em `playwright.config.js`. Se optar por `.env`, descomente e ajuste o caminho conforme sua necessidade.
