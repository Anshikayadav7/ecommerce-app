const API_BASE = "https://dummyjson.com";

async function fetchProducts(category = "all") {
  const url =
    category === "all"
      ? `${API_BASE}/products?limit=194` 
      : `${API_BASE}/products/category/${encodeURIComponent(category)}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch products");
  const data = await res.json();
  return data.products.map(normalizeProduct);
}

async function fetchProductById(id) {
  const res = await fetch(`${API_BASE}/products/${id}`);
  if (!res.ok) throw new Error("Failed to fetch product details");
  const data = await res.json();
  return normalizeProduct(data);
}

async function fetchCategories() {
  const res = await fetch(`${API_BASE}/products/categories`);
  if (!res.ok) throw new Error("Failed to fetch categories");
  const data = await res.json();
  return data.map((cat) => cat.slug);
}

function normalizeProduct(product) {
  return {
    ...product,
    image: product.thumbnail || (product.images && product.images[0]) || "",
  };
}
