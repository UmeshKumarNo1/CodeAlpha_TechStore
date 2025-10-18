const API_URL = 'http://localhost:3000/api';
const TAX_RATE = 0.18; // 18% GST for India
const SHIPPING_COST = 99; // ₹99 shipping

let cart = [];
let products = {};

// Load cart
async function loadCart() {
  cart = JSON.parse(localStorage.getItem('cart') || '[]');
  
  if (cart.length === 0) {
    document.getElementById('emptyCart').style.display = 'block';
    document.getElementById('cartTable').style.display = 'none';
    return;
  }

  document.getElementById('emptyCart').style.display = 'none';
  document.getElementById('cartTable').style.display = 'block';

  // Load product details
  for (const item of cart) {
    if (!products[item.productId]) {
      try {
        const res = await fetch(`${API_URL}/products/${item.productId}`);
        products[item.productId] = await res.json();
      } catch (error) {
        console.error('Error loading product:', error);
      }
    }
  }

  displayCart();
  calculateTotals();
}

// Display cart items
function displayCart() {
  const tbody = document.getElementById('cartBody');
  tbody.innerHTML = '';

  cart.forEach((item, index) => {
    const product = products[item.productId];
    if (!product) return;

    const lineTotal = product.price * item.qty;
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>
        <div class="d-flex align-items-center">
          <img src="${product.image}" alt="${product.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px; margin-right: 10px;">
          <div>
            <strong>${product.name}</strong>
            <br>
            <small class="text-muted">₹${product.price.toLocaleString('en-IN')} each</small>
          </div>
        </div>
      </td>
      <td>₹${product.price.toLocaleString('en-IN')}</td>
      <td>
        <div class="input-group" style="max-width: 100px;">
          <button class="btn btn-sm btn-outline-secondary" onclick="updateQuantity(${index}, -1)">-</button>
          <input type="number" class="form-control form-control-sm text-center" value="${item.qty}" readonly>
          <button class="btn btn-sm btn-outline-secondary" onclick="updateQuantity(${index}, 1)">+</button>
        </div>
      </td>
      <td>₹${lineTotal.toLocaleString('en-IN')}</td>
      <td>
        <button class="btn btn-sm btn-danger" onclick="removeFromCart(${index})">
          <i class="fas fa-trash"></i>
        </button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

// Update quantity
function updateQuantity(index, change) {
  cart[index].qty += change;
  if (cart[index].qty <= 0) {
    removeFromCart(index);
  } else {
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
    calculateTotals();
  }
}

// Remove from cart
function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  
  if (cart.length === 0) {
    document.getElementById('emptyCart').style.display = 'block';
    document.getElementById('cartTable').style.display = 'none';
  } else {
    displayCart();
    calculateTotals();
  }
}

// Calculate totals
function calculateTotals() {
  let subtotal = 0;

  cart.forEach(item => {
    const product = products[item.productId];
    if (product) {
      subtotal += product.price * item.qty;
    }
  });

  const shipping = subtotal > 2500 ? 0 : SHIPPING_COST; // Free shipping over ₹2500
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;

  document.getElementById('subtotal').textContent = '₹' + subtotal.toLocaleString('en-IN');
  document.getElementById('shipping').textContent = '₹' + shipping.toLocaleString('en-IN');
  document.getElementById('tax').textContent = '₹' + tax.toLocaleString('en-IN');
  document.getElementById('total').textContent = '₹' + total.toLocaleString('en-IN');
}

// Checkout
document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) {
    showAlert('Your cart is empty', 'warning');
    return;
  }
  window.location.href = 'checkout.html';
});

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
document.addEventListener('DOMContentLoaded', loadCart);

