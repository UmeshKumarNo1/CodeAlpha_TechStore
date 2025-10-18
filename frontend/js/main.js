const API_URL = 'http://localhost:3000/api';
const container = document.getElementById('products');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const priceFilter = document.getElementById('priceFilter');
const priceValue = document.getElementById('priceValue');
const sortBy = document.getElementById('sortBy');
const resetFilters = document.getElementById('resetFilters');
const noProducts = document.getElementById('noProducts');
const cartBadge = document.getElementById('cartBadge');

let allProducts = [];
let filteredProducts = [];

// Load products from API
async function loadProducts() {
  try {
    const res = await fetch(`${API_URL}/products`);
    allProducts = await res.json();
    filteredProducts = [...allProducts];
    displayProducts();
    updateCartBadge();
  } catch (error) {
    console.error('Error loading products:', error);
    showAlert('Error loading products', 'danger');
  }
}

// Display products
function displayProducts() {
  container.innerHTML = '';

  if (filteredProducts.length === 0) {
    noProducts.style.display = 'block';
    return;
  }

  noProducts.style.display = 'none';

  filteredProducts.forEach(p => {
    const col = document.createElement('div');
    col.className = 'col-lg-4 col-md-6 col-sm-12';
    const rating = p.rating ? `<div class="product-rating"><i class="fas fa-star"></i> ${p.rating}</div>` : '';
    col.innerHTML = `
      <div class="product-card">
        <img src="${p.image}" class="product-image" alt="${p.name}">
        <div class="product-info">
          <h5 class="product-name">${p.name}</h5>
          <p class="product-description">${p.description}</p>
          ${rating}
          <p class="product-price">₹${p.price.toLocaleString('en-IN')}</p>
          <div class="product-actions">
            <a href="product.html?id=${p.id}" class="btn btn-outline-primary btn-sm">
              <i class="fas fa-eye"></i> View
            </a>
            <button class="btn btn-primary btn-sm add-to-cart" data-id="${p.id}">
              <i class="fas fa-shopping-cart"></i> Add
            </button>
          </div>
        </div>
      </div>`;
    container.appendChild(col);
  });

  // Add event listeners to add to cart buttons
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', addToCart);
  });
}

// Add to cart
async function addToCart(e) {
  const productId = e.target.closest('button').getAttribute('data-id');
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const existing = cart.find(item => item.productId == productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ productId: parseInt(productId), qty: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
  showAlert('Product added to cart!', 'success');
}

// Update cart badge
function updateCartBadge() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  if (totalItems > 0) {
    cartBadge.textContent = totalItems;
    cartBadge.style.display = 'block';
  } else {
    cartBadge.style.display = 'none';
  }
}

// Filter products
function filterProducts() {
  filteredProducts = allProducts.filter(p => {
    const categoryMatch = !categoryFilter.value || p.category === categoryFilter.value;
    const priceMatch = p.price <= parseFloat(priceFilter.value);
    return categoryMatch && priceMatch;
  });

  sortProducts();
  displayProducts();
}

// Sort products
function sortProducts() {
  const sortValue = sortBy.value;

  switch(sortValue) {
    case 'price-low':
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filteredProducts.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      break;
    case 'newest':
    default:
      filteredProducts.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  }
}

// Search products
async function searchProducts(query) {
  if (!query) {
    filteredProducts = [...allProducts];
  } else {
    try {
      const res = await fetch(`${API_URL}/products/search?q=${encodeURIComponent(query)}`);
      filteredProducts = await res.json();
    } catch (error) {
      console.error('Search error:', error);
    }
  }

  sortProducts();
  displayProducts();
}

// Event listeners
if (searchInput) {
  searchInput.addEventListener('input', (e) => searchProducts(e.target.value));
}

if (document.getElementById('heroSearchInput')) {
  document.getElementById('heroSearchBtn').addEventListener('click', () => {
    const query = document.getElementById('heroSearchInput').value;
    searchProducts(query);
  });
}

if (categoryFilter) {
  categoryFilter.addEventListener('change', filterProducts);
}

if (priceFilter) {
  priceFilter.addEventListener('input', (e) => {
    priceValue.textContent = e.target.value;
    filterProducts();
  });
}

if (sortBy) {
  sortBy.addEventListener('change', () => {
    sortProducts();
    displayProducts();
  });
}

if (resetFilters) {
  resetFilters.addEventListener('click', () => {
    categoryFilter.value = '';
    priceFilter.value = '500';
    priceValue.textContent = '500';
    searchInput.value = '';
    filteredProducts = [...allProducts];
    displayProducts();
  });
}

// Utility function
function showAlert(message, type = 'info') {
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
  alertDiv.innerHTML = `
    ${message}
    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
  `;

  const container = document.querySelector('main');
  container.insertBefore(alertDiv, container.firstChild);

  setTimeout(() => alertDiv.remove(), 3000);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
});
