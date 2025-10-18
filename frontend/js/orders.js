const API_URL = 'http://localhost:3000/api';

// Load orders
async function loadOrders() {
  try {
    const res = await fetch(`${API_URL}/orders`, {
      credentials: 'include'
    });

    if (!res.ok) {
      if (res.status === 401) {
        window.location.href = 'login.html';
      }
      throw new Error('Failed to load orders');
    }

    const orders = await res.json();
    displayOrders(orders);
  } catch (error) {
    console.error('Error loading orders:', error);
    showAlert('Error loading orders', 'danger');
  }
}

// Display orders
function displayOrders(orders) {
  const container = document.getElementById('ordersContainer');
  container.innerHTML = '';

  if (orders.length === 0) {
    document.getElementById('noOrders').style.display = 'block';
    return;
  }

  orders.forEach(order => {
    const orderDate = new Date(order.created_at).toLocaleDateString();
    const statusBadge = getStatusBadge(order.status);
    
    const card = document.createElement('div');
    card.className = 'card mb-3';
    card.innerHTML = `
      <div class="card-body">
        <div class="row align-items-center">
          <div class="col-md-3">
            <h6 class="mb-0">Order #${order.id}</h6>
            <small class="text-muted">${orderDate}</small>
          </div>
          <div class="col-md-3">
            <strong>$${order.total.toFixed(2)}</strong>
          </div>
          <div class="col-md-3">
            ${statusBadge}
          </div>
          <div class="col-md-3 text-end">
            <button class="btn btn-sm btn-primary" data-bs-toggle="modal" data-bs-target="#orderModal" onclick="showOrderDetails(${order.id}, '${order.created_at}', '${order.status}', ${order.total}, '${JSON.stringify(order.items).replace(/"/g, '&quot;')}')">
              <i class="fas fa-eye"></i> View Details
            </button>
          </div>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// Get status badge
function getStatusBadge(status) {
  const statusMap = {
    'pending': '<span class="badge bg-warning">Pending</span>',
    'processing': '<span class="badge bg-info">Processing</span>',
    'shipped': '<span class="badge bg-primary">Shipped</span>',
    'delivered': '<span class="badge bg-success">Delivered</span>',
    'cancelled': '<span class="badge bg-danger">Cancelled</span>'
  };
  return statusMap[status] || '<span class="badge bg-secondary">Unknown</span>';
}

// Show order details
function showOrderDetails(orderId, createdAt, status, total, itemsJson) {
  document.getElementById('modalOrderId').textContent = orderId;
  document.getElementById('modalOrderDate').textContent = new Date(createdAt).toLocaleDateString();
  document.getElementById('modalOrderStatus').textContent = status.charAt(0).toUpperCase() + status.slice(1);
  document.getElementById('modalOrderStatus').className = `badge bg-${getStatusColor(status)}`;
  document.getElementById('modalOrderTotal').textContent = total.toFixed(2);

  const items = JSON.parse(itemsJson);
  const itemsContainer = document.getElementById('modalOrderItems');
  itemsContainer.innerHTML = '';

  items.forEach(item => {
    const div = document.createElement('div');
    div.className = 'mb-2 pb-2 border-bottom';
    div.innerHTML = `
      <div class="d-flex justify-content-between">
        <div>
          <strong>Product ID: ${item.productId}</strong>
          <br>
          <small class="text-muted">Quantity: ${item.qty}</small>
        </div>
        <strong>$${(item.price * item.qty).toFixed(2)}</strong>
      </div>
    `;
    itemsContainer.appendChild(div);
  });
}

// Get status color
function getStatusColor(status) {
  const colorMap = {
    'pending': 'warning',
    'processing': 'info',
    'shipped': 'primary',
    'delivered': 'success',
    'cancelled': 'danger'
  };
  return colorMap[status] || 'secondary';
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
document.addEventListener('DOMContentLoaded', loadOrders);

