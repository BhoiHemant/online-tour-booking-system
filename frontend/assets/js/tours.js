// Tours related functionality for TourEase

document.addEventListener('DOMContentLoaded', function() {
    // Initialize tour filters
    initTourFilters();
    
    // Load tours based on URL parameters or default to all
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category') || 'all';
    const searchQuery = urlParams.get('q') || '';
    
    // If there's a search query, set it in the search box
    if (searchQuery && document.getElementById('searchTours')) {
        document.getElementById('searchTours').value = searchQuery;
    }
    
    // Set active filter button
    document.querySelectorAll('[data-filter]').forEach(btn => {
        if (btn.dataset.filter === category) {
            btn.classList.remove('btn-outline-secondary');
            btn.classList.add('btn-primary');
        } else {
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-outline-secondary');
        }
    });
    
    // Load tours
    fetchTours(category, searchQuery);
    
    // Initialize search functionality
    initTourSearch();
    
    // Initialize load more button if it exists
    const loadMoreBtn = document.getElementById('loadMore');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', handleLoadMore);
    }
});

/**
 * Initializes tour filter buttons
 */
function initTourFilters() {
    const filterButtons = document.querySelectorAll('[data-filter]');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            const url = new URL(window.location);
            
            if (filter === 'all') {
                url.searchParams.delete('category');
            } else {
                url.searchParams.set('category', filter);
            }
            
            // Remove search query when changing categories
            url.searchParams.delete('q');
            
            window.location.href = url.toString();
        });
    });
}

/**
 * Initializes the tour search functionality
 */
function initTourSearch() {
    const searchInput = document.getElementById('searchTours');
    if (!searchInput) return;
    
    // Handle search on Enter key
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            const query = this.value.trim();
            const url = new URL(window.location);
            
            if (query) {
                url.searchParams.set('q', query);
            } else {
                url.searchParams.delete('q');
            }
            
            // Reset category filter when searching
            url.searchParams.delete('category');
            
            window.location.href = url.toString();
        }
    });
    
    // Add clear search button functionality if it exists
    const clearSearchBtn = document.querySelector('.clear-search');
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', function() {
            const url = new URL(window.location);
            url.searchParams.delete('q');
            window.location.href = url.toString();
        });
    }
}

/**
 * Fetches tours from the API
 * @param {string} category - The category of tours to fetch
 * @param {string} searchQuery - The search query string
 * @param {number} page - The page number for pagination
 */
function fetchTours(category = 'all', searchQuery = '', page = 1) {
    console.log(`Fetching ${category} tours with query: ${searchQuery}, page: ${page}`);
    
    // Show loading state
    const toursContainer = document.getElementById('toursContainer');
    if (toursContainer) {
        if (page === 1) {
            toursContainer.innerHTML = '<div class="col-12 text-center py-5"><div class="spinner-border text-primary" role="status"><span class="visually-hidden">Loading...</span></div></div>';
        }
    }
    
    // TODO: Replace with actual API call
    // This is a mock implementation
    setTimeout(() => {
        // Mock data - in a real app, this would come from an API
        const mockTours = generateMockTours(6);
        
        // Filter by category if not 'all'
        let filteredTours = mockTours;
        if (category !== 'all') {
            filteredTours = mockTours.filter(tour => tour.category === category);
        }
        
        // Filter by search query if provided
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filteredTours = filteredTours.filter(tour => 
                tour.title.toLowerCase().includes(query) || 
                tour.description.toLowerCase().includes(query) ||
                tour.location.toLowerCase().includes(query)
            );
        }
        
        // Display tours
        displayTours(filteredTours, page === 1);
        
        // Show/hide load more button
        updateLoadMoreButton(filteredTours.length, page);
        
    }, 800);
}

/**
 * Displays tours in the UI
 * @param {Array} tours - Array of tour objects
 * @param {boolean} clearContainer - Whether to clear the container before adding new tours
 */
function displayTours(tours, clearContainer = true) {
    const toursContainer = document.getElementById('toursContainer');
    if (!toursContainer) return;
    
    if (clearContainer) {
        toursContainer.innerHTML = '';
    }
    
    if (tours.length === 0) {
        toursContainer.innerHTML = `
            <div class="col-12 text-center py-5">
                <h4>No tours found</h4>
                <p class="text-muted">Try adjusting your search or filters</p>
                <button class="btn btn-outline-primary mt-3" onclick="window.location.href='tours.html'">
                    Clear all filters
                </button>
            </div>
        `;
        return;
    }
    
    // Add tours to the container
    tours.forEach(tour => {
        const tourCard = createTourCard(tour);
        toursContainer.appendChild(tourCard);
    });
}

/**
 * Creates a tour card element
 * @param {object} tour - The tour data
 * @returns {HTMLElement} The tour card element
 */
function createTourCard(tour) {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-4 mb-4';
    
    // Format price
    const price = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(tour.price);
    
    // Create card HTML
    col.innerHTML = `
        <div class="card h-100 tour-card" data-category="${tour.category}">
            <div class="position-relative">
                <img src="${tour.image}" class="card-img-top" alt="${tour.title}">
                <span class="position-absolute top-0 end-0 m-2 badge bg-${getCategoryBadgeClass(tour.category)}">
                    ${tour.category.charAt(0).toUpperCase() + tour.category.slice(1)}
                </span>
                <div class="position-absolute bottom-0 start-0 w-100 p-3" style="background: linear-gradient(to top, rgba(0,0,0,0.7), transparent);">
                    <h5 class="text-white mb-0">${price}</h5>
                    <small class="text-white-50">per person</small>
                </div>
            </div>
            <div class="card-body">
                <div class="d-flex justify-content-between align-items-start mb-2">
                    <h5 class="card-title mb-1">${tour.title}</h5>
                    <div class="d-flex align-items-center">
                        <i class="bi bi-star-fill text-warning me-1"></i>
                        <span>${tour.rating}</span>
                    </div>
                </div>
                <p class="card-text text-muted small">
                    <i class="bi bi-geo-alt-fill me-1 text-primary"></i> ${tour.location}
                </p>
                <p class="card-text">${tour.description}</p>
                <div class="d-flex justify-content-between align-items-center mt-3">
                    <div>
                        <i class="bi bi-clock me-1 text-muted"></i>
                        <small class="text-muted">${tour.duration} days</small>
                    </div>
                    <a href="booking.html?tour=${encodeURIComponent(tour.id)}" class="btn btn-sm btn-outline-primary">
                        Book Now
                    </a>
                </div>
            </div>
        </div>
    `;
    
    return col;
}

/**
 * Handles the load more button click
 */
function handleLoadMore() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category') || 'all';
    const searchQuery = urlParams.get('q') || '';
    const currentPage = parseInt(urlParams.get('page') || '1');
    
    // Update URL with the next page
    const url = new URL(window.location);
    url.searchParams.set('page', currentPage + 1);
    window.history.pushState({}, '', url.toString());
    
    // Fetch more tours
    fetchTours(category, searchQuery, currentPage + 1);
}

/**
 * Updates the load more button state
 * @param {number} totalResults - Total number of results
 * @param {number} currentPage - Current page number
 */
function updateLoadMoreButton(totalResults, currentPage) {
    const loadMoreBtn = document.getElementById('loadMore');
    if (!loadMoreBtn) return;
    
    const resultsPerPage = 6; // Should match the number of mock tours generated
    const hasMore = totalResults > currentPage * resultsPerPage;
    
    if (hasMore) {
        loadMoreBtn.style.display = 'inline-block';
    } else {
        loadMoreBtn.style.display = 'none';
        
        // Show message if we're on page 2+ and no more results
        if (currentPage > 1) {
            const message = document.createElement('div');
            message.className = 'text-center text-muted mt-3';
            message.textContent = 'No more tours to load';
            loadMoreBtn.parentNode.appendChild(message);
        }
    }
}

/**
 * Gets the appropriate badge class for a category
 * @param {string} category - The tour category
 * @returns {string} The Bootstrap badge class
 */
function getCategoryBadgeClass(category) {
    const classes = {
        adventure: 'success',
        beach: 'info',
        cultural: 'warning',
        mountain: 'secondary',
        city: 'primary'
    };
    
    return classes[category] || 'dark';
}

/**
 * Generates mock tour data for development
 * @param {number} count - Number of mock tours to generate
 * @returns {Array} Array of mock tour objects
 */
function generateMockTours(count) {
    const categories = ['adventure', 'beach', 'cultural', 'mountain', 'city'];
    const locations = [
        'Bali, Indonesia', 'Paris, France', 'Kyoto, Japan', 'New York, USA', 
        'Rome, Italy', 'Sydney, Australia', 'Cape Town, South Africa', 'Rio de Janeiro, Brazil'
    ];
    
    const tours = [];
    
    for (let i = 1; i <= count; i++) {
        const category = categories[Math.floor(Math.random() * categories.length)];
        const location = locations[Math.floor(Math.random() * locations.length)];
        const duration = Math.ceil(Math.random() * 7) + 2; // 3-9 days
        const price = Math.ceil(Math.random() * 2000) + 500; // $500-$2500
        const rating = (Math.random() * 1 + 4).toFixed(1); // 4.0-5.0
        
        tours.push({
            id: `tour-${i}`,
            title: `Amazing ${category.charAt(0).toUpperCase() + category.slice(1)} Tour in ${location.split(',')[0]}`,
            description: `Experience the best of ${location} with our amazing ${category} tour. Perfect for travelers looking for adventure and fun!`,
            location: location,
            category: category,
            duration: duration,
            price: price,
            rating: rating,
            image: `https://source.unsplash.com/random/400x300/?${category},${location.split(',')[0].toLowerCase()},travel,${i}`
        });
    }
    
    return tours;
}

// Make functions available globally
window.TourEase = window.TourEase || {};
window.TourEase.Tours = {
    fetchTours,
    initTourSearch,
    handleLoadMore
};
