function carregarPedidos() {
  const container = document.getElementById("pedidos-recebidos");
  container.innerHTML = "";

  const todosPedidos = JSON.parse(localStorage.getItem("todosPedidos")) || [];

  if (todosPedidos.length === 0) {
    container.innerHTML = "<p>Nenhum pedido recebido ainda.</p>";
    return;
  }

  todosPedidos.forEach((pedido, index) => {
    const div = document.createElement("div");
    div.style.border = "1px solid #ccc";
    div.style.padding = "10px";
    div.style.marginBottom = "15px";
    div.style.borderRadius = "8px";
    div.style.background = "#fafafa";

    // Cabeçalho (mesa + horário + prioridade)
    const header = document.createElement("h3");
    header.textContent = `Pedido #${index + 1} | 🪑 Mesa ${pedido.mesa} - ${pedido.horario}`;
    div.appendChild(header);

    // Lista de itens
    const lista = document.createElement("ul");
    pedido.itens.forEach(item => {
      const li = document.createElement("li");
      li.textContent = `${item.quantidade}x ${item.item}`;
      lista.appendChild(li);
    });
    div.appendChild(lista);

    // Observação do cliente
    if (pedido.observacao && pedido.observacao.trim() !== "") {
      const obs = document.createElement("p");
      obs.innerHTML = `<em>📝 Observação: ${pedido.observacao}</em>`;
      div.appendChild(obs);
    }

    // Botão "Feito"
    const botaoFeito = document.createElement("button");
    botaoFeito.textContent = "✅ Feito";
    botaoFeito.onclick = () => marcarFeito(index);
    div.appendChild(botaoFeito);

    container.appendChild(div);
  });
}

function marcarFeito(index) {
  let todosPedidos = JSON.parse(localStorage.getItem("todosPedidos")) || [];
  let pedidosCaixa = JSON.parse(localStorage.getItem("pedidosCaixa")) || [];

  const pedidoConcluido = todosPedidos.splice(index, 1)[0];
  pedidosCaixa.push(pedidoConcluido);

  localStorage.setItem("todosPedidos", JSON.stringify(todosPedidos));
  localStorage.setItem("pedidosCaixa", JSON.stringify(pedidosCaixa));

  carregarPedidos();
}

setInterval(carregarPedidos, 2000);
carregarPedidos();