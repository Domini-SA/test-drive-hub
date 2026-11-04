# TestDriveHub — site (Test Drive & Buy Smart)

Landing page, checkout e biblioteca do infoproduto "Test Drive & Buy Smart — The Car Buyer's Playbook",
na direção visual aprovada **B — Revision Pages**. Mesmo molde e stack do `ler-amanha`.
Fonte do design: as telas exportadas em `figma/` (00–09: estratégia, sitemap, direções, 06 Website Design, 07 Design System).

Copy do site em **en-US**, preço em USD, só cartão (regra do projeto). Comentários de código em pt-BR.

## Rodar

```bash
npm install        # o .npmrc já liga legacy-peer-deps
npm run dev        # http://localhost:5192
npm run checkout   # endpoint de pagamento em :8787 (o Vite proxia /api/* para ele)
npm run build      # tsc + vite build → dist/
npm run lint && npm run typecheck && npm test
```

## Stack

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · **Framer Motion** (`motion/react`) · fontes self-hosted
(@fontsource: Fraunces variável com eixo óptico, Cutive Mono).

## Telas

| Rota | Tela do Figma (06) | Estados |
| --- | --- | --- |
| `/` | Home — desktop / mobile | cena digitando, teleprompter no scroll, checklist clicável, FAQ, sticky buy bar (mobile) |
| `/checkout` | Checkout 2thx | revisar pedido → pagar (redireciona para a página hospedada) · redirecionando · erro ao iniciar |
| `/thanks` | /thanks — desktop / mobile | `?ref=` → fala digitada + nº do pedido · sem `ref` → "No order found" |
| `/access` | /access — deslogado / biblioteca / vazia | entrar → link enviado → biblioteca; link expirado; download falhou |
| `/access/checklist` | (entregável "checklist mobile") | 40 itens, salvo no aparelho, reset, offline |
| `/access/scripts` | (entregável "scripts mobile") | 3 cenas de amostra em páginas de revisão |
| `/terms` `/privacy` `/refund` | Legal | |
| qualquer outra | 404 | |

URLs de demonstração: `/access?token=demo` (link válido), `/access?token=expired`, `/access?order=pending` (biblioteca vazia),
`/access?download=fail` (download falha). `/thanks?ref=TD-DEMO` (retorno do pagamento).

## Onde mexer

| O quê | Onde |
| --- | --- |
| Todo o texto do site | `src/shared/content.ts` |
| Cores, tipos e breakpoints | `src/styles.css` (`@theme`) |
| Tokens de motion (durações, easings, digitação) | `src/shared/motion/tokens.ts` |
| Motor da digitação | `src/shared/motion/useTypewriter.ts` |
| Componentes do 07 (Button, Script page, Dialogue line, Price tag, FAQ item, Content row…) | `src/shared/design-system/components/` |

## Motion — "Typewriter teleprompter" (Framer Motion)

Valores da tabela do 07: `fast 150 ms`, `base 280 ms`, `slow 600 ms`, `signature 450 ms`, `type-char 28 ms`, `line-pause 350 ms`.

- **Hero (0 → 4,6 s):** a cena 12 se digita fala a fala com caret; as falas de YOU ganham marca-texto (scaleX, ease signature);
  no fim as páginas azul e rosa abrem em leque (600 ms, stagger 80 ms) e o CTA entra. Botão **Skip / Replay** sempre visível.
- **Read a script:** teleprompter ligado ao scroll (`useScroll`), reversível — falas não lidas esmaecem.
- **Scroll:** `whileInView` nas cenas; etiqueta de preço "cai"; faixa final palavra a palavra; linha de leitura amarela no nav.
- **/thanks e 404:** a fala se digita; checkout com ✓ desenhado e alerta que treme.
- **Acessibilidade:** o diálogo é texto real (a parte não digitada fica transparente, mas já ocupa o espaço → CLS 0);
  `MotionConfig reducedMotion="user"` + o hook mostram a cena completa sem digitação com "reduzir movimento".

## Conteúdo fictício

Itens marcados como HIPÓTESE / A CONFIRMAR no Figma (preço, título, autor, contato, reembolso, áudio, changelog, textos legais)
estão com **valores fictícios de tom final**. Procure por `FICTÍCIO` em `src/shared/content.ts` antes de publicar.

## Pagamento (2thx · Dominipay / Stripe Connect) — mesmo molde do gta-vi

A cobrança nasce no endpoint Node `server/checkout.mjs`, que chama a API do Dominipay
(`POST /api/wallet/deposit/payment`) e devolve o `checkout_url` da página hospedada do Stripe
Connect. O browser nunca vê `token`/`secret` e nenhum dado de cartão passa pelo site.

1. `/checkout`: o comprador revisa o pedido e clica **Pay** → `POST /api/checkout` com `{ product: 'playbook', ref }`.
2. O servidor monta `{ token, secret, amount, method_pay: 'card', postback, return_url }` e redireciona para o `checkout_url`.
3. O provedor devolve para `/thanks?ref=<pedido>`. Sem `ref` (ou `session_id`), `/thanks` mostra "No order found".
4. O `postback` aponta para `/api/webhook`, que hoje só registra o recebimento — liberar a biblioteca (`/access`) entra ali.

```bash
cp .env.example .env   # preencha DOMINIPAY_TOKEN, DOMINIPAY_SECRET e PUBLIC_SITE_URL
npm run checkout       # sobe o endpoint em :8787 (lê o .env)
npm run dev            # /api/* é proxiado para :8787 (também no npm run preview)
```

Sem as credenciais o endpoint responde `503 not_configured` e o checkout mostra um erro genérico — nada é cobrado.
O valor é definido no servidor (`PRICES` em `server/checkout.mjs`), não no cliente: o preço enviado pelo browser
é ignorado. Ao mudar `PRICE` em `src/shared/content.ts`, atualize os dois.

Em produção, o nginx faz `location /api/ → 127.0.0.1:8787` (ver `deploy/test-drive-hub.conf`) e o processo roda sob
systemd/supervisor.

## Diferenças conscientes em relação ao 08

- O 08 propõe Astro + ≤ 45 KB de JS de motion; aqui seguimos o molde do `ler-amanha` (React + Framer Motion), ~145 KB gzip no total.
- Offline: service worker mínimo (`public/sw.js`, só no build) com rede-primeiro e cache de fallback.
