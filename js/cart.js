const NatalCart = (() => {
  const KEY = "opudim_natal_cart";
  const MAX = 20;
  const PAUSED = true; // reservas pausadas (espelha PUDIM_NATAL_PAUSADO no servidor)
  // esgotado: true = não aparece para o cliente nem entra no carrinho (espelha api/natal_items.php)
  const PRODUCTS = [
    { id: "p-natal", name: "Pudim Tradicional Família", price: 65, image: "products/natal-familia.png", detail: "1,1 kg · serve até 10 pessoas" },
    { id: "p-natal-baunilha", esgotado: true, name: "Pudim de Fava de Baunilha Bourbon", price: 90, image: "products/natal-baunilha.jpg", detail: "1,1 L · serve até 10 pessoas" },
    { id: "p-natal-caramelo", esgotado: true, name: "Pudim Tradicional com Caramelo & Flor de Sal", price: 70, image: "products/natal-caramelo-flor-de-sal.jpg", detail: "1,1 L · serve até 10 pessoas" },
    { id: "p-natal-zero", esgotado: true, name: "Pudim Zero Açúcar Família", price: 80, image: "products/pudim-zero-proteico-1100ml.jpg", detail: "1,1 L · zero adição de açúcares e proteico · serve até 10 pessoas" },
  ];

  const clamp = (n) => Math.max(0, Math.min(MAX, Number(n) || 0));
  const find = (id) => PRODUCTS.find((p) => p.id === id);

  function read() {
    const items = {};
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "null");
      if (raw && raw.items && typeof raw.items === "object") {
        PRODUCTS.filter((p) => !p.esgotado).forEach((p) => { const q = clamp(raw.items[p.id]); if (q > 0) items[p.id] = q; });
      } else if (raw && Number(raw.qty) > 0) {
        items["p-natal"] = clamp(raw.qty); // formato antigo
      }
    } catch { /* ignore */ }
    return items;
  }

  function save(items) {
    try {
      if (!Object.keys(items).length) localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, JSON.stringify({ items }));
    } catch { /* ignore */ }
    paint();
  }

  function setQty(id, qty) {
    if (!find(id) || find(id).esgotado) return 0;
    const items = read();
    const q = clamp(qty);
    if (q > 0) items[id] = q; else delete items[id];
    save(items);
    return q;
  }

  function add(id, n = 1) {
    return setQty(id, (read()[id] || 0) + n);
  }

  function clear() { save({}); }

  function lines() {
    const items = read();
    return PRODUCTS.filter((p) => items[p.id]).map((p) => ({ ...p, qty: items[p.id] }));
  }

  function count() {
    return lines().reduce((s, l) => s + l.qty, 0);
  }

  function total() {
    return lines().reduce((s, l) => s + l.qty * l.price, 0);
  }

  function paint() {
    const qty = PAUSED ? 0 : count();
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = String(qty);
      el.hidden = qty <= 0;
    });
    document.querySelectorAll("[data-cart-link]").forEach((el) => {
      el.classList.toggle("has-items", qty > 0);
    });
  }

  document.addEventListener("DOMContentLoaded", paint);

  return { MAX, PAUSED, PRODUCTS, find, read, setQty, add, clear, lines, count, total, paint };
})();
