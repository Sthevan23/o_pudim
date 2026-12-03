(function () {
  const money = (n) => Number(n || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const val = (id) => (document.getElementById(id)?.value || "").trim();
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));

  function prettyPhone(raw) {
    const d = String(raw || "").replace(/\D/g, "");
    if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
    if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return String(raw || "").trim();
  }

  function reservaLinhas(r, qty, total, address) {
    const rows = [
      ["Pedido", (r.items || []).map((i) => `${i.qty}x ${NatalCart.find(i.id)?.name || i.id}`).join("\n")],
      ["Total", total],
      ["Nome", r.customerName],
      ["WhatsApp", prettyPhone(r.phone)],
      ["Pagamento", r.payment],
      ["Data", r.desiredDate],
      ["Receber", r.receiveMethod],
    ];
    if (address) rows.push(["Endereço", address]);
    return rows;
  }

  function reservaWhatsApp(r, qty, total, address) {
    const parts = ["*Reserva de Natal — O! Pudim*", ""];
    reservaLinhas(r, qty, total, address).forEach(([label, value]) => {
      parts.push(`*${label}*`);
      parts.push(value);
      parts.push("");
    });
    return parts.join("\n").trim();
  }

  function resumoHtml(rows) {
    return `<div class="resumo">${rows.map(([k, v]) => `<div><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join("")}</div>`;
  }

  function isEntrega() {
    return val("r-receive").startsWith("Entrega");
  }

  function toggleAddress() {
    const box = document.getElementById("r-address-block");
    const on = isEntrega();
    box.hidden = !on;
    ["r-street", "r-number", "r-bairro", "r-city"].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.required = on;
      if (on && id === "r-city") {
        const rec = val("r-receive");
        const cidade = rec.endsWith("Divinópolis") ? "Divinópolis" : "Lagoa da Prata";
        if (!el.value.trim() || el.dataset.auto !== "0") el.value = cidade;
      }
    });
  }

  const cityEl = document.getElementById("r-city");
  if (cityEl) cityEl.addEventListener("input", () => { cityEl.dataset.auto = "0"; });

  function deliveryAddress() {
    if (!isEntrega()) return "";
    const street = val("r-street");
    const number = val("r-number");
    const bairro = val("r-bairro");
    const comp = val("r-comp");
    const city = val("r-city");
    const ref = val("r-ref");
    const parts = [];
    const line = [street, number].filter(Boolean).join(", ");
    if (line) parts.push(line);
    if (bairro) parts.push(bairro);
    if (city) parts.push(city);
    if (comp) parts.push(comp);
    if (ref) parts.push("Ref.: " + ref);
    return parts.join(" · ");
  }

  function render() {
    const lines = NatalCart.lines();
    const has = lines.length > 0;
    document.getElementById("cart-empty").hidden = has;
    document.getElementById("cart-item").hidden = !has;
    document.getElementById("checkout-box").hidden = !has;
    document.getElementById("cart-lines").innerHTML = lines.map((l) => `
      <article class="cart-item" data-id="${esc(l.id)}">
        <img src="${esc(l.image)}" alt="${esc(l.name)}">
        <div>
          <h3>${esc(l.name)}</h3>
          <p>${esc(l.detail)} · ${money(l.price)}</p>
          <div class="qty" role="group" aria-label="Quantidade">
            <button type="button" class="qty__btn" data-act="minus" aria-label="Diminuir quantidade"><i class="fa-solid fa-minus" aria-hidden="true"></i></button>
            <strong class="qty__value">${l.qty}</strong>
            <button type="button" class="qty__btn qty__btn--plus" data-act="plus" aria-label="Aumentar quantidade" ${l.qty >= NatalCart.MAX ? "disabled" : ""}><i class="fa-solid fa-plus" aria-hidden="true"></i></button>
          </div>
        </div>
        <strong class="cart-item__sum">${money(l.qty * l.price)}</strong>
      </article>`).join("");
    document.getElementById("cart-total").textContent = money(NatalCart.total());
  }

  document.getElementById("cart-lines").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-act]");
    const card = btn && btn.closest("[data-id]");
    if (!card) return;
    const id = card.dataset.id;
    NatalCart.setQty(id, (NatalCart.read()[id] || 0) + (btn.dataset.act === "plus" ? 1 : -1));
    render();
  });
  document.getElementById("r-receive").addEventListener("change", toggleAddress);
  toggleAddress();

  document.getElementById("reserva-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const qty = NatalCart.count();
    if (qty < 1) return;
    const items = NatalCart.lines().map((l) => ({ id: l.id, qty: l.qty }));
    if (isEntrega() && (!val("r-street") || !val("r-number") || !val("r-bairro") || !val("r-city"))) {
      return;
    }
    const btn = document.getElementById("reserva-submit");
    const msg = document.getElementById("reserva-msg");
    btn.disabled = true;
    msg.hidden = true;
    const address = deliveryAddress();
    const payload = {
      action: "create_reserva",
      reserva: {
        customerName: val("r-name"),
        phone: val("r-phone"),
        qty,
        payment: val("r-pay"),
        desiredDate: val("r-date"),
        receiveMethod: val("r-receive"),
        street: val("r-street"),
        number: val("r-number"),
        neighborhood: val("r-bairro"),
        complement: val("r-comp"),
        city: val("r-city"),
        reference: val("r-ref"),
        deliveryAddress: address,
        items,
      },
    };
    const total = money(NatalCart.total());
    const rows = reservaLinhas(payload.reserva, qty, total, address);
    try {
      const res = await fetch("api/data.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        const why = data.detail || data.error || "Não foi possível gravar a reserva.";
        throw new Error(why);
      }
      NatalCart.clear();
      document.getElementById("checkout-box").innerHTML = `
        <h2>Reserva confirmada</h2>
        <p>Pedido <strong>${esc(data.number)}</strong> recebido. Ele já aparece no painel.</p>
        ${resumoHtml(rows)}
        <p style="margin-top:1rem"><a class="btn btn--primary" href="index.html">Voltar ao site</a></p>`;
      render();
    } catch (err) {
      window.open(Storage.waLink(reservaWhatsApp(payload.reserva, qty, total, address)), "_blank", "noopener");
      msg.hidden = false;
      msg.textContent = "Não deu para gravar no painel. Abrimos o WhatsApp com a reserva para não perder o pedido.";
      btn.disabled = false;
    }
  });

  Storage.loadCatalog().then(() => {
    if (Storage.getSettings().showNatal === false) {
      window.location.replace("index.html");
      return;
    }
    render();
  }).catch(render);
})();
