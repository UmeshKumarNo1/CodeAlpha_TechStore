const API_URL = 'http://localhost:3000/api';

// Load profile
async function loadProfile() {
  try {
    const res = await fetch(`${API_URL}/users/profile`, {
      credentials: 'include'
    });

    if (!res.ok) {
      if (res.status === 401) {
        window.location.href = 'login.html';
      }
      throw new Error('Failed to load profile');
    }

    const user = await res.json();
    displayProfile(user);
  } catch (error) {
    console.error('Error loading profile:', error);
    showAlert('Error loading profile', 'danger');
  }
}

// Display profile
function displayProfile(user) {
  document.getElementById('firstName').value = user.first_name || '';
  document.getElementById('lastName').value = user.last_name || '';
  document.getElementById('email').value = user.email || '';
  document.getElementById('phone').value = user.phone || '';
  document.getElementById('address').value = user.address || '';
  document.getElementById('city').value = user.city || '';
  document.getElementById('state').value = user.state || '';
  document.getElementById('zipCode').value = user.zip_code || '';
  document.getElementById('country').value = user.country || '';
  
  document.getElementById('username').textContent = user.username || 'N/A';
  document.getElementById('memberSince').textContent = new Date(user.created_at).toLocaleDateString() || 'N/A';
}

// Handle profile form submission
document.getElementById('profileForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const profileData = {
    email: document.getElementById('email').value,
    first_name: document.getElementById('firstName').value,
    last_name: document.getElementById('lastName').value,
    phone: document.getElementById('phone').value,
    address: document.getElementById('address').value,
    city: document.getElementById('city').value,
    state: document.getElementById('state').value,
    zip_code: document.getElementById('zipCode').value,
    country: document.getElementById('country').value
  };

  try {
    const res = await fetch(`${API_URL}/users/profile`, {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profileData)
    });

    if (res.ok) {
      showAlert('Profile updated successfully!', 'success');
    } else {
      const data = await res.json();
      showAlert('Error: ' + (data.error || 'Failed to update profile'), 'danger');
    }
  } catch (error) {
    showAlert('Error: ' + error.message, 'danger');
  }
});

// Handle logout
document.getElementById('logoutBtn').addEventListener('click', async () => {
  try {
    await fetch(`${API_URL}/auth/logout`, {
      method: 'POST',
      credentials: 'include'
    });
    localStorage.removeItem('user');
    showAlert('Logged out successfully!', 'success');
    setTimeout(() => window.location.href = 'index.html', 1000);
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
  
  setTimeout(() => alertDiv.remove(), 3000);
}

// Initialize
document.addEventListener('DOMContentLoaded', loadProfile);

