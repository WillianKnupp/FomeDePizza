'use strict';

// Coloque o WhatsApp real da pizzaria: código do país + DDD + número, só dígitos.
// Deixe vazio enquanto estiver apenas testando o projeto.
const WHATSAPP_PIZZARIA = '';
const pizzas = [
  { nome: 'Margherita Especial', preco: 5290 },
  { nome: 'Calabresa Premium', preco: 4990 },
  { nome: 'Frango com Catupiry', preco: 5490 }
];
// Os preços ficam em centavos para evitar erros de arredondamento.
const chaveCarrinho = 'bella-napoli-carrinho-v1';
const moeda = valor => (valor / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const selecionar = seletor => document.querySelector(seletor);
let quantidades = [0, 0, 0];
let avisoTimer;

try {
  const salvos = JSON.parse(localStorage.getItem(chaveCarrinho));
  if (Array.isArray(salvos) && salvos.length === pizzas.length) {
    quantidades = salvos.map(q => Number.isInteger(q) && q >= 0 && q <= 99 ? q : 0);
  }
} catch { /* O carrinho continua funcionando quando o armazenamento está bloqueado. */ }

function avisar(texto) {
  selecionar('#toast').textContent = texto;
  clearTimeout(avisoTimer);
  avisoTimer = setTimeout(() => { selecionar('#toast').textContent = ''; }, 3000);
}

function subtotal() {
  return pizzas.reduce((total, pizza, id) => total + pizza.preco * quantidades[id], 0);
}

function invalidarResumo() {
  selecionar('#order-review').hidden = true;
  selecionar('#whatsapp-link').removeAttribute('href');
}

function atualizarCarrinho() {
  const lista = selecionar('#cart-items');
  lista.replaceChildren();
  pizzas.forEach((pizza, id) => {
    if (!quantidades[id]) return;
    const item = document.createElement('div');
    item.className = 'cart-item';
    // Apenas dados fixos do catálogo entram neste HTML; dados do cliente usam textContent.
    item.innerHTML = `<div><strong>${pizza.nome}</strong><p>${moeda(pizza.preco * quantidades[id])}</p><button type="button" class="remove-item" data-id="${id}" data-action="remove" aria-label="Remover ${pizza.nome}">Remover</button></div><div class="quantity"><button type="button" data-id="${id}" data-action="minus" aria-label="Diminuir ${pizza.nome}">−</button><span>${quantidades[id]}</span><button type="button" data-id="${id}" data-action="plus" aria-label="Aumentar ${pizza.nome}" ${quantidades[id] >= 99 ? 'disabled' : ''}>+</button></div>`;
    lista.append(item);
  });
  const quantidade = quantidades.reduce((total, q) => total + q, 0);
  if (!quantidade) lista.textContent = 'Seu pedido está vazio. Adicione uma pizza pelo cardápio.';
  selecionar('#cart-count').textContent = quantidade;
  selecionar('#cart-total').textContent = moeda(subtotal());
  selecionar('#subtotal').textContent = moeda(subtotal());
  selecionar('#prepare-order').disabled = !quantidade;
  invalidarResumo();
  try { localStorage.setItem(chaveCarrinho, JSON.stringify(quantidades)); } catch { /* Sem persistência neste navegador. */ }
}

document.querySelectorAll('.add-pizza').forEach(botao => {
  botao.addEventListener('click', () => {
    const id = Number(botao.dataset.id);
    if (quantidades[id] >= 99) { avisar('Limite de 99 unidades por sabor.'); return; }
    quantidades[id]++;
    atualizarCarrinho();
    avisar(`${pizzas[id].nome} adicionada ao pedido.`);
  });
});

selecionar('#cart-items').addEventListener('click', evento => {
  const botao = evento.target.closest('button');
  if (!botao) return;
  const id = Number(botao.dataset.id);
  const acao = botao.dataset.action;
  if (acao === 'remove') quantidades[id] = 0;
  if (acao === 'minus') quantidades[id] = Math.max(0, quantidades[id] - 1);
  if (acao === 'plus') quantidades[id] = Math.min(99, quantidades[id] + 1);
  atualizarCarrinho();
  const proximo = selecionar(`#cart-items button[data-id="${id}"][data-action="${acao}"]`);
  (proximo || selecionar('#close-cart')).focus();
});

const dialogo = selecionar('#cart');
document.querySelectorAll('.open-cart').forEach(botao => botao.addEventListener('click', () => dialogo.showModal()));
selecionar('#close-cart').addEventListener('click', () => dialogo.close());
dialogo.addEventListener('click', evento => {
  const limites = dialogo.getBoundingClientRect();
  if (evento.target === dialogo && (evento.clientX < limites.left || evento.clientX > limites.right || evento.clientY < limites.top || evento.clientY > limites.bottom)) dialogo.close();
});

const menu = selecionar('.menu-toggle');
menu.addEventListener('click', () => {
  const aberto = selecionar('.nav-links').classList.toggle('is-open');
  menu.setAttribute('aria-expanded', aberto);
});
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => {
  selecionar('.nav-links').classList.remove('is-open');
  menu.setAttribute('aria-expanded', 'false');
}));

function normalizar(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}
selecionar('#search').addEventListener('input', evento => {
  let encontrados = 0;
  document.querySelectorAll('#menu .card').forEach(card => {
    card.hidden = !normalizar(card.querySelector('h4').textContent + ' ' + card.querySelector('p').textContent).includes(normalizar(evento.target.value.trim()));
    if (!card.hidden) encontrados++;
  });
  selecionar('#no-results').hidden = encontrados > 0;
});

selecionar('#delivery').addEventListener('change', () => {
  const entrega = selecionar('#delivery').value === 'entrega';
  selecionar('#address-field').hidden = !entrega;
  selecionar('#address').required = entrega;
  selecionar('#address').disabled = !entrega;
});
selecionar('#address').disabled = true;
selecionar('#order-form').addEventListener('input', invalidarResumo);
selecionar('#order-form').addEventListener('change', invalidarResumo);
selecionar('#order-form').addEventListener('submit', evento => {
  evento.preventDefault();
  if (!subtotal()) return;
  for (const campo of [selecionar('#customer'), selecionar('#address')]) {
    campo.setCustomValidity(campo.required && !campo.value.trim() ? 'Preencha este campo.' : '');
    if (!campo.reportValidity()) return;
  }
  const entrega = selecionar('#delivery').value === 'entrega';
  const linhas = ['Olá! Gostaria de solicitar este pedido:', '', ...pizzas.flatMap((pizza, id) => quantidades[id] ? [`${quantidades[id]} × ${pizza.nome} — ${moeda(pizza.preco * quantidades[id])}`] : []), '', `Subtotal: ${moeda(subtotal())}`, 'Frete e disponibilidade: a confirmar com a pizzaria.', '', `Nome: ${selecionar('#customer').value.trim()}`, entrega ? `Entrega: ${selecionar('#address').value.trim()}` : 'Retirada na pizzaria', `Pagamento desejado: ${selecionar('#payment').value}`];
  if (selecionar('#notes').value.trim()) linhas.push(`Observações: ${selecionar('#notes').value.trim()}`);
  linhas.push('', 'Aguardo a confirmação do valor final e do prazo.');
  selecionar('#order-summary').textContent = linhas.join('\n');
  const configurado = /^55\d{10,11}$/.test(WHATSAPP_PIZZARIA);
  const link = selecionar('#whatsapp-link');
  link.hidden = !configurado;
  if (configurado) link.href = `https://wa.me/${WHATSAPP_PIZZARIA}?text=${encodeURIComponent(linhas.join('\n'))}`;
  selecionar('#send-status').textContent = configurado ? 'O WhatsApp abrirá com o texto pronto. Você ainda precisa enviar a mensagem e aguardar a confirmação da pizzaria.' : 'Modo demonstração: configure WHATSAPP_PIZZARIA no script.js para habilitar o envio. Você pode copiar o resumo para testar.';
  selecionar('#order-review').hidden = false;
  selecionar('#order-review').scrollIntoView({ block: 'nearest' });
});
for (const campo of [selecionar('#customer'), selecionar('#address')]) {
  campo.addEventListener('input', () => campo.setCustomValidity(''));
}
selecionar('#copy-order').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(selecionar('#order-summary').textContent);
    selecionar('#send-status').textContent = 'Resumo copiado! O pedido ainda não foi enviado.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(selecionar('#order-summary'));
    const selecao = window.getSelection();
    selecao.removeAllRanges();
    selecao.addRange(range);
    selecionar('#send-status').textContent = 'Selecionei o resumo. Use Ctrl+C ou a opção Copiar do seu dispositivo.';
  }
});
atualizarCarrinho();
