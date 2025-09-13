let pedidoAtual = [];
let total = 0;

function adicionarPedido(item, preco) {
  const existente = pedidoAtual.find(p => p.item === item);
  if (existente) {
    existente.quantidade += 1;
  } else {
    pedidoAtual.push({ item, preco, quantidade: 1 });
  }
  atualizarCarrinho();
}

function removerItem(item) {
  const index = pedidoAtual.findIndex(p => p.item === item);
  if (index !== -1) {
    pedidoAtual[index].quantidade -= 1;
    if (pedidoAtual[index].quantidade <= 0) {
      pedidoAtual.splice(index, 1);
    }
  }
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const lista = document.getElementById("pedido-lista");
  lista.innerHTML = "";
  total = 0;

  pedidoAtual.forEach(p => {
    const li = document.createElement("li");
    li.textContent = `${p.item}${p.quantidade > 1 ? " x" + p.quantidade : ""} - R$ ${p.preco * p.quantidade}`;

    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "❌";
    botaoRemover.onclick = () => removerItem(p.item);

    li.appendChild(botaoRemover);
    lista.appendChild(li);

    total += p.preco * p.quantidade;
  });

  document.getElementById("total").textContent = total;
}

function finalizarPedido() {
  const mesa = document.getElementById("mesa").value;
  const observacao = document.getElementById("observacao").value;

  if (!mesa) {
    alert("Digite o número da mesa.");
    return;
  }

  if (pedidoAtual.length === 0) {
    alert("Adicione pelo menos 1 item.");
    return;
  }

  const pedido = {
    mesa,
    itens: pedidoAtual.map(p => ({ item: p.item, preco: p.preco, quantidade: p.quantidade })),
    total,
    observacao,
    horario: new Date().toLocaleTimeString()
  };

  let todosPedidos = JSON.parse(localStorage.getItem("todosPedidos")) || [];
  todosPedidos.push(pedido);
  localStorage.setItem("todosPedidos", JSON.stringify(todosPedidos));

  alert("✅ Pedido enviado com sucesso!");

  pedidoAtual = [];
  total = 0;
  atualizarCarrinho();
  document.getElementById("observacao").value = "";
}
