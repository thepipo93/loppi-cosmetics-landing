(function () {
  'use strict';

  var products = [
    { name: 'Sérum facial hidratante 2 en 1', price: 125000 },
    { name: 'Espuma limpiadora micelar facial', price: 50000 },
    { name: 'Crema corporal hidratante', price: 50000 },
    { name: 'Crema corporal hidratante viajera', price: 25000 },
    { name: 'Crema óleo baby', price: 50000 },
    { name: 'Crema exfoliante corporal', price: 30000 }
  ];

  var BOLD_URL = 'https://checkout.bold.co/payment/LNK_MGXVULTXXC';
  var WHATSAPP_NUMBER = '573204016290';
  var FREE_SHIPPING_FROM = 180000;
  var SHIPPING = { cali: 12000, resto: 18000 };
  var MAX_UNITS_PER_PRODUCT = 99;

  var money = function (value) {
    return '$' + Math.round(value).toLocaleString('es-CO');
  };

  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-product]'));
  var qty = cards.map(function () { return 0; });

  var orderBar = document.getElementById('order-bar');
  var toggleOrder = document.getElementById('toggle-order');
  var orderDetails = document.getElementById('order-details');
  var zone = document.getElementById('shipping-zone');
  var itemCount = document.getElementById('item-count');
  var grandTotal = document.getElementById('grand-total');
  var shippingCost = document.getElementById('shipping-cost');
  var payButton = document.getElementById('pay-button');
  var whatsappButton = document.getElementById('whatsapp-order');
  var status = document.getElementById('order-status');

  if (!orderBar || !toggleOrder || !orderDetails || !zone || !itemCount || !grandTotal || !shippingCost || !payButton || !whatsappButton || !status || cards.length !== products.length) {
    return;
  }

  function shippingFor(subtotal, zoneValue) {
    if (!zoneValue || subtotal <= 0) return 0;
    if (subtotal >= FREE_SHIPPING_FROM) return 0;
    return SHIPPING[zoneValue] || 0;
  }

  function update() {
    var count = qty.reduce(function (sum, units) { return sum + units; }, 0);
    var subtotal = qty.reduce(function (sum, units, index) {
      return sum + units * products[index].price;
    }, 0);
    var zoneValue = zone.value;
    var ship = shippingFor(subtotal, zoneValue);
    var total = subtotal + ship;

    cards.forEach(function (card, index) {
      card.querySelector('.qty-count').textContent = String(qty[index]);
      card.querySelector('[data-delta="-1"]').disabled = qty[index] === 0;
      card.querySelector('[data-delta="1"]').disabled = qty[index] >= MAX_UNITS_PER_PRODUCT;
    });

    itemCount.textContent = count + ' ' + (count === 1 ? 'producto' : 'productos');
    grandTotal.textContent = money(total);
    shippingCost.textContent = (zoneValue && subtotal > 0)
      ? (ship === 0 ? 'Gratis' : money(ship))
      : 'Por calcular';
    payButton.textContent = zoneValue ? 'Pagar ' + money(total) : 'Pagar';
    payButton.disabled = count === 0 || !zoneValue;
    whatsappButton.disabled = count === 0 || !zoneValue;

    if (count === 0) {
      status.textContent = 'Agrega productos y elige tu destino.';
    } else if (!zoneValue) {
      status.textContent = 'Elige Cali o resto del país para calcular el envío.';
    } else {
      status.textContent = 'Productos: ' + money(subtotal) + '. Envío: ' + (ship === 0 ? 'Gratis' : money(ship)) + '.';
    }

    return { count: count, subtotal: subtotal, ship: ship, total: total, zoneValue: zoneValue };
  }

  cards.forEach(function (card, index) {
    Array.prototype.slice.call(card.querySelectorAll('[data-delta]')).forEach(function (button) {
      button.addEventListener('click', function () {
        var next = qty[index] + Number(button.getAttribute('data-delta'));
        qty[index] = Math.max(0, Math.min(MAX_UNITS_PER_PRODUCT, next));
        update();
      });
    });
  });

  zone.addEventListener('change', update);

  function setOrderOpen(open) {
    toggleOrder.setAttribute('aria-expanded', String(open));
    toggleOrder.textContent = open ? 'Ocultar pedido' : 'Ver pedido';
    orderDetails.hidden = !open;
    orderBar.classList.toggle('order-bar--open', open);
    document.body.classList.toggle('order-is-open', open);
  }

  toggleOrder.addEventListener('click', function () {
    setOrderOpen(toggleOrder.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggleOrder.getAttribute('aria-expanded') === 'true') {
      setOrderOpen(false);
      toggleOrder.focus();
    }
  });

  payButton.addEventListener('click', function () {
    var summary = update();
    if (!summary.count || !summary.zoneValue) return;
    window.open(BOLD_URL, '_blank', 'noopener,noreferrer');
    status.textContent = 'Abrimos Bold en otra pestaña. Escribe allí el total de tu pedido.';
  });

  whatsappButton.addEventListener('click', function () {
    var summary = update();
    if (!summary.count || !summary.zoneValue) return;
    var zoneName = summary.zoneValue === 'cali' ? 'Cali' : 'Resto del país';
    var lines = products.map(function (product, index) {
      return qty[index] ? qty[index] + ' × ' + product.name + ': ' + money(qty[index] * product.price) : '';
    }).filter(Boolean);
    var message = 'Hola, quiero hacer este pedido de LOPPI Cosmetics:\n' + lines.join('\n') +
      '\n\nProductos: ' + money(summary.subtotal) +
      '\nEnvío (' + zoneName + '): ' + (summary.ship === 0 ? 'Gratis' : money(summary.ship)) +
      '\nTotal: ' + money(summary.total) +
      '\n\n¿Me ayudan a confirmar el envío?';
    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
  });

  update();
})();
