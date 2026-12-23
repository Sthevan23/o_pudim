<?php
// Apagar e editar pedidos/reservas pelo painel. Chamado só depois de validar a senha do admin.
require_once __DIR__ . '/natal_items.php';

function pudim_admin_is_reserva(string $id): bool {
  return strpos($id, 'rn-') === 0;
}

/** @return bool true se algo foi apagado em algum lugar */
function pudim_admin_delete_order(string $id): bool {
  $done = false;
  try {
    $orders = pudim_file_load_reservas();
    $keep = array_values(array_filter($orders, static fn($o) => (string) ($o['id'] ?? '') !== $id));
    if (count($keep) !== count($orders)) {
      pudim_file_save_reservas($keep);
      $done = true;
    }
  } catch (Throwable $e) { /* segue para o MySQL */ }
  try {
    $pdo = pudim_db();
    if (pudim_admin_is_reserva($id)) {
      if (pudim_table_exists($pdo, 'reservas_natal')) {
        $st = $pdo->prepare('DELETE FROM reservas_natal WHERE id = ?');
        $st->execute([$id]);
        if ($st->rowCount() > 0) $done = true;
      }
    } else {
      $st = $pdo->prepare('DELETE FROM orders WHERE id = ?'); // order_items some em cascata
      $st->execute([$id]);
      if ($st->rowCount() > 0) $done = true;
    }
    try {
      $pdo->prepare('DELETE FROM finance WHERE order_id = ?')->execute([$id]);
    } catch (Throwable $e) { /* finance é opcional */ }
  } catch (Throwable $e) { /* sem MySQL: o arquivo já cuidou */ }
  return $done;
}

/**
 * Valida e normaliza a edição de uma reserva de Natal.
 * @return array{name:string,phone:string,payment:string,date:string,receive:string,address:string,resolved:array}
 */
function pudim_admin_clean_reserva_patch(array $p): array {
  $name = trim((string) ($p['clientName'] ?? ''));
  $phone = preg_replace('/\D+/', '', (string) ($p['clientWhatsapp'] ?? ''));
  $payment = trim((string) ($p['payment'] ?? ''));
  $date = trim((string) ($p['desiredDate'] ?? ''));
  $receive = trim((string) ($p['receiveMethod'] ?? ''));
  $address = trim((string) ($p['deliveryAddress'] ?? ''));
  if ($name === '' || strlen($phone) < 10) {
    throw new InvalidArgumentException('Informe o nome e um WhatsApp válido.');
  }
  if (!in_array($payment, ['Pix', 'Cartão de débito', 'Cartão de crédito'], true)) {
    throw new InvalidArgumentException('Forma de pagamento inválida.');
  }
  if (!in_array($date, ['23/12/2026', '24/12/2026'], true)) {
    throw new InvalidArgumentException('Data de entrega inválida.');
  }
  if ($receive === '') {
    throw new InvalidArgumentException('Informe como o cliente vai receber.');
  }
  $cut = static fn(string $s, int $n): string => function_exists('mb_substr') ? mb_substr($s, 0, $n) : substr($s, 0, $n);
  $items = [];
  foreach (is_array($p['items'] ?? null) ? $p['items'] : [] as $it) {
    if (is_array($it)) $items[] = ['id' => (string) ($it['id'] ?? $it['productId'] ?? ''), 'qty' => $it['qty'] ?? 0];
  }
  $resolved = pudim_natal_resolve_items(['items' => $items ?: [['id' => '', 'qty' => 0]]], true);
  return [
    'name' => $cut($name, 190), 'phone' => $phone, 'payment' => $payment, 'date' => $date,
    'receive' => $cut($receive, 120), 'address' => $cut($address, 500), 'resolved' => $resolved,
  ];
}

/** @return array|null o pedido atualizado (formato do painel) ou null se não achou */
function pudim_admin_update_reserva(string $id, array $patch): ?array {
  $c = pudim_admin_clean_reserva_patch($patch);
  $r = $c['resolved'];
  $notes = trim('Natal · ' . $c['payment'] . ' · ' . $c['date'] . ' · ' . $c['receive'] . ($c['address'] !== '' ? ' · ' . $c['address'] : ''));
  $updated = null;

  try {
    $orders = pudim_file_load_reservas();
    $found = false;
    foreach ($orders as &$o) {
      if ((string) ($o['id'] ?? '') !== $id) continue;
      $o['clientName'] = $c['name'];
      $o['clientWhatsapp'] = $c['phone'];
      $o['payment'] = $c['payment'];
      $o['desiredDate'] = $c['date'];
      $o['receiveMethod'] = $c['receive'];
      $o['deliveryAddress'] = $c['address'];
      $o['notes'] = $notes;
      $o['qty'] = $r['qty'];
      $o['total'] = $r['total'];
      $o['items'] = $r['items'];
      $updated = $o;
      $found = true;
    }
    unset($o);
    if ($found) pudim_file_save_reservas($orders);
  } catch (Throwable $e) { /* segue para o MySQL */ }

  try {
    $pdo = pudim_db();
    if (pudim_table_exists($pdo, 'reservas_natal')) {
      pudim_ensure_reservas_natal($pdo);
      $price = round($r['total'] / $r['qty'], 2);
      $args = [
        $c['name'], $c['phone'], $r['qty'], $c['payment'], $c['date'], $c['receive'],
        $r['items'][0]['productId'], pudim_natal_summary($r['items']), $price, $r['total'],
      ];
      try {
        $st = $pdo->prepare(
          'UPDATE reservas_natal SET customer_name=?, phone=?, qty=?, payment=?, desired_date=?, receive_method=?,
             product_id=?, product_name=?, price=?, total=?, delivery_address=?, items_json=? WHERE id=?'
        );
        $st->execute(array_merge($args, [$c['address'] !== '' ? $c['address'] : null, json_encode($r['items'], JSON_UNESCAPED_UNICODE), $id]));
      } catch (Throwable $e) {
        $st = $pdo->prepare(
          'UPDATE reservas_natal SET customer_name=?, phone=?, qty=?, payment=?, desired_date=?, receive_method=?,
             product_id=?, product_name=?, price=?, total=? WHERE id=?'
        );
        $st->execute(array_merge($args, [$id]));
      }
      if ($st->rowCount() > 0 && $updated === null) {
        $updated = ['id' => $id, 'clientName' => $c['name'], 'clientWhatsapp' => $c['phone'], 'payment' => $c['payment'],
          'desiredDate' => $c['date'], 'receiveMethod' => $c['receive'], 'deliveryAddress' => $c['address'],
          'notes' => $notes, 'total' => $r['total'], 'items' => $r['items']];
      }
      try {
        $pdo->prepare('UPDATE finance SET amount = ? WHERE order_id = ?')->execute([$r['total'], $id]);
      } catch (Throwable $e) { /* finance é opcional */ }
    }
  } catch (Throwable $e) { /* sem MySQL: o arquivo já cuidou */ }
  return $updated;
}

/** Pedido comum (tabela orders): só dados do cliente e observações. */
function pudim_admin_update_plain_order(string $id, array $patch): bool {
  $name = trim((string) ($patch['clientName'] ?? ''));
  if ($name === '') throw new InvalidArgumentException('Informe o nome do cliente.');
  $phone = preg_replace('/\D+/', '', (string) ($patch['clientWhatsapp'] ?? ''));
  $notes = trim((string) ($patch['notes'] ?? ''));
  $pdo = pudim_db();
  $st = $pdo->prepare('UPDATE orders SET client_name = ?, client_whatsapp = ?, notes = ? WHERE id = ?');
  $st->execute([$name, $phone, $notes !== '' ? $notes : null, $id]);
  return $st->rowCount() > 0;
}
