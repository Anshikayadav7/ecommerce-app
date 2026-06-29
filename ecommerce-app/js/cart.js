const CART_KEY = "shopeasy_cart";

function getCart() {
  const data = localStorage.getItem(CART_KEY);
  return data ? JSON.parse(data) : [];
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCountBadge();
}

function addToCart(product, qty = 1) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      category: product.category,
      qty: qty,
    });
  }

  saveCart(cart);
}


function updateQty(productId, newQty) {
  let cart = getCart();
  if (newQty <= 0) {
    cart = cart.filter((item) => item.id !== productId);
  } else {
    const item = cart.find((item) => item.id === productId);
    if (item) item.qty = newQty;
  }
  saveCart(cart);
}


function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.id !== productId);
  saveCart(cart);
}

function getCartItemCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}


function updateCartCountBadge() {
  const badge = document.getElementById("cartCount");
  if (badge) badge.textContent = getCartItemCount();
}


document.addEventListener("DOMContentLoaded", updateCartCountBadge);
