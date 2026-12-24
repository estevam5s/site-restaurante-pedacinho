# Site do Pedacinho do Céu

Site do Bar e Restaurante Pedacinho do Céu, na praia do Pântano do Sul, em Florianópolis.

![Página inicial](docs/telas/inicio.png)

| | |
|---|---|
| ![Cardápio](docs/telas/cardapio.png) | ![História](docs/telas/historia.png) |

## Páginas

| Endereço | O que tem |
|---|---|
| `/` | o restaurante, os pratos, a Capitã |
| `/cardapio` | o que a cozinha faz, com link para os preços do dia |
| `/historia` | Dona Zenaide, do quiosque ao incêndio de 2017 e à reconstrução |
| `/praia` | o que fazer na praia, a tainha e leituras do blog |
| `/reservas` | horários com lugar, pedido de mesa, consulta e cancelamento |
| `/contato` | endereço, como chegar, horário e perguntas frequentes |
| `/privacidade` | o que é guardado, por quanto tempo e os direitos do cliente |

Os preços não ficam aqui de propósito: estão em [cardapio.restpedacinhodoceu.com.br](https://cardapio.restpedacinhodoceu.com.br), que o restaurante edita sozinho.

## Mudar horário, telefone ou endereço

Tudo em `src/casa.ts`. O horário também aparece escrito em `index.astro`, `contato.astro` e no rodapé (`Base.astro`).

## Como a reserva funciona

`api/reservas.js` é a única função do site. Ela age como cliente **MCP** do [sistema de funcionários](https://funcionarios.restpedacinhodoceu.com.br), onde a equipe confirma as mesas na tela Reservas.

```mermaid
flowchart LR
  C[Cliente] --> F[/reservas/] --> A[api/reservas.js] -- MCP --> S[Funcionários: /api/mcp] --> E[Tela Reservas]
```

A chave usada tem escopo `reservas`: só vê horários, cria pedido e deixa o cliente consultar ou cancelar a própria reserva com o código e o final do telefone. Horários, lugares, dias fechados e avisos se mudam na tela Reservas, em Horários e lugares, sem mexer no site.

| Variável | Para quê |
|---|---|
| `RESERVAS_MCP_URL` | endereço do MCP de funcionários |
| `RESERVAS_API_KEY` | chave de escopo `reservas` |

## Rodar

```bash
npm install
npm run dev
npm run build && npm test
```

O teste confere links, títulos, textos alternativos e se sobrou alguma chave no HTML. As páginas são estáticas (Astro), sem cookie nem rastreador. `npm run dev` não serve a função de reservas: para ela, `vercel dev`.

## Publicar

Projeto `restpedacinhodoceu` na Vercel, no ar em [www.restpedacinhodoceu.com.br](https://www.restpedacinhodoceu.com.br). Push não publica: `vercel deploy --prod --skip-domain`, conferir e `vercel promote`. Os endereços antigos são redirecionados no `vercel.json`.

## O que saiu da versão antiga

Fotos de banco de imagem, preços desatualizados, robô de conversa, cupom, envio de e-mail pelo navegador com a chave exposta e textos de blog que não dava para confirmar.

## Testes e cópia

O trabalho é feito em `estevam5s/restpedacinhodoceu.com.br`. A cada push, um serviço próprio copia o repositório para [sistemas-saas-restaurante](https://github.com/sistemas-saas-restaurante) em segundos, e lá o fluxo [`CI`](.github/workflows/ci.yml) roda testes, compilação e procura por segredos. A cópia é de mão única: não edite na organização. Push não publica o sistema.

## Guia do visitante

/guia reúne, por assunto, as páginas de apoio. Nove delas saem de src/guia.ts, montadas por src/pages/[guia].astro com as peças que já existiam no site: primeira-vez, roteiro, lagoinha-do-leste, tainha, camarao, criancas, alergias, reconstrucao e perguntas. Para criar outra, acrescente um item em src/guia.ts: a rota, o rodapé e o mapa do site se atualizam sozinhos (só a lista da página /guia é escolhida à mão).
