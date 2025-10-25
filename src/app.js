// Fetch products and render them with filters and search
async function loadProducts() {
  const res = await fetch('../products.json');
  const products = await res.json();

  const grid = document.getElementById('productGrid');
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');

  function render(filtered) {
    grid.innerHTML = '';
    filtered.forEach(product => {
      grid.innerHTML += `
        <div class="card">
          <img src="${product.image}" alt="${product.name}">
          <h3>${product.name}</h3>
          <span class="price">₹${product.price}</span>
          <span style="color:#6c2c07;font-size:.92em;">${product.category}</span>
        </div>`;
    });
  }

  // Filter and search
  function filterProducts() {
    let term = searchInput.value.toLowerCase();
    let cat = categoryFilter.value;
    let filtered = products.filter(prod =>
      (cat === '' || prod.category === cat) &&
      (prod.name.toLowerCase().includes(term) || prod.category.toLowerCase().includes(term))
    );
    render(filtered);
  }

  searchInput.addEventListener('input', filterProducts);
  categoryFilter.addEventListener('change', filterProducts);

  render(products);
}

document.addEventListener('DOMContentLoaded', loadProducts);
