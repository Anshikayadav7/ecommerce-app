const cartItemsEl = document.getElementById("cartItems");
const emptyCartMsg = document.getElementById("emptyCartMsg");
const billSummary = document.getElementById("billSummary");

const TAX_RATE = 0.08; 
const FLAT_SHIPPING = 5.0; 
function renderCartItem(item) {
  const div = document.createElement("div");
  div.className = "cart-item";

  div.innerHTML = `
    <img src="${item.image}" alt="${item.title}" />
    <div class="cart-item-info">
      <h4>${item.title}</h4>
      <div class="unit-price">$${item.price.toFixed(2)} each</div>
    </div>
    <div class="cart-item-qty">
      <button class="decrease-btn" data-id="${item.id}">-</button>
      <span>${item.qty}</span>
      <button class="increase-btn" data-id="${item.id}">+</button>
    </div>
    <div class="cart-item-line-total">$${(item.price * item.qty).toFixed(2)}</div>
    <button class="remove-btn" data-id="${item.id}">Remove</button>
  `;

  return div;
}

function renderCart() {
  const cart = getCart();
  cartItemsEl.innerHTML = "";

  if (cart.length === 0) {
    emptyCartMsg.style.display = "block";
    billSummary.style.display = "none";
    cartItemsEl.style.display = "none";
    updateBillSummary([]);
    return;
  }

  emptyCartMsg.style.display = "none";
  billSummary.style.display = "block";
  cartItemsEl.style.display = "flex";

  cart.forEach((item) => {
    cartItemsEl.appendChild(renderCartItem(item));
  });

  attachCartItemEvents();
  updateBillSummary(cart);
}

function attachCartItemEvents() {
  document.querySelectorAll(".increase-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cart = getCart();
      const item = cart.find((i) => i.id === Number(btn.dataset.id));
      updateQty(item.id, item.qty + 1);
      renderCart();
    });
  });

  document.querySelectorAll(".decrease-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cart = getCart();
      const item = cart.find((i) => i.id === Number(btn.dataset.id));
      updateQty(item.id, item.qty - 1);
      renderCart();
    });
  });

  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      removeFromCart(Number(btn.dataset.id));
      renderCart();
    });
  });
}


function updateBillSummary(cart) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = subtotal * TAX_RATE;
  const shipping = subtotal > 0 ? FLAT_SHIPPING : 0;
  const total = subtotal + tax + shipping;

  document.getElementById("subtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("tax").textContent = `$${tax.toFixed(2)}`;
  document.getElementById("shipping").textContent = `$${shipping.toFixed(2)}`;
  document.getElementById("total").textContent = `$${total.toFixed(2)}`;
}

document.getElementById("checkoutBtn").addEventListener("click", () => {
  alert("Checkout successful! (This is a demo - no real payment was processed.)");
  localStorage.removeItem(CART_KEY);
  renderCart();
  updateCartCountBadge();
});

renderCart();
