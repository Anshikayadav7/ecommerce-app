const productGrid = document.getElementById("productGrid");
const loadingMsg = document.getElementById("loadingMsg");
const errorMsg = document.getElementById("errorMsg");
const categoryFilter = document.getElementById("categoryFilter");

function renderProducts(products) {
  productGrid.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}" />
      <h3>${product.title}</h3>
      <div class="price">$${product.price.toFixed(2)}</div>
      <div class="category-tag">${product.category}</div>
      <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
    `;

    card.addEventListener("click", (e) => {
      if (e.target.classList.contains("add-to-cart-btn")) return;
      window.location.href = `product.html?id=${product.id}`;
    });

    const btn = card.querySelector(".add-to-cart-btn");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(product, 1);
      btn.textContent = "Added ✓";
      setTimeout(() => (btn.textContent = "Add to Cart"), 1000);
    });

    productGrid.appendChild(card);
  });
}

async function loadCategories() {
  try {
    const categories = await fetchCategories();
    categories.forEach((cat) => {
      const option = document.createElement("option");
      option.value = cat;
      option.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
      categoryFilter.appendChild(option);
    });
  } catch (err) {
    console.error("Could not load categories:", err);
  }
}

async function loadProducts(category = "all") {
  loadingMsg.style.display = "block";
  errorMsg.style.display = "none";
  productGrid.innerHTML = "";

  try {
    const products = await fetchProducts(category);
    renderProducts(products);
  } catch (err) {
    errorMsg.textContent = "Something went wrong while loading products. Please try again.";
    errorMsg.style.display = "block";
    console.error(err);
  } finally {
    loadingMsg.style.display = "none";
  }
}

categoryFilter.addEventListener("change", (e) => {
  loadProducts(e.target.value);
});

loadCategories();
loadProducts();
