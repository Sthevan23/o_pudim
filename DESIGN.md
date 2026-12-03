---
name: O! Pudim
description: Pudim artesanal de Lagoa da Prata, em tons de caramelo e creme, com serifa editorial e cantos generosos.
colors:
  chocolate-caramelizado: "#5a3825"
  caramelo-dourado: "#c58b5c"
  caramelo-queimado-texto: "#8a5528"
  creme-de-leite: "#f5e6d3"
  papel-de-padaria: "#fff9f5"
  cafe-escuro: "#241a15"
  cafe-suave: "#6e5a4c"
  branco-porcelana: "#ffffff"
  borda-de-calda: "#e7d8cc"
  whatsapp-verde: "#25d366"
  natal-vinho: "#5e0f1a"
typography:
  display:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(2rem, 4vw, 3.1rem)"
    fontWeight: 600
    lineHeight: 1.12
  title:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "1.35rem"
    fontWeight: 600
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 700
    letterSpacing: "0.24em"
rounded:
  sm: "0.8rem"
  md: "1.2rem"
  lg: "1.6rem"
  xl: "2rem"
  pill: "999px"
spacing:
  sm: "0.7rem"
  md: "1.3rem"
  lg: "2.4rem"
  section: "5.5rem"
components:
  button-primary:
    backgroundColor: "{colors.chocolate-caramelizado}"
    textColor: "{colors.branco-porcelana}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.3rem"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.chocolate-caramelizado}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.3rem"
  button-whatsapp:
    backgroundColor: "{colors.whatsapp-verde}"
    textColor: "{colors.branco-porcelana}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.3rem"
  card:
    backgroundColor: "{colors.branco-porcelana}"
    rounded: "{rounded.lg}"
  field:
    backgroundColor: "{colors.branco-porcelana}"
    rounded: "{rounded.sm}"
    padding: "0.7rem 0.85rem"
---

# Design System: O! Pudim

## Overview

**Creative North Star: "A Vitrine da Confeitaria"**

Uma vitrine de confeitaria artesanal: fundo de papel creme, calda de caramelo como única temperatura de cor e o produto fotografado como protagonista. A serifa Playfair dá o tom de receita de família com acabamento; Manrope mantém a leitura limpa e rápida no celular. Tudo é arredondado e macio, como o próprio pudim.

A densidade é baixa a média: seções com respiro generoso (5,5rem), cartões brancos flutuando sobre o creme, poucas cores. O destaque emocional vem das fotos em `products/`, não de ornamento. (Descrição inferida do código; não houve rodada de validação com a dona da marca.)

**Key Characteristics:**
- Paleta monocromática quente: marrons e caramelos com fundo creme.
- Serifa para título e nome de sabor, sans para todo o resto.
- Cantos grandes (1,2–2rem) e botões em pílula.
- Sombras suaves tingidas de marrom, nunca cinza neutro.
- Verde do WhatsApp é o único acento frio, reservado ao pedido.
- Natal ganha um vinho (`#5e0f1a`) só no bloco de kit/reserva sazonal.

## Colors

Marrons de doce e caramelo sobre creme; um verde funcional e um vinho sazonal.

### Primary
- **Chocolate Caramelizado** (#5a3825): botão primário, títulos de ação, contador do carrinho, foco, filtro ativo.

### Secondary
- **Caramelo Dourado** (#c58b5c): categorias em caixa-alta nos cartões, brilhos radiais de fundo (a ~18–22% de opacidade).
- **Caramelo Queimado** (#8a5528): texto de eyebrow; versão mais escura do caramelo para contraste de texto.

### Tertiary
- **WhatsApp Verde** (#25d366): botão de pedido e botão flutuante. Só para o canal WhatsApp.
- **Natal Vinho** (#5e0f1a): ícones do bloco kit de Natal. Sazonal, não faz parte do núcleo.

### Neutral
- **Papel de Padaria** (#fff9f5): fundo da página.
- **Creme de Leite** (#f5e6d3): fundo de seções (misturado com branco 55–82%), chips e avisos.
- **Café Escuro** (#241a15): texto principal.
- **Café Suave** (#6e5a4c): texto secundário, leads.
- **Branco Porcelana** (#ffffff): cartões e campos.
- **Borda de Calda** (#e7d8cc): contorno de campos e divisores (linhas leves em rgba(90,56,37,.12)).

### Named Rules
**A Regra da Calda.** Todo cinza é um marrom. Sombras, bordas e texto secundário usam matiz de café/caramelo, nunca cinza neutro.
**A Regra do Verde Único.** Verde só aparece no WhatsApp. Se não leva ao pedido, não é verde.

## Typography

**Display Font:** Playfair Display (com Georgia, serif)
**Body Font:** Manrope (com system-ui, sans-serif)

**Character:** Serifa de contraste alto para o lado artesanal e afetivo, sans geométrica humanista para informação e botões.

### Hierarchy
- **Display** (600, clamp(2rem, 4vw, 3.1rem), 1.12): títulos de seção e marca.
- **Title** (600, 1.35rem): nome do sabor nos cartões.
- **Body** (400–600, 1rem, 1.6): texto corrido; leads limitados a 36rem.
- **Label** (700, 0.72rem, 0.24em, caixa-alta): eyebrow acima dos títulos; categorias usam 0.12em.

### Named Rules
**A Regra da Serifa Rara.** Playfair só em títulos e nomes de sabor; botões, formulários e navegação sempre em Manrope.

## Layout

Container de `min(1120px, 100% - 2.4rem)` centralizado. Seções com 5,5rem de padding vertical. Grades de produtos em colunas responsivas; cartões de foto em proporção 4/5. Cabeçalho fixo de 4,4rem que ganha fundo translúcido com blur ao rolar. Abaixo de 900px a navegação vira menu recolhido e grades de duas colunas viram uma; abaixo de 560px o espaçamento aperta. Botão flutuante do WhatsApp fixo no canto.

## Elevation & Depth

Híbrido: base creme chapada, cartões brancos elevados por sombras suaves e largas tingidas de marrom.

### Shadow Vocabulary
- **Padrão** (`0 18px 40px rgba(90,56,37,.10)`): cartões principais, carrinho, botão flutuante.
- **Leve** (`0 10px 28px rgba(90,56,37,.07)`): cartões de produto em repouso.
- **Hover de botão/cartão** (`0 12px 24px rgba(90,56,37,.10)`): resposta ao passar o mouse, com `translateY(-1px)`.

### Named Rules
**A Regra da Sombra Quente.** Sombra sempre em rgba(90,56,37,…) com opacidade ≤ .16 (exceto a mídia do kit, .45 com raio negativo).

## Shapes

Linguagem de formas macias: cartões 1,6rem, painéis grandes 2rem, campos 0,8rem, fotos 0,9–1,2rem, botões, filtros e chips em pílula (999px). Nenhum canto reto. Foto de rosto/marca em círculo.

## Components

### Buttons
- **Shape:** pílula (999px), padding 0,8rem 1,3rem, peso 600.
- **Primary:** fundo Chocolate Caramelizado, texto branco; hover sobe 1px e ganha sombra.
- **Outline:** transparente, borda 1px rgba(90,56,37,.25), texto chocolate.
- **WhatsApp:** fundo #25d366, texto branco.
- **Ghost:** sem fundo, texto chocolate.

### Cards / Containers
- **Corner Style:** 1,6rem (`--radius`).
- **Background:** branco porcelana sobre creme.
- **Shadow Strategy:** Leve em repouso; imagem do cartão dá zoom lento (700ms) no hover.
- **Internal Padding:** 1rem 1,1rem 1,15rem; categoria em caramelo, nome em Playfair.

### Chips / Filtros
- **Style:** pílula branca com borda leve; ativo vira chocolate com texto branco.

### Inputs / Fields
- **Style:** fundo branco, borda 1px #e7d8cc, raio 0,8rem, rótulo acima em chocolate peso 600.
- **Focus:** anel `outline: 3px solid` chocolate com offset 3px.

### Navigation
- Texto Manrope 0,9rem em café suave; hover chocolate. Carrinho em círculo de 42px com contador em pílula chocolate. Mobile: botão de menu de três linhas.

## Do's and Don'ts

### Do:
- **Do** deixar a foto do produto dominar o cartão e a seção.
- **Do** usar `var(--ease)` (cubic-bezier(.22,1,.36,1)) em transições de 180–220ms.
- **Do** manter o foco visível (3px chocolate) e respeitar `prefers-reduced-motion`.
- **Do** manter o caminho para WhatsApp/reserva sempre à vista.

### Don't:
- **Don't** usar cinza neutro, preto puro ou sombra fria.
- **Don't** usar verde fora do WhatsApp.
- **Don't** levar o vinho de Natal para o resto do site fora do bloco sazonal.
- **Don't** usar cantos retos ou serifa em botões e formulários.
