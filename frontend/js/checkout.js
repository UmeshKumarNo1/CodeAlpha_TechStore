const API_URL = 'http://localhost:3000/api';
const TAX_RATE = 0.18; // 18% GST for India
const SHIPPING_COST = 99; // ₹99 shipping

let cart = [];
let products = {};

// Load checkout
async function loadCheckout() {
  cart = JSON.parse(localStorage.getItem('cart') || '[]');
  
  if (cart.length === 0) {
    window.location.href = 'cart.html';
    return;
  }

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

  displayOrderItems();
  calculateTotals();
  loadUserProfile();
}

// Display order items
function displayOrderItems() {
  const container = document.getElementById('orderItems');
  container.innerHTML = '';

  cart.forEach(item => {
    const product = products[item.productId];
    if (!product) return;

    const lineTotal = product.price * item.qty;
    const div = document.createElement('div');
    div.className = 'mb-3 pb-3 border-bottom';
    div.innerHTML = `
      <div class="d-flex justify-content-between">
        <div>
          <strong>${product.name}</strong>
          <br>
          <small class="text-muted">Qty: ${item.qty}</small>
        </div>
        <strong>₹${lineTotal.toLocaleString('en-IN')}</strong>
      </div>
    `;
    container.appendChild(div);
  });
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

// Load user profile
async function loadUserProfile() {
  try {
    const res = await fetch(`${API_URL}/users/profile`, {
      credentials: 'include'
    });
    
    if (res.ok) {
      const user = await res.json();
      document.getElementById('firstName').value = user.first_name || '';
      document.getElementById('lastName').value = user.last_name || '';
      document.getElementById('email').value = user.email || '';
      document.getElementById('phone').value = user.phone || '';
      document.getElementById('address').value = user.address || '';
      document.getElementById('city').value = user.city || '';
      document.getElementById('state').value = user.state || '';
      document.getElementById('zipCode').value = user.zip_code || '';
      document.getElementById('country').value = user.country || '';
    }
  } catch (error) {
    console.error('Error loading profile:', error);
  }
}

// Place order
document.getElementById('placeOrderBtn').addEventListener('click', async () => {
  const firstName = document.getElementById('firstName').value;
  const lastName = document.getElementById('lastName').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const address = document.getElementById('address').value;
  const city = document.getElementById('city').value;
  const state = document.getElementById('state').value;
  const zipCode = document.getElementById('zipCode').value;
  const country = document.getElementById('country').value;

  if (!firstName || !lastName || !email || !phone || !address || !city || !state || !zipCode || !country) {
    showAlert('Please fill in all fields', 'warning');
    return;
  }

  // Calculate total
  let subtotal = 0;
  cart.forEach(item => {
    const product = products[item.productId];
    if (product) {
      subtotal += product.price * item.qty;
    }
  });

  const shipping = subtotal > 50 ? 0 : SHIPPING_COST;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;

  const shippingAddress = `${address}, ${city}, ${state} ${zipCode}, ${country}`;

  try {
    // Update user profile
    await fetch(`${API_URL}/users/profile`, {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email, first_name: firstName, last_name: lastName, phone,
        address, city, state, zip_code: zipCode, country
      })
    });

    // Create order
    const orderRes = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: cart,
        total: total,
        shipping_address: shippingAddress
      })
    });

    const orderData = await orderRes.json();

    if (orderRes.ok) {
      localStorage.removeItem('cart');
      showAlert('Order placed successfully!', 'success');
      setTimeout(() => {
        window.location.href = `orders.html?orderId=${orderData.orderId}`;
      }, 2000);
    } else {
      showAlert('Error placing order: ' + (orderData.error || 'Unknown error'), 'danger');
      if (orderRes.status === 401) {
        setTimeout(() => window.location.href = 'login.html', 2000);
      }
    }
  } catch (error) {
    showAlert('Error: ' + error.message, 'danger');
  }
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
  
  setTimeout(() => alertDiv.remove(), 5000);
}

// Initialize
document.addEventListener('DOMContentLoaded', loadCheckout);

