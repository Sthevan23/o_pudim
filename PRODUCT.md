# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Moradores de Lagoa da Prata (MG) e região que querem pudim artesanal para consumo, presente ou data especial. Escolhem no site e fecham o pedido pelo WhatsApp; no Natal, fazem reserva antecipada pelo carrinho. Acesso majoritariamente mobile (inferido, não confirmado). A dona/equipe gerencia cardápio e reservas pelo painel `/admin`.

## Product Purpose

Vitrine e canal de pedidos do O! Pudim: apresentar os sabores, levar o cliente ao pedido via WhatsApp e captar reservas de Natal (tabela `reservas_natal`). Sucesso = pedidos e reservas concluídos sem atrito.

## Positioning

Marca de pudim artesanal com sabores autorais (Ferrero Gold, Lótus, Avelã, Caju-goiabada etc.), estendida a picolé de pudim, gelato e geladinho. Não é doceria genérica.

## Operating Context

Hospedado na Hostinger (HTML/CSS/JS + PHP + MySQL, sem Node). Pedidos fecham no WhatsApp (37) 9119-4019. Instagram @opudimgold. `catalog.json` mantém o cardápio público funcionando mesmo com MySQL lento. Reserva de Natal vive em `reserva.html` (URL limpa `/reserva`).

## Capabilities and Constraints

- Páginas: início, `/produtos`, `/reserva`, painel admin (`admin/`), API PHP (`api/`).
- Sem build step nem framework; manter HTML/CSS/JS estático + PHP.
- Preços são gerenciados no painel. Política de exibição pública de preços não está fechada: o README diz que não aparecem; commits recentes mostram preços de picolé, gelato e geladinho em /produtos. Em aberto.
- Fotos de produto em `products/`; logo em `products/logo.png`.

## Brand Commitments

Nome "O! Pudim" (com exclamação). Fotos e logo existentes são o material da marca. Nenhum compromisso visual adicional foi declarado.

## Evidence on Hand

Fotos reais dos produtos e cartões de agradecimento em `products/`. Não há depoimentos, números de vendas ou prêmios registrados: não inventar.

## Product Principles

1. O caminho até o WhatsApp ou a reserva é sempre curto e visível.
2. O sabor e o produto real (foto) vêm antes de qualquer decoração.
3. Funciona rápido no celular e com conexão fraca; o cardápio nunca depende só do banco.
4. Só afirmar o que a marca pode comprovar (artesanal, sabores, cidade).
