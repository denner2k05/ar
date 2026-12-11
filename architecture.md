# Airbnb — arquitetura e direção visual

## Arquitetura
- Frontend: React + TypeScript + Vite, servido pelo Express em desenvolvimento e produção.
- Backend: Express com `POST /api/checkout` para criar uma preferência do Airbnb Pay quando `MP_ACCESS_TOKEN` estiver configurado; sem token, o fluxo entra em modo apresentação.
- Assets: imagens fornecidas pelo usuário em `public/images`, comprimidas para uso web e carregadas com `loading=”lazy”` na galeria secundária.
- Rota: `/` é a página da hospedagem; `/404` permanece como fallback do starter.

## Design
**Direção escolhida:** marketplace de hospedagem editorial, fiel à referência de composição do Airbnb.

- **Movimento:** minimalismo acolhedor de plataformas de viagem.
- **Princípios:** clareza primeiro; branco e respiro; decisões de reserva visíveis; fotos como protagonista.
- **Cores:** branco e preto para confiança e leitura, cinzas para hierarquia e coral `#FF385C` como assinatura energética de ações e links.
- **Layout:** cabeçalho enxuto, barra de busca em cápsula, galeria assimétrica e conteúdo de leitura em duas colunas com cartão sticky.
- **Assinaturas:** marca “Airbnb” coral; cartão de reserva com borda e sombra suave; selo do Airbnb Pay.
- **Interação:** ações de baixo atrito, feedback em toast e galeria em lightbox com navegação.
- **Animação:** apenas transições curtas de hover na galeria e botões; sem movimento decorativo que prejudique a apresentação.
- **Tipografia:** Arial/Helvetica para manter carregamento rápido e aproximar a neutralidade da referência; títulos compactos e corpo com alto contraste.
- **Essência:** uma vitrine de hospedagem demonstrável para banca de TCC; clara, prática e acolhedora.
- **Voz:** direta e hospitaleira. Exemplos: “Reserve seu espaço” e “Você ainda não será cobrado”.
- **Wordmark:** “Airbnb” com marcador circular coral.
- **Cor proprietária:** coral `#FF385C`.
