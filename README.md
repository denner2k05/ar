# Stayly — Clone acadêmico para TCC

Protótipo responsivo de uma página de hospedagem, inspirado na organização visual de marketplaces de estadias. O projeto usa as imagens fornecidas para a apresentação e possui uma integração preparada para o Checkout Pro do Mercado Pago.

## Tecnologias

React, TypeScript, Vite, Express, Tailwind CSS e Lucide React.

## Como executar

```bash
pnpm install
pnpm dev
```

O site será iniciado na porta `3000`.

## Mercado Pago

O botão de reserva funciona em modo apresentação quando não existe token configurado. Para habilitar a criação real de preferências no Checkout Pro, defina no ambiente do servidor:

```bash
MP_ACCESS_TOKEN=seu_token_privado_do_mercado_pago
```

Nunca coloque esse token no frontend, no GitHub ou em arquivos versionados. Use variáveis de ambiente no deploy.

O endpoint usado pela página é:

```text
POST /api/checkout
```

## Estrutura

- `client/src/pages/Home.tsx`: página principal, galeria e reserva.
- `client/src/index.css`: identidade visual e responsividade.
- `client/public/images`: imagens da hospedagem fornecidas pelo usuário.
- `server/_core/index.ts`: servidor Express e endpoint do Mercado Pago.
- `requirements.md`: requisitos do protótipo.
- `architecture.md`: arquitetura e decisões de design.

Este é um protótipo acadêmico independente e não é uma página oficial do Airbnb.
