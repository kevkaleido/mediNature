(function () {
  var box = document.getElementById('order');
  if (!box) return;
  var price = Number(box.dataset.price), name = box.dataset.name;
  var qty = document.getElementById('qty'), total = document.getElementById('total'), wa = document.getElementById('wa');
  var naira = function (n) { return '\u20A6' + n.toLocaleString('en-US'); };
  function getQty() { var v = parseInt(qty.value, 10); return isNaN(v) || v < 1 ? 1 : Math.min(v, 99); }
  function update() {
    var q = getQty(), t = price * q;
    total.textContent = naira(t);
    var msg = 'Hello MediNature! I would like to place an order from your website:\n- Product: ' + name +
      '\n- Quantity: ' + q + '\n- Total Price: ' + naira(t) +
      '\n\nPlease let me know how to proceed with delivery.';
    wa.href = 'https://wa.me/2348031702091?text=' + encodeURIComponent(msg);
  }
  box.querySelectorAll('[data-step]').forEach(function (b) {
    b.addEventListener('click', function () {
      qty.value = Math.max(1, Math.min(99, getQty() + Number(b.dataset.step)));
      update();
    });
  });
  qty.addEventListener('input', update);
  qty.addEventListener('blur', function () { qty.value = getQty(); update(); });
  update();
})();
