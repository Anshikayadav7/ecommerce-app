const productDetail = document.getElementById("productDetail");
const loadingMsg = document.getElementById("loadingMsg");
const errorMsg = document.getElementById("errorMsg");

let currentProduct = null;
let currentQty = 1;

function getProductIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

function renderProduct(product) {
  productDetail.innerHTML = `
    <img src="${product.image}" alt="${product.title}" />
    <div class="product-detail-info">
      <h1>${product.title}</h1>
      <span class="category-tag">${product.category}</span>
      <div class="price">$${product.price.toFixed(2)}</div>
      <p class="description">${product.description}</p>

      <div class="qty-row">
        <button id="decreaseQty">-</button>
        <span id="qtyValue">1</span>
        <button id="increaseQty">+</button>
      </div>

      <button id="addToCartBtn" class="add-to-cart-btn-large">Add to Cart</button>
      <p id="addedMsg" class="added-msg">Added to cart!</p>
    </div>
  `;

  const qtyValueEl = document.getElementById("qtyValue");

  document.getElementById("decreaseQty").addEventListener("click", () => {
    if (currentQty > 1) {
      currentQty--;
      qtyValueEl.textContent = currentQty;
    }
  });

  document.getElementById("increaseQty").addEventListener("click", () => {
    currentQty++;
    qtyValueEl.textContent = currentQty;
  });

  document.getElementById("addToCartBtn").addEventListener("click", () => {
    addToCart(product, currentQty);
    const msg = document.getElementById("addedMsg");
    msg.style.display = "block";
    setTimeout(() => (msg.style.display = "none"), 1500);
  });
}

async function loadProductDetail() {
  const id = getProductIdFromURL();

  if (!id) {
    errorMsg.textContent = "No product selected.";
    errorMsg.style.display = "block";
    loadingMsg.style.display = "none";
    return;
  }

  try {
    const product = await fetchProductById(id);
    currentProduct = product;
    renderProduct(product);
  } catch (err) {
    errorMsg.textContent = "Could not load this product. Please go back and try again.";
    errorMsg.style.display = "block";
    console.error(err);
  } finally {
    loadingMsg.style.display = "none";
  }
}

loadProductDetail();
