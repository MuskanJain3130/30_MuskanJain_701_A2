// Authentication utilities for Employee Portal

// Get token from localStorage
function getToken() {
    return localStorage.getItem('token');
}

// Check if user is authenticated
function isAuthenticated() {
    const token = getToken();
    if (!token) return false;
    
    try {
        // Basic JWT token validation (check if it's not expired)
        const payload = JSON.parse(atob(token.split('.')[1]));
        const currentTime = Date.now() / 1000;
        
        if (payload.exp && payload.exp < currentTime) {
            // Token expired
            localStorage.removeItem('token');
            localStorage.removeItem('employee');
            return false;
        }
        
        return true;
    } catch (error) {
        console.error('Token validation error:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('employee');
        return false;
    }
}

// Check authentication and redirect if not authenticated
function checkAuth() {
    if (!isAuthenticated()) {
        window.location.href = '/';
        return false;
    }
    return true;
}

// Get employee data from localStorage
function getEmployeeData() {
    try {
        return JSON.parse(localStorage.getItem('employee') || '{}');
    } catch (error) {
        console.error('Error parsing employee data:', error);
        return {};
    }
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        // Call logout API
        fetch('/api/logout', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${getToken()}`
            }
        }).catch(error => {
            console.error('Logout API error:', error);
        });
        
        // Clear local storage
        localStorage.removeItem('token');
        localStorage.removeItem('employee');
        
        // Redirect to login
        window.location.href = '/';
    }
}

// API request helper with authentication
async function apiRequest(url, options = {}) {
    const token = getToken();
    
    const defaultOptions = {
        headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` })
        }
    };
    
    const mergedOptions = {
        ...defaultOptions,
        ...options,
        headers: {
            ...defaultOptions.headers,
            ...options.headers
        }
    };
    
    try {
        const response = await fetch(url, mergedOptions);
        
        // Handle unauthorized responses
        if (response.status === 401 || response.status === 403) {
            localStorage.removeItem('token');
            localStorage.removeItem('employee');
            window.location.href = '/';
            return null;
        }
        
        return response;
    } catch (error) {
        console.error('API request error:', error);
        throw error;
    }
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Format date for input fields
function formatDateForInput(dateString) {
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
}

// Show loading state
function showLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.style.display = 'flex';
    }
}

// Hide loading state
function hideLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.style.display = 'none';
    }
}

// Show error message
function showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.style.display = 'flex';
    }
}

// Hide error message
function hideError(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.style.display = 'none';
    }
}

// Capitalize first letter
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Get status badge class
function getStatusBadgeClass(status) {
    const statusClasses = {
        'active': 'status-active',
        'inactive': 'status-inactive',
        'pending': 'status-pending',
        'approved': 'status-active',
        'rejected': 'status-terminated'
    };
    
    return statusClasses[status] || 'status-inactive';
}
