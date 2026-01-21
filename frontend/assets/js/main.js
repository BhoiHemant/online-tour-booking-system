// Main JavaScript file for TourEase

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Load components
    loadComponents();
    
    // Initialize any page-specific functionality
    initPage();
});

/**
 * Loads all necessary components (navbar, footer, etc.)
 */
function loadComponents() {
    // Load navbar
    const navbar = document.getElementById('navbar');
    if (navbar) {
        fetch('components/navbar.html')
            .then(response => response.text())
            .then(html => navbar.innerHTML = html);
    }
    
    // Load footer
    const footer = document.getElementById('footer');
    if (footer) {
        fetch('components/footer.html')
            .then(response => response.text())
            .then(html => footer.innerHTML = html);
    }
}

/**
 * Initialize page-specific functionality
 */
function initPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop() || 'index.html';
    
    switch(page) {
        case 'index.html':
        case '':
            // Initialize homepage
            if (document.getElementById('featuredTours')) {
                // Fetch and display featured tours
                fetchTours('featured');
            }
            break;
        // Add more page-specific initializations as needed
    }
}

/**
 * Fetches tours from the API
 * @param {string} type - Type of tours to fetch (e.g., 'featured', 'all', 'category')
 * @param {object} filters - Optional filters for the tour search
 */
function fetchTours(type = 'all', filters = {}) {
    console.log(`Fetching ${type} tours with filters:`, filters);
    // TODO: Implement actual API call to fetch tours
    // This is a placeholder function that will be implemented by the backend team
    
    // For demo purposes, we'll simulate a successful API response
    setTimeout(() => {
        console.log('Tours fetched successfully');
        // Update UI with the fetched tours
    }, 500);
}

/**
 * Handles tour search functionality
 */
function handleTourSearch() {
    const searchInput = document.getElementById('searchTours');
    if (searchInput) {
        searchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                const query = this.value.trim();
                if (query) {
                    // Perform search
                    console.log('Searching for tours:', query);
                    // TODO: Implement search functionality
                }
            }
        });
    }
}

/**
 * Formats a date string into a more readable format
 * @param {string} dateString - The date string to format
 * @returns {string} Formatted date string
 */
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

/**
 * Displays a notification to the user
 * @param {string} message - The message to display
 * @param {string} type - The type of notification (success, error, warning, info)
 */
function showNotification(message, type = 'info') {
    // TODO: Implement notification system
    console.log(`[${type.toUpperCase()}] ${message}`);
    
    // For now, we'll use the browser's built-in alert
    alert(`${type.toUpperCase()}: ${message}`);
}

// Make functions available globally
window.TourEase = {
    fetchTours,
    formatDate,
    showNotification
};
