document.addEventListener('DOMContentLoaded', () => {

  const cartItems = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');
  let cart = [];

  // إضافة المنتج للسلة
  document.querySelectorAll('.btn-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const productCard = btn.closest('.product-item');
      const name = productCard.querySelector('h3').textContent.trim();
      const priceText = productCard.querySelector('.text-dark.fw-semibold').textContent.trim(); 
      const price = parseFloat(priceText.replace('ج.م','').trim());
      const quantity = parseInt(productCard.querySelector('.quantity').value);

      let item = cart.find(i => i.name === name);
      if(item){
        item.quantity += quantity;
      } else {
        cart.push({name, price, quantity});
      }

      renderCart();

      let cartCanvas = new bootstrap.Offcanvas(document.getElementById('offcanvasCart'));
      cartCanvas.show();
    });
  });

  function renderCart(){
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
      total += item.price * item.quantity;
      cartItems.innerHTML += `
        <li class="list-group-item d-flex justify-content-between align-items-center lh-sm">
          <div>
            <h6 class="my-0">${item.name}</h6>
            <div class="d-flex align-items-center gap-2 mt-1">
              <label>الكمية: </label>
              <input type="number" class="form-control form-control-sm cart-qty" data-index="${index}" value="${item.quantity}" min="1" style="width:60px">
              <button class="btn btn-sm btn-outline-danger remove-item" data-index="${index}">&times;</button>
            </div>
          </div>
          <span class="text-body-secondary">EGP ${item.price * item.quantity}</span>
        </li>`;
    });

    cartTotal.textContent = `EGP ${total}`;

    // تعديل الكمية
    document.querySelectorAll('.cart-qty').forEach(input => {
      input.addEventListener('change', (e) => {
        const idx = e.target.dataset.index;
        let val = parseInt(e.target.value);
        if(val < 1) val = 1;
        cart[idx].quantity = val;
        renderCart();
      });
    });

    // إزالة المنتج
    document.querySelectorAll('.remove-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = e.target.dataset.index;
        cart.splice(idx, 1);
        renderCart();
      });
    });
  }

  // زر استكمال الدفع
  const checkoutBtn = document.querySelector('#offcanvasCart .btn-lg');
  checkoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if(cart.length === 0){
      alert('السلة فارغة!');
      return;
    }

    cart = [];
    renderCart();
    alert('تم الدفع بنجاح!');
    let cartCanvas = bootstrap.Offcanvas.getInstance(document.getElementById('offcanvasCart'));
    cartCanvas.hide();
  });

});
