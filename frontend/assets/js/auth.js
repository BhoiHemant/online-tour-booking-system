// Authentication related functions for TourEase

document.addEventListener('DOMContentLoaded', function() {
    // Initialize login form if it exists
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Initialize registration form if it exists
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegistration);
        // Add password confirmation validation
        const password = document.getElementById('password');
        const confirmPassword = document.getElementById('confirmPassword');
        
        if (password && confirmPassword) {
            [password, confirmPassword].forEach(field => {
                field.addEventListener('input', validatePasswordMatch);
            });
        }
    }
});

/**
 * Handles the login form submission
 * @param {Event} e - The form submission event
 */
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    // Basic validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Logging in...';
    
    // Simulate API call
    loginUser(email, password)
        .then(response => {
            // On success, redirect to dashboard or previous page
            showNotification('Login successful!', 'success');
            window.location.href = 'index.html'; // Or redirect to dashboard
        })
        .catch(error => {
            showNotification(error.message || 'Login failed. Please try again.', 'error');
        })
        .finally(() => {
            // Reset button state
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        });
}

/**
 * Handles the registration form submission
 * @param {Event} e - The form submission event
 */
function handleRegistration(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const termsAccepted = document.getElementById('terms').checked;
    
    // Validation
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    if (!termsAccepted) {
        showNotification('You must accept the terms and conditions', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Creating account...';
    
    // Prepare user data
    const userData = {
        firstName,
        lastName,
        email,
        phone: phone || null,
        password
    };
    
    // Simulate API call
    registerUser(userData)
        .then(response => {
            showNotification('Registration successful! Please log in.', 'success');
            // Redirect to login page after a short delay
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        })
        .catch(error => {
            showNotification(error.message || 'Registration failed. Please try again.', 'error');
        })
        .finally(() => {
            // Reset button state
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        });
}

/**
 * Validates that password and confirm password fields match
 */
function validatePasswordMatch() {
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    
    if (!password || !confirmPassword) return;
    
    if (password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity("Passwords don't match");
    } else {
        confirmPassword.setCustomValidity('');
    }
}

/**
 * API: Login user
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @returns {Promise} A promise that resolves with the login response
 */
function loginUser(email, password) {
    console.log('Attempting to login user:', email);
    // TODO: Implement actual API call to login user
    return new Promise((resolve, reject) => {
        // Simulate API call delay
        setTimeout(() => {
            // This is a mock response - in a real app, this would be an API call
            const mockResponse = {
                success: true,
                user: {
                    id: 'user123',
                    email: email,
                    firstName: 'John',
                    lastName: 'Doe',
                    token: 'mock-jwt-token'
                }
            };
            
            // Simulate API error for demo purposes
            if (password.length < 6) {
                reject(new Error('Invalid email or password'));
                return;
            }
            
            // Store user data in localStorage (in a real app, you might use more secure storage)
            localStorage.setItem('user', JSON.stringify(mockResponse.user));
            localStorage.setItem('token', mockResponse.user.token);
            
            resolve(mockResponse);
        }, 1000);
    });
}

/**
 * API: Register a new user
 * @param {object} userData - User registration data
 * @returns {Promise} A promise that resolves with the registration response
 */
function registerUser(userData) {
    console.log('Registering new user:', userData.email);
    // TODO: Implement actual API call to register user
    return new Promise((resolve, reject) => {
        // Simulate API call delay
        setTimeout(() => {
            // This is a mock response - in a real app, this would be an API call
            const mockResponse = {
                success: true,
                message: 'User registered successfully',
                userId: 'new-user-123'
            };
            
            // Simulate API error for demo purposes
            if (userData.password.length < 6) {
                reject(new Error('Password must be at least 6 characters long'));
                return;
            }
            
            resolve(mockResponse);
        }, 1500);
    });
}

/**
 * Checks if a user is logged in
 * @returns {boolean} True if user is logged in, false otherwise
 */
function isLoggedIn() {
    return !!localStorage.getItem('token');
}

/**
 * Logs out the current user
 */
function logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    window.location.href = 'index.html';
}

// Make functions available globally
window.TourEase = window.TourEase || {};
window.TourEase.Auth = {
    loginUser,
    registerUser,
    isLoggedIn,
    logout
};
