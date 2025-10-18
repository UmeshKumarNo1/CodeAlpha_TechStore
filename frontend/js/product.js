const API_URL = 'http://localhost:3000/api';

// Get product ID from URL
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

// Load product details
async function loadProduct() {
  if (!productId) {
    window.location.href = 'index.html';
    return;
  }

  try {
    const res = await fetch(`${API_URL}/products/${productId}`);
    if (!res.ok) throw new Error('Product not found');

    const product = await res.json();
    displayProduct(product);
    loadReviews();
  } catch (error) {
    console.error('Error loading product:', error);
    showAlert('Error loading product', 'danger');
  }
}

// Display product details
function displayProduct(product) {
  const container = document.getElementById('productContainer');
  const rating = product.rating ? `<div class="mb-3"><i class="fas fa-star text-warning"></i> ${product.rating} / 5</div>` : '';

  container.innerHTML = `
    <div class="col-lg-6">
      <img src="${product.image}" class="img-fluid rounded" alt="${product.name}">
    </div>
    <div class="col-lg-6">
      <h1>${product.name}</h1>
      ${rating}
      <p class="text-muted">${product.category || 'Electronics'}</p>
      <h2 class="text-primary mb-3">₹${product.price.toLocaleString('en-IN')}</h2>
      <p class="lead">${product.description}</p>

      <div class="mb-4">
        <label class="form-label">Quantity:</label>
        <div class="input-group" style="max-width: 150px;">
          <button class="btn btn-outline-secondary" type="button" id="decreaseQty">-</button>
          <input type="number" class="form-control text-center" id="quantity" value="1" min="1" max="${product.stock || 100}">
          <button class="btn btn-outline-secondary" type="button" id="increaseQty">+</button>
        </div>
      </div>

      <div class="mb-4">
        <button class="btn btn-primary btn-lg me-2" id="addToCartBtn">
          <i class="fas fa-shopping-cart"></i> Add to Cart
        </button>
        <a href="index.html" class="btn btn-outline-secondary btn-lg">
          <i class="fas fa-arrow-left"></i> Back
        </a>
      </div>

      <div class="card">
        <div class="card-body">
          <h5 class="card-title">Product Details</h5>
          <ul class="list-unstyled">
            <li><strong>Stock:</strong> ${product.stock || 'In Stock'}</li>
            <li><strong>Category:</strong> ${product.category || 'Electronics'}</li>
            <li><strong>Shipping:</strong> Free shipping on orders over ₹2500</li>
            <li><strong>Returns:</strong> 30-day return policy</li>
          </ul>
        </div>
      </div>
    </div>
  `;

  // Update breadcrumb
  document.getElementById('breadcrumbProduct').textContent = product.name;

  // Add event listeners
  document.getElementById('decreaseQty').addEventListener('click', () => {
    const qty = parseInt(document.getElementById('quantity').value);
    if (qty > 1) document.getElementById('quantity').value = qty - 1;
  });

  document.getElementById('increaseQty').addEventListener('click', () => {
    const qty = parseInt(document.getElementById('quantity').value);
    document.getElementById('quantity').value = qty + 1;
  });

  document.getElementById('addToCartBtn').addEventListener('click', () => {
    addToCart(product);
  });
}

// Add to cart
function addToCart(product) {
  const quantity = parseInt(document.getElementById('quantity').value);
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const existing = cart.find(item => item.productId == product.id);

  if (existing) {
    existing.qty += quantity;
  } else {
    cart.push({ productId: product.id, qty: quantity });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  showAlert(`${quantity} item(s) added to cart!`, 'success');
}

// Load reviews
async function loadReviews() {
  try {
    const res = await fetch(`${API_URL}/reviews/product/${productId}`);
    const reviews = await res.json();
    displayReviews(reviews);
  } catch (error) {
    console.error('Error loading reviews:', error);
  }
}

// Display reviews
function displayReviews(reviews) {
  const container = document.getElementById('productContainer');

  let reviewsHTML = `
    <div class="col-12 mt-5">
      <h3>Customer Reviews</h3>
      <div class="mb-4">
        <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#reviewModal">
          <i class="fas fa-comment"></i> Write a Review
        </button>
      </div>
  `;

  if (reviews.length === 0) {
    reviewsHTML += '<p class="text-muted">No reviews yet. Be the first to review!</p>';
  } else {
    reviews.forEach(review => {
      const stars = '<i class="fas fa-star text-warning"></i>'.repeat(review.rating);
      reviewsHTML += `
        <div class="card mb-3">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <h6 class="card-title">${review.username}</h6>
                <div class="mb-2">${stars}</div>
              </div>
              <small class="text-muted">${new Date(review.created_at).toLocaleDateString()}</small>
            </div>
            <p class="card-text">${review.comment}</p>
          </div>
        </div>
      `;
    });
  }

  reviewsHTML += `</div>`;
  container.innerHTML += reviewsHTML;
}

// Show alert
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
document.addEventListener('DOMContentLoaded', loadProduct);
