<div align="center">

<img src="public/logo.webp" alt="Logo: Site do Pedacinho do Céu" width="120" />

# Site do Pedacinho do Céu: o restaurante, a praia e a reserva de mesa

**Quem chega pela internet conhece a casa, planeja o dia de praia e já sai com a mesa pedida.**

Site em Astro do Bar e Restaurante Pedacinho do Céu, no Pântano do Sul, em Florianópolis. Traz a história da casa, um guia do visitante e reserva integrada ao sistema da equipe por MCP.

🔗 **Site:** [www.restpedacinhodoceu.com.br](https://www.restpedacinhodoceu.com.br) · **Cardápio:** [cardapio.restpedacinhodoceu.com.br](https://cardapio.restpedacinhodoceu.com.br) · **Blog:** [blog.restpedacinhodoceu.com.br](https://blog.restpedacinhodoceu.com.br)

> 🤝 **Vai continuar o projeto (você ou outro agente/dev)?** Horário, telefone e endereço ficam em `src/casa.ts`; as páginas do guia, em `src/guia.ts`. Preço nunca entra aqui: ele mora no cardápio digital.

<br/>

![Astro](https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![MCP](https://img.shields.io/badge/MCP-142220?style=for-the-badge&logoColor=white)
![SEO](https://img.shields.io/badge/SEO-1F6FEB?style=for-the-badge&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

</div>

---

## 📑 Sumário

1. [O que é](#-o-que-é)
2. [É um SaaS ou Micro-SaaS?](#-é-um-saas-ou-micro-saas)
3. [Visão geral em números](#-visão-geral-em-números)
4. [Visão geral](#-visão-geral)
5. [Páginas](#-páginas)
6. [Mudar horário, telefone ou endereço](#-mudar-horário-telefone-ou-endereço)
7. [Como a reserva funciona](#-como-a-reserva-funciona)
8. [Rodar](#-rodar)
9. [Publicar](#-publicar)
10. [O que saiu da versão antiga](#-o-que-saiu-da-versão-antiga)
11. [Testes e cópia](#-testes-e-cópia)
12. [Guia do visitante](#-guia-do-visitante)
13. [Estrutura de pastas](#-estrutura-de-pastas)
14. [Perguntas frequentes](#-perguntas-frequentes)
15. [Licença](#-licença)

---

## 🎯 O que é

Site do Bar e Restaurante Pedacinho do Céu, no Pântano do Sul, em Florianópolis: a casa, a história, guia da praia e reserva de mesa integrada por MCP ao sistema da equipe. Astro, sem cookies.

---

## 🏷 É um SaaS ou Micro-SaaS?

Sistema interno do Bar e Restaurante Pedacinho do Céu, em Florianópolis. Não é vendido a outras empresas.

---

## 📊 Visão geral em números

| Item | Quantidade |
|---|---|
| Arquivos no repositório | 56 |
| Linhas de código | 856 |
| Linguagens principais | Astro, TypeScript, JavaScript, CSS |
| Fluxos do GitHub Actions | 1 |

Contagem de 25/12/2026, sem dependências nem arquivos gerados pela instalação.

---

## 🔎 Visão geral

Site do Bar e Restaurante Pedacinho do Céu, na praia do Pântano do Sul, em Florianópolis.

![Página inicial](docs/telas/inicio.png)

| | |
|---|---|
| ![Cardápio](docs/telas/cardapio.png) | ![História](docs/telas/historia.png) |

---

## 📌 Páginas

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

---

## 📌 Mudar horário, telefone ou endereço

Tudo em `src/casa.ts`. O horário também aparece escrito em `index.astro`, `contato.astro` e no rodapé (`Base.astro`).

---

## 📌 Como a reserva funciona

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

---

## 💻 Rodar

```bash
npm install
npm run dev
npm run build && npm test
```

O teste confere links, títulos, textos alternativos e se sobrou alguma chave no HTML. As páginas são estáticas (Astro), sem cookie nem rastreador. `npm run dev` não serve a função de reservas: para ela, `vercel dev`.

---

## 🚀 Publicar

Projeto `restpedacinhodoceu` na Vercel, no ar em [www.restpedacinhodoceu.com.br](https://www.restpedacinhodoceu.com.br). Push não publica: `vercel deploy --prod --skip-domain`, conferir e `vercel promote`. Os endereços antigos são redirecionados no `vercel.json`.

---

## 📌 O que saiu da versão antiga

Fotos de banco de imagem, preços desatualizados, robô de conversa, cupom, envio de e-mail pelo navegador com a chave exposta e textos de blog que não dava para confirmar.

---

## 🧪 Testes e cópia

O trabalho é feito em `estevam5s/site-restaurante-pedacinho`. A cada push, um serviço próprio copia o repositório para [sistemas-saas-restaurante](https://github.com/sistemas-saas-restaurante) em segundos, e lá o fluxo [`CI`](.github/workflows/ci.yml) roda testes, compilação e procura por segredos. A cópia é de mão única: não edite na organização. Push não publica o sistema.

---

## 📌 Guia do visitante

/guia reúne, por assunto, as páginas de apoio. Nove delas saem de src/guia.ts, montadas por src/pages/[guia].astro com as peças que já existiam no site: primeira-vez, roteiro, lagoinha-do-leste, tainha, camarao, criancas, alergias, reconstrucao e perguntas. Para criar outra, acrescente um item em src/guia.ts: a rota, o rodapé e o mapa do site se atualizam sozinhos (só a lista da página /guia é escolhida à mão).

---

## 📁 Estrutura de pastas

```text
src/pages/       as páginas
src/layouts/     cabeçalho, rodapé e SEO
src/fotos/       fotos do restaurante
src/casa.ts      horário, telefone e endereço
src/guia.ts      páginas do guia do visitante
api/reservas.js  a única função do servidor
docs/telas/      capturas
```

---

## ❓ Perguntas frequentes

**A reserva é confirmada na hora?**
Não. O pedido cai na tela Reservas da equipe, que confirma a mesa.

**O cliente consegue cancelar sozinho?**
Sim, com o código da reserva e o final do telefone.

**O site usa cookies?**
Não. As páginas são estáticas e não têm rastreador de publicidade.

---

## 📄 Licença

O arquivo [LICENSE](LICENSE) (MIT) é do tema em Astro que deu origem ao projeto. Textos, fotos e marca são do restaurante.

---

<div align="center">

Feito por [Estevam Souza](https://www.estevamsouza.com.br)

</div>
