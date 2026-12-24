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

  // Regras de recebimento. Padrão local (seguro, sem Divinópolis); o servidor
  // (api/data.php?action=natal_options) é a fonte e substitui isto ao responder.
  let zonas = [
    { value: "Entrega em Lagoa da Prata", tipo: "entrega", cidades: ["Lagoa da Prata"], datas: null },
    { value: "Retirada na .7 Express", tipo: "retirada", cidades: [], datas: null },
    { value: "Retirada no Restaurante do Taioba", tipo: "retirada", cidades: [], datas: null },
  ];

  const norm = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
  const zonaAtual = () => zonas.find((z) => z.value === val("r-receive")) || null;
  const zonaVale = (z, date) => !z.datas || !date || z.datas.includes(date);

  function isEntrega() {
    const z = zonaAtual();
    return !!z && z.tipo === "entrega";
  }

  function cidadeCanonica(z, city) {
    const want = norm(city);
    return (z.cidades || []).find((c) => norm(c) === want) || "";
  }

  // Mantém no select só as opções válidas para a data de entrega escolhida.
  function syncReceiveOptions() {
    const sel = document.getElementById("r-receive");
    const date = val("r-date");
    zonas.forEach((z) => {
      const existing = Array.from(sel.options).find((o) => o.value === z.value);
      const show = zonaVale(z, date);
      if (show && !existing) {
        const o = document.createElement("option");
        o.value = z.value;
        o.textContent = z.value;
        const lastEntrega = Array.from(sel.options).filter((x) => x.value.startsWith("Entrega")).pop();
        if (z.tipo === "entrega" && lastEntrega) lastEntrega.after(o);
        else sel.appendChild(o);
      } else if (!show && existing) {
        existing.remove();
      }
    });
    if (sel.value && !zonaAtual()) sel.value = "";
    toggleAddress();
  }

  function toggleAddress() {
    const box = document.getElementById("r-address-block");
    const z = zonaAtual();
    const on = isEntrega();
    box.hidden = !on;
    ["r-street", "r-number", "r-bairro", "r-city"].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.required = on;
    });
    const cityEl = document.getElementById("r-city");
    if (cityEl && on && z) {
      const unica = z.cidades.length === 1;
      cityEl.readOnly = unica;
      if (unica || !cidadeCanonica(z, cityEl.value)) cityEl.value = z.cidades[0];
    } else if (cityEl) {
      cityEl.readOnly = false;
    }
  }

  async function carregarOpcoes() {
    try {
      const res = await fetch("api/data.php?action=natal_options", { cache: "no-store" });
      const data = await res.json();
      if (res.ok && data.ok && Array.isArray(data.options) && data.options.length) {
        zonas = data.options;
      }
    } catch (e) { /* mantém o padrão local */ }
    syncReceiveOptions();
  }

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
  document.getElementById("r-date").addEventListener("change", syncReceiveOptions);
  syncReceiveOptions();
  carregarOpcoes();

  document.getElementById("reserva-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const qty = NatalCart.count();
    if (qty < 1) return;
    const items = NatalCart.lines().map((l) => ({ id: l.id, qty: l.qty }));
    const btn = document.getElementById("reserva-submit");
    const msg = document.getElementById("reserva-msg");
    const refuse = (text) => { msg.hidden = false; msg.textContent = text; };
    const zona = zonaAtual();
    if (!zona || !zonaVale(zona, val("r-date"))) {
      refuse("Esta opção de recebimento não está disponível para a data escolhida.");
      return;
    }
    if (zona.tipo === "entrega") {
      if (!val("r-street") || !val("r-number") || !val("r-bairro") || !val("r-city")) return;
      if (!cidadeCanonica(zona, val("r-city"))) {
        refuse(`A cidade informada não é atendida na opção "${zona.value}".`);
        return;
      }
      document.getElementById("r-city").value = cidadeCanonica(zona, val("r-city"));
    }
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
        const err = new Error(why);
        err.validation = res.status === 400;
        throw err;
      }
      NatalCart.clear();
      document.getElementById("checkout-box").innerHTML = `
        <h2>Reserva confirmada</h2>
        <p>Pedido <strong>${esc(data.number)}</strong> recebido. Ele já aparece no painel.</p>
        ${resumoHtml(rows)}
        <p style="margin-top:1rem"><a class="btn btn--primary" href="index.html">Voltar ao site</a></p>`;
      render();
    } catch (err) {
      if (err && err.validation) {
        refuse(err.message);
        btn.disabled = false;
        return;
      }
      window.open(Storage.waLink(reservaWhatsApp(payload.reserva, qty, total, address)), "_blank", "noopener");
      msg.hidden = false;
      msg.textContent = "Não deu para gravar no painel. Abrimos o WhatsApp com a reserva para não perder o pedido.";
      btn.disabled = false;
    }
  });

  Storage.loadCatalog().then(() => {
    if (NatalCart.PAUSED || Storage.getSettings().showNatal === false) {
      window.location.replace("index.html");
      return;
    }
    render();
  }).catch(render);
})();
