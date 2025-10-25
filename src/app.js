let cart = JSON.parse(localStorage.getItem('cart') || '[]');

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}
function addToCart(id) {
  let item = cart.find(p => p.id === id);
  if (item) {
    item.qty += 1;
  } else {
    item = { id, qty: 1 };
    cart.push(item);
  }
  saveCart();
  alert('Added to cart!');
}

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
        <button onclick="addToCart(${product.id})"
          style="margin-top:10px;padding:8px 21px;border:none;border-radius:20px;background:#d2691e;color:#fff;cursor:pointer;">
          Add to Cart
        </button>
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
