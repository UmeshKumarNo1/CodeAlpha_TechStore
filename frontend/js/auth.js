const API_URL = 'http://localhost:3000/api';

// Handle Login
if (document.getElementById('loginForm')) {
  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.querySelector('input[name="username"]').value;
    const password = document.querySelector('input[name="password"]').value;

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));
        showAlert('✅ Login successful! Redirecting...', 'success');
        setTimeout(() => window.location.href = 'index.html', 1500);
      } else {
        let errorMsg = '❌ Login failed';
        if (data.error === 'invalid_credentials') {
          errorMsg = '❌ Invalid username or password. Please try again.';
        } else if (data.error) {
          errorMsg = '❌ ' + data.error;
        }
        showAlert(errorMsg, 'danger');
      }
    } catch (error) {
      showAlert('❌ Network error: ' + error.message + '. Please check if the server is running.', 'danger');
    }
  });
}

// Handle Register
if (document.getElementById('regForm')) {
  document.getElementById('regForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.querySelector('input[name="username"]').value;
    const email = document.querySelector('input[name="email"]').value;
    const password = document.querySelector('input[name="password"]').value;

    // Client-side validation
    if (!username || !email || !password) {
      showAlert('Please fill in all fields', 'warning');
      return;
    }
    if (password.length < 6) {
      showAlert('Password must be at least 6 characters', 'warning');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showAlert('Please enter a valid email address', 'warning');
      return;
    }

    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
      });

      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));
        showAlert('✅ Registration successful! Redirecting...', 'success');
        setTimeout(() => window.location.href = 'index.html', 1500);
      } else {
        // Provide user-friendly error messages
        let errorMsg = 'Registration failed. Please try again.';
        if (data.error === 'username_already_taken') {
          errorMsg = '❌ This username is already taken. Please choose another.';
        } else if (data.error === 'email_already_registered') {
          errorMsg = '❌ This email is already registered. Please login or use another email.';
        } else if (data.error === 'invalid_email_format') {
          errorMsg = '❌ Please enter a valid email address (e.g., user@example.com).';
        } else if (data.error === 'password_must_be_at_least_6_characters') {
          errorMsg = '❌ Password must be at least 6 characters long.';
        } else if (data.error === 'database_error') {
          errorMsg = '❌ A database error occurred. Please try again later.';
        } else if (data.error) {
          errorMsg = '❌ ' + data.error;
        }
        showAlert(errorMsg, 'danger');
      }
    } catch (error) {
      showAlert('❌ Network error: ' + error.message + '. Please check if the server is running.', 'danger');
    }
  });
}

// Check if user is logged in
async function checkAuth() {
  try {
    const res = await fetch(`${API_URL}/auth/me`, {
      credentials: 'include'
    });
    if (res.ok) {
      const data = await res.json();
      return data.user;
    }
  } catch (error) {
    console.error('Auth check failed:', error);
  }
  return null;
}

// Update navigation based on auth status
async function updateNavigation() {
  const user = await checkAuth();
  const loginLink = document.getElementById('loginLink');
  const registerLink = document.getElementById('registerLink');
  const profileLink = document.getElementById('profileLink');
  const ordersLink = document.getElementById('ordersLink');
  const logoutLink = document.getElementById('logoutLink');
  const divider1 = document.getElementById('divider1');
  const divider2 = document.getElementById('divider2');

  if (user) {
    if (loginLink) loginLink.style.display = 'none';
    if (registerLink) registerLink.style.display = 'none';
    if (profileLink) profileLink.style.display = 'block';
    if (ordersLink) ordersLink.style.display = 'block';
    if (logoutLink) logoutLink.style.display = 'block';
    if (divider1) divider1.style.display = 'block';
    if (divider2) divider2.style.display = 'block';
  } else {
    if (loginLink) loginLink.style.display = 'block';
    if (registerLink) registerLink.style.display = 'block';
    if (profileLink) profileLink.style.display = 'none';
    if (ordersLink) ordersLink.style.display = 'none';
    if (logoutLink) logoutLink.style.display = 'none';
    if (divider1) divider1.style.display = 'none';
    if (divider2) divider2.style.display = 'none';
  }
}

// Handle Logout
if (document.getElementById('logoutLink')) {
  document.getElementById('logoutLink').addEventListener('click', async (e) => {
    e.preventDefault();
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
}

// Utility function to show alerts
function showAlert(message, type = 'info') {
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
  alertDiv.innerHTML = `
    ${message}
    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
  `;
  
  const container = document.querySelector('main') || document.body;
  container.insertBefore(alertDiv, container.firstChild);
  
  setTimeout(() => alertDiv.remove(), 5000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', updateNavigation);

