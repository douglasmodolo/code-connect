# Tela de Login (com base reutilizável para Cadastro)

## Context
O `apps/web` ainda é o scaffold do Vite. Vamos implementar a tela de Login do Figma (CodeConnect, página "Projeto completo": desktop `155:3785`, tablet `155:3661`, mobile `155:3537`) seguindo Atomic Design. A tela de Cadastro (`155:3469`) usa o mesmo layout: um card com um banner e um formulário. Mudam o banner, os campos, o texto do botão e o rodapé. Por isso o layout fica num template e as peças comuns ficam em átomos e moléculas, prontos para o Cadastro.

**Idioma:** todo o código fica em inglês (componentes, props, variáveis, tokens, nomes de arquivos e assets, rotas e descrições dos testes). O que o usuário vê na tela fica em pt-BR (textos, labels, mensagens de erro e alt das imagens). Os comentários continuam em português, como pede o CLAUDE.md.

Decisões tomadas com você: **React Router** com as rotas `/login` e `/register` (a tela de Cadastro fica como placeholder); **só validação local** no submit, com um TODO para ligar na API depois; fonte via **@fontsource/prompt**.

## Design (extraído do Figma)
- Cores: Grafite `#00090E` (fundo), Cinza Escuro `#171D1F` (card e texto dos inputs), Cinza médio `#888` (fundo dos inputs e borda do checkbox), Offwhite `#E1E1E1` (textos), Verde destaque `#81FE88` (botão e links), Verde petróleo `#132E35` (texto do botão).
- Fonte Prompt com line-height 1.5. Tamanhos: título 31 semibold, subtítulo 22, label/parágrafo 18, campos e textos pequenos 15, label dos ícones sociais 12.5.
- Desktop: card de 996px com `rounded-[32px]` e `px-78 py-56`, banner de 407px à esquerda e formulário de 317px à direita. O símbolo do CodeConnect aparece duas vezes no fundo, com opacidade de 30%, no canto superior esquerdo e no inferior direito.
- Tablet e mobile: o card ocupa a largura, com o banner em cima e o formulário embaixo. O banner tem versões próprias para cada breakpoint.
- O banner já traz o logo "code connect" na própria imagem, então não precisa de um logo separado.

## Assets (copiar de `~/Downloads/Assets CodeConnect - Next/` para `apps/web/src/assets/`)
- `Imagens Gerais/IMG_1 - Desktop|Tablet|Mobile.png` → `banners/login-desktop.png`, `login-tablet.png`, `login-mobile.png`
- `Imagens Gerais/Símbolo.svg` → `symbol.svg` (já vem com `opacity=0.3`)
- `Ícones/SVG/Github.svg` → `icons/github.svg`, `Ícones/SVG/Google.svg` → `icons/google.svg`, `Ícones/SVG/assignment.svg` → `icons/assignment.svg`
- O ícone de check do checkbox vem do Figma (asset `Component 1/16x16/filled/action/check`) e vai para `icons/check.svg`.
- O `arrow_forward` dos downloads está com o nome errado: os dois arquivos são outros ícones (lixeira e upload). No Figma ele é um glifo da fonte Material Icons. Por isso ele vai como SVG inline no átomo `Icon`, usando o path do Material Icons (licença Apache 2.0).
- Os banners do Cadastro (`IMG2_*`) e o `login.svg` ficam para quando o Cadastro for implementado.
- Remover o que sobrou do scaffold: `src/assets/hero.png`, `react.svg`, `vite.svg` e `src/App.css`.

## Setup
- `pnpm --filter web add react-router @fontsource/prompt`, importando os pesos 400 e 600 em `main.tsx`.
- `src/index.css`: tirar as variáveis e estilos do scaffold. O `#root` com largura de 1126px e o `text-align:center` quebram o layout. Deixar `@import "tailwindcss"` e um `@theme` com as cores (`--color-graphite`, `--color-dark-gray`, `--color-medium-gray`, `--color-off-white`, `--color-highlight-green`, `--color-petrol-green`) e `--font-sans: "Prompt", sans-serif`. O `body` fica com `bg-graphite text-off-white`.

## Componentes (`src/components/`, cada um com um `.test.tsx` ao lado)

**atoms/**
- `Button`: `<button>` verde com texto semibold de 18, `rounded-lg`, `px-4 py-3`, largura total e um `icon` opcional à direita. Recebe `type`, `onClick` e `disabled`.
- `Input`: `<input>` com fundo `medium-gray`, `rounded`, `px-4 py-2` e texto de 15 em `dark-gray`. Usa `forwardRef` e repassa as props nativas, com `aria-invalid`.
- `Label`: `<label>` de 18 em `off-white`.
- `Checkbox`: input nativo sem aparência própria, com borda `medium-gray` e o `check.svg` quando está marcado, mais o texto "Lembrar-me" em cinza de 15. É controlado por `checked` e `onChange`.
- `TextLink`: wrapper do `Link` do react-router com as variantes `subtle` (off-white sublinhado, 15) e `highlight` (verde, 18, com ícone opcional).
- `Icon`: `name: 'arrow-forward' | 'assignment' | 'github' | 'google' | 'check'` e `size`, decorativo (`aria-hidden`) por padrão.

**molecules/**
- `FormField`: Label + Input + mensagem de erro (`role="alert"`), com o `id` ligado ao `htmlFor` e ao `aria-describedby`.
- `FormHeading`: `title` (h1) e `subtitle`. Serve para "Login / Boas-vindas!…" e para "Cadastro / Olá! Preencha seus dados.".
- `SocialLogin`: uma divisória com "ou entre com outras contas" e os botões Github e Gmail (ícone + label de 12.5). Recebe `onSelect(provider)`.

**organisms/**
- `LoginForm`: monta FormHeading, os campos "Email ou usuário" e "Senha", a linha com Checkbox "Lembrar-me" e TextLink "Esqueci a senha", o Button "Login →", o SocialLogin e o rodapé "Ainda não tem conta? / Crie seu cadastro! 📋" (link para `/register`). Guarda o estado dos campos, valida que os dois estão preenchidos (mensagens em PT) e chama `onSubmit({ login, password, rememberMe })`.

**templates/**
- `AuthTemplate`: recebe `banner: { desktop, tablet, mobile, alt }` e `children`. Desenha o fundo grafite com os dois `symbol.svg` decorativos e o card `dark-gray`. O banner é um `<picture>` com `<source media>` para cada breakpoint. É mobile-first: coluna por padrão e linha a partir de `lg`. O Cadastro vai usar esse mesmo template, só trocando o banner e o formulário.

**pages/** (`src/pages/`)
- `LoginPage`: `AuthTemplate` com os banners do Login e o `LoginForm`. O `onSubmit` tem um TODO para chamar a API quando existir o endpoint de autenticação.
- `RegisterPage`: placeholder simples, por enquanto só para a rota `/register` existir.

**App / rotas**
- `App.tsx`: `createBrowserRouter` com `/` → redirect para `/login`, `/login` → `LoginPage` e `/register` → `RegisterPage`.
- `App.test.tsx`: trocar o teste do contador por um que verifica que `/login` mostra o heading "Login". Usar `createMemoryRouter` com as mesmas rotas, exportadas de `src/routes.tsx`.

## Testes (Vitest + RTL + userEvent)
Cada componente ganha um teste do uso principal:
- Button chama `onClick`.
- Input aceita digitação.
- Checkbox alterna.
- FormField liga o label ao input e mostra o erro.
- SocialLogin chama `onSelect('github')`.
- LoginForm mostra os erros com os campos vazios e chama `onSubmit` com os dados válidos.
- AuthTemplate mostra o banner (alt) e os children.
- LoginPage mostra o form, e o link "Crie seu cadastro!" aponta para `/register`.

Componentes que usam `Link` são renderizados dentro de um `MemoryRouter`.

## Verificação
1. `pnpm web:test`, `pnpm web:lint` e `pnpm web:build` (o build também faz o type-check).
2. `pnpm web:dev` e abrir `/login` no browser pane em 1920, 768 e 375 de largura, comparando com os screenshots do Figma: layout do card, posição do banner, símbolos do fundo, cores, ícones (Github, Google, seta, assignment, check) e tamanhos dos textos.
3. Testar à mão: submit vazio mostra os erros, preenchido não mostra, o checkbox alterna e "Crie seu cadastro!" navega para `/register`.
4. Nenhuma URL temporária do Figma pode ficar no código (`grep figma.com/api` sem resultados).

Sem commit até você pedir.
