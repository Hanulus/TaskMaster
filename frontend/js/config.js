// API Configuration
const API_URL = 'http://localhost:5000/api';

// Helper function to get token
function getToken() {
    return localStorage.getItem('token');
}

// Helper function to get headers
function getHeaders() {
    const headers = {
        'Content-Type': 'application/json'
    };
    
    const token = getToken();
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    
    return headers;
}

// Check auth on protected pages
function checkAuth() {
    const token = getToken();
    const publicPages = ['index.html', 'login.html', 'register.html', ''];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (!token && !publicPages.includes(currentPage)) {
        window.location.href = 'login.html';
    }
}

// Logout function
function logout() {
    localStorage.removeItem('token');
    window.location.href = 'login.html';
}

// Show message helper
function showMessage(elementId, message, type) {
    const msgEl = document.getElementById(elementId);
    if (msgEl) {
        msgEl.textContent = message;
        msgEl.className = `message ${type}`;
        msgEl.style.display = 'block';
        
        setTimeout(() => {
            msgEl.style.display = 'none';
        }, 5000);
    }
}

// Run auth check on page load
document.addEventListener('DOMContentLoaded', checkAuth);
