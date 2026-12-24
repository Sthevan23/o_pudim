<?php
// Opções da reserva de Natal. Os preços valem AQUI (servidor); o navegador só manda id e quantidade.

// Reservas pausadas a pedido da loja (24/12/2026). Para reabrir: false aqui e PAUSED em js/cart.js.
const PUDIM_NATAL_PAUSADO = true;

function pudim_natal_catalog(): array {
  return [
    'p-natal' => ['name' => 'Pudim Tradicional Família', 'price' => 65.00],
    'p-natal-baunilha' => ['name' => 'Pudim de Fava de Baunilha Bourbon', 'price' => 90.00, 'esgotado' => true],
    'p-natal-caramelo' => ['name' => 'Pudim Tradicional com Caramelo & Flor de Sal', 'price' => 70.00, 'esgotado' => true],
    'p-natal-zero' => ['name' => 'Pudim Zero Açúcar Família', 'price' => 80.00, 'esgotado' => true],
  ];
}

/**
 * $admin = true: o painel pode manter/editar sabores esgotados em reservas já feitas.
 * @return array{items: array<int,array>, qty: int, total: float}
 */
function pudim_natal_resolve_items(array $reserva, bool $admin = false): array {
  if (!$admin && PUDIM_NATAL_PAUSADO) {
    throw new InvalidArgumentException('As reservas de Natal estão encerradas.');
  }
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
    if (!$admin && !empty($catalog[$id]['esgotado']) && (int) ($it['qty'] ?? 0) > 0) {
      throw new InvalidArgumentException($catalog[$id]['name'] . ' está esgotado. Remova do carrinho e escolha o tradicional.');
    }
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

// ---------------------------------------------------------------------------
// Regras de recebimento da reserva de Natal (fonte única; reserva_file.php,
// mysql_store.php e o endpoint natal_options usam só isto).
//
// Lagoa da Prata: atendimento regular. Divinópolis: exclusivo da campanha de
// Natal, só para entrega em 23 ou 24/12/2026. A janela vem da data DESEJADA
// de entrega e expira ao fim de 24/12/2026. Futuro: esta função pode ler a
// configuração do painel sem mudar quem a consome.
// ---------------------------------------------------------------------------

const PUDIM_NATAL_TZ = 'America/Sao_Paulo';

/** Localidades atendidas na área regular. Para ampliar, basta incluir aqui. */
function pudim_natal_localidades_regulares(): array {
  return ['Lagoa da Prata'];
}

/**
 * Cada zona: value (texto enviado pelo formulário), tipo (entrega|retirada),
 * cidades (entrega), datas (null = qualquer data da campanha), expira (null =
 * sem prazo), publica (false = aceito só por compatibilidade, nunca listado),
 * legado (true = remover depois do Natal de 2026).
 */
function pudim_natal_zones(): array {
  $lp = pudim_natal_localidades_regulares();
  return [
    ['value' => 'Entrega em Lagoa da Prata', 'tipo' => 'entrega', 'cidades' => $lp, 'datas' => null, 'expira' => null, 'publica' => true],
    ['value' => 'Entrega em Divinópolis', 'tipo' => 'entrega', 'cidades' => ['Divinópolis'], 'datas' => ['23/12/2026', '24/12/2026'], 'expira' => '2026-12-24 23:59:59', 'publica' => true],
    // Legado: navegadores com reserva.js antigo em cache. Mesma regra de Lagoa da Prata. Remover após o Natal de 2026.
    ['value' => 'Entrega', 'tipo' => 'entrega', 'cidades' => $lp, 'datas' => null, 'expira' => null, 'publica' => false, 'legado' => true],
    ['value' => 'Retirada na .7 Express', 'tipo' => 'retirada', 'cidades' => [], 'datas' => null, 'expira' => null, 'publica' => true],
    ['value' => 'Retirada no Restaurante do Taioba', 'tipo' => 'retirada', 'cidades' => [], 'datas' => null, 'expira' => null, 'publica' => true],
  ];
}

function pudim_natal_now(): DateTimeImmutable {
  return new DateTimeImmutable('now', new DateTimeZone(PUDIM_NATAL_TZ));
}

/** Minúsculas, sem acento, espaços colapsados. "  DIVINOPOLIS " == "Divinópolis". */
function pudim_natal_norm(string $s): string {
  $s = strtr($s, [
    'á'=>'a','à'=>'a','â'=>'a','ã'=>'a','ä'=>'a','Á'=>'a','À'=>'a','Â'=>'a','Ã'=>'a','Ä'=>'a',
    'é'=>'e','è'=>'e','ê'=>'e','ë'=>'e','É'=>'e','È'=>'e','Ê'=>'e','Ë'=>'e',
    'í'=>'i','ì'=>'i','î'=>'i','ï'=>'i','Í'=>'i','Ì'=>'i','Î'=>'i','Ï'=>'i',
    'ó'=>'o','ò'=>'o','ô'=>'o','õ'=>'o','ö'=>'o','Ó'=>'o','Ò'=>'o','Ô'=>'o','Õ'=>'o','Ö'=>'o',
    'ú'=>'u','ù'=>'u','û'=>'u','ü'=>'u','Ú'=>'u','Ù'=>'u','Û'=>'u','Ü'=>'u',
    'ç'=>'c','Ç'=>'c',
  ]);
  $s = strtolower($s);
  return trim(preg_replace('/\s+/', ' ', $s));
}

function pudim_natal_zone(string $receive): ?array {
  foreach (pudim_natal_zones() as $z) {
    if ($z['value'] === $receive) return $z;
  }
  return null;
}

/** A zona vale para esta data de entrega (dd/mm/aaaa) neste instante? */
function pudim_natal_zone_available(array $zone, string $date, ?DateTimeImmutable $now = null): bool {
  if ($zone['datas'] !== null && !in_array($date, $zone['datas'], true)) return false;
  if ($zone['expira'] !== null) {
    $now = $now ?? pudim_natal_now();
    $limit = new DateTimeImmutable($zone['expira'], new DateTimeZone(PUDIM_NATAL_TZ));
    if ($now > $limit) return false;
  }
  return true;
}

/**
 * Valida recebimento + data + cidade. Devolve ['tipo' => ..., 'cidade' => canônica|''].
 * @throws InvalidArgumentException
 */
function pudim_natal_check_receive(string $receive, string $date, string $city, ?DateTimeImmutable $now = null): array {
  $zone = pudim_natal_zone($receive);
  if ($zone === null) {
    throw new InvalidArgumentException('Preencha todos os dados da reserva.');
  }
  if (!pudim_natal_zone_available($zone, $date, $now)) {
    throw new InvalidArgumentException('Esta opção de recebimento não está disponível para a data escolhida.');
  }
  if ($zone['tipo'] === 'retirada') {
    return ['tipo' => 'retirada', 'cidade' => ''];
  }
  $want = pudim_natal_norm($city);
  if ($want === '') {
    throw new InvalidArgumentException('Preencha o endereço de entrega (rua, número, bairro e cidade).');
  }
  foreach ($zone['cidades'] as $c) {
    if (pudim_natal_norm($c) === $want) return ['tipo' => 'entrega', 'cidade' => $c];
  }
  throw new InvalidArgumentException('A cidade informada não é atendida na opção "' . $receive . '".');
}

/** Opções públicas e ainda vigentes (o cliente filtra por data de entrega). */
function pudim_natal_receive_options(?DateTimeImmutable $now = null): array {
  $out = [];
  foreach (pudim_natal_zones() as $z) {
    if (!$z['publica']) continue;
    if ($z['expira'] !== null && !pudim_natal_zone_available($z, $z['datas'][0] ?? '', $now)) continue;
    $out[] = ['value' => $z['value'], 'tipo' => $z['tipo'], 'cidades' => $z['cidades'], 'datas' => $z['datas']];
  }
  return $out;
}
