function carregarCaixa() {
  const container = document.getElementById("caixa-pedidos");
  container.innerHTML = "";

  const pedidosCaixa = JSON.parse(localStorage.getItem("pedidosCaixa")) || [];

  if (pedidosCaixa.length === 0) {
    container.innerHTML = "<p>Nenhum pedido para pagamento.</p>";
    return;
  }

  pedidosCaixa.forEach((pedido, index) => {
    const div = document.createElement("div");
    div.classList.add("pedido");

    const header = document.createElement("h3");
    header.textContent = `🪑 Mesa ${pedido.mesa} - ${pedido.horario}`;
    div.appendChild(header);

    const lista = document.createElement("ul");
    pedido.itens.forEach(item => {
      const li = document.createElement("li");
      li.textContent = `${item.item} - R$ ${(item.preco * item.quantidade).toFixed(2)}`;
      lista.appendChild(li);
    });
    div.appendChild(lista);

    if (pedido.observacao && pedido.observacao.trim() !== "") {
      const obs = document.createElement("p");
      obs.innerHTML = `<em>📝 Observação: ${pedido.observacao}</em>`;
      div.appendChild(obs);
    }

    // TAXA DE GARÇOM
    const taxaContainer = document.createElement("div");
    taxaContainer.style.margin = "10px 0";

    const checkboxTaxa = document.createElement("input");
    checkboxTaxa.type = "checkbox";
    checkboxTaxa.id = `taxa-${index}`;
    checkboxTaxa.checked = true; // <-- checkbox ativado por padrão

    const labelTaxa = document.createElement("label");
    labelTaxa.htmlFor = `taxa-${index}`;
    labelTaxa.textContent = " Adicionar taxa de garçom (10%)";

    taxaContainer.appendChild(checkboxTaxa);
    taxaContainer.appendChild(labelTaxa);
    div.appendChild(taxaContainer);

    // TOTAL
    const total = document.createElement("p");
    total.classList.add("total");
    // Total inicial já inclui a taxa
    let valorInicial = checkboxTaxa.checked ? pedido.total * 1.10 : pedido.total;
    total.textContent = `Total: R$ ${valorInicial.toFixed(2)}`;
    div.appendChild(total);

    // Atualiza total quando marcar/desmarcar taxa
    checkboxTaxa.addEventListener("change", () => {
      let valorFinal = checkboxTaxa.checked ? pedido.total * 1.10 : pedido.total;
      total.textContent = `Total: R$ ${valorFinal.toFixed(2)}`;
    });

    // Forma de Pagamento
    const selectPagamento = document.createElement("select");
    selectPagamento.innerHTML = `
      <option value="">Selecione a forma de pagamento</option>
      <option value="Dinheiro">Dinheiro</option>
      <option value="Cartão">Cartão</option>
      <option value="Pix">Pix</option>
    `;
    div.appendChild(selectPagamento);

    // Botão Pagar
    const botaoPagar = document.createElement("button");
    botaoPagar.textContent = "💵 Finalizar Pagamento";
    botaoPagar.onclick = () => {
      if (!selectPagamento.value) {
        alert("Por favor, selecione a forma de pagamento.");
        return;
      }

      let valorFinal = checkboxTaxa.checked ? pedido.total * 1.10 : pedido.total;
      finalizarPagamento(index, selectPagamento.value, valorFinal);
    };
    div.appendChild(botaoPagar);

    container.appendChild(div);
  });
}

function finalizarPagamento(index, formaPagamento, valor) {
  let pedidosCaixa = JSON.parse(localStorage.getItem("pedidosCaixa")) || [];
  const pedidoConcluido = pedidosCaixa.splice(index, 1)[0];

  let vendas = JSON.parse(localStorage.getItem("vendas")) || [];
  vendas.push({
    valor: valor,
    forma: formaPagamento,
    data: new Date().toLocaleString()
  });
  localStorage.setItem("vendas", JSON.stringify(vendas));

  localStorage.setItem("pedidosCaixa", JSON.stringify(pedidosCaixa));
  carregarCaixa();
  alert(`Pagamento de R$ ${valor.toFixed(2)} registrado com sucesso!`);
}

carregarCaixa();
