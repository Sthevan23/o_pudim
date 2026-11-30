<?php
// Opções da reserva de Natal. Os preços valem AQUI (servidor); o navegador só manda id e quantidade.

function pudim_natal_catalog(): array {
  return [
    'p-natal' => ['name' => 'Pudim Tradicional Família', 'price' => 65.00],
    'p-natal-baunilha' => ['name' => 'Pudim de Fava de Baunilha Bourbon', 'price' => 90.00],
    'p-natal-caramelo' => ['name' => 'Pudim Tradicional com Caramelo & Flor de Sal', 'price' => 70.00],
    'p-natal-zero' => ['name' => 'Pudim Zero Açúcar Família', 'price' => 80.00],
  ];
}

/** @return array{items: array<int,array>, qty: int, total: float} */
function pudim_natal_resolve_items(array $reserva): array {
  $catalog = pudim_natal_catalog();
  $raw = $reserva['items'] ?? null;
  if (!is_array($raw) || !$raw) {
    // navegador antigo: só quantidade do pudim família
    $raw = [['id' => 'p-natal', 'qty' => $reserva['qty'] ?? 1]];
  }
  $merged = [];
  foreach ($raw as $it) {
    if (!is_array($it)) continue;
    $id = (string) ($it['id'] ?? '');
    if (!isset($catalog[$id])) continue;
    $merged[$id] = min(20, ($merged[$id] ?? 0) + max(0, (int) ($it['qty'] ?? 0)));
  }
  $items = [];
  $qty = 0;
  $total = 0.0;
  foreach ($merged as $id => $q) {
    if ($q < 1) continue;
    $price = $catalog[$id]['price'];
    $items[] = ['productId' => $id, 'name' => $catalog[$id]['name'], 'qty' => $q, 'price' => $price];
    $qty += $q;
    $total += $q * $price;
  }
  if (!$items) throw new InvalidArgumentException('Escolha ao menos um pudim.');
  return ['items' => $items, 'qty' => $qty, 'total' => $total];
}

function pudim_natal_summary(array $items): string {
  $parts = [];
  foreach ($items as $i) $parts[] = $i['qty'] . 'x ' . $i['name'];
  $s = implode(' + ', $parts);
  return function_exists('mb_substr') ? mb_substr($s, 0, 190) : substr($s, 0, 190);
}
