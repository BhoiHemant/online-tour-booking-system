// Admin dashboard functionality for TourEase

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in and has admin privileges
    if (!checkAdminAccess()) {
        return;
    }
    
    // Initialize dashboard
    initDashboard();
    
    // Load initial data
    loadDashboardData();
    
    // Initialize event listeners
    initEventListeners();
});

/**
 * Checks if the current user has admin access
 * @returns {boolean} True if user has admin access, false otherwise
 */
function checkAdminAccess() {
    // In a real app, this would check the user's authentication status and role
    // For now, we'll just check if we're on the admin page
    if (!window.location.pathname.includes('admin.html')) {
        return false;
    }
    
    // Check if user is logged in (mock implementation)
    const isLoggedIn = localStorage.getItem('adminToken') !== null;
    
    if (!isLoggedIn) {
        // Redirect to login page
        window.location.href = 'login.html?redirect=' + encodeURIComponent(window.location.pathname);
        return false;
    }
    
    return true;
}

/**
 * Initializes the admin dashboard
 */
function initDashboard() {
    // Set active tab based on URL hash or default to dashboard
    const hash = window.location.hash || '#dashboard';
    const tab = document.querySelector(`[href="${hash}"]`);
    
    if (tab) {
        const tabInstance = new bootstrap.Tab(tab);
        tabInstance.show();
    }
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    const activeLink = document.querySelector(`.nav-link[href="${hash}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    // Initialize any page-specific functionality
    switch (hash) {
        case '#tours':
            initToursPage();
            break;
        case '#bookings':
            initBookingsPage();
            break;
        case '#users':
            initUsersPage();
            break;
        case '#reports':
            initReportsPage();
            break;
        default:
            // Dashboard is the default
            initDashboardPage();
    }
}

/**
 * Initializes event listeners for the admin dashboard
 */
function initEventListeners() {
    // Handle tab changes
    document.querySelectorAll('[data-bs-toggle="tab"]').forEach(tab => {
        tab.addEventListener('shown.bs.tab', function (e) {
            // Update URL hash
            const target = e.target.getAttribute('href');
            if (target) {
                window.location.hash = target;
                
                // Initialize the appropriate page when tab is shown
                switch (target) {
                    case '#tours':
                        initToursPage();
                        break;
                    case '#bookings':
                        initBookingsPage();
                        break;
                    case '#users':
                        initUsersPage();
                        break;
                    case '#reports':
                        initReportsPage();
                        break;
                    default:
                        initDashboardPage();
                }
            }
        });
    });
    
    // Logout button
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    // Add any other global event listeners here
}

/**
 * Loads data for the admin dashboard
 */
function loadDashboardData() {
    // Load stats
    loadStats();
    
    // Load recent bookings
    loadRecentBookings();
    
    // Load upcoming tours
    loadUpcomingTours();
}

/**
 * Loads and displays dashboard statistics
 */
function loadStats() {
    // In a real app, this would be an API call
    // For now, we'll use mock data
    const stats = {
        totalBookings: 1248,
        activeTours: 42,
        pendingReviews: 18,
        revenue: 24780
    };
    
    // Update the UI with the stats
    document.querySelectorAll('.stat-card').forEach(card => {
        const statType = card.querySelector('h6').textContent.toLowerCase();
        let value;
        
        switch (statType) {
            case 'total bookings':
                value = stats.totalBookings.toLocaleString();
                break;
            case 'active tours':
                value = stats.activeTours.toLocaleString();
                break;
            case 'pending reviews':
                value = stats.pendingReviews.toLocaleString();
                break;
            case 'revenue':
                value = `$${stats.revenue.toLocaleString()}`;
                break;
        }
        
        if (value) {
            const valueElement = card.querySelector('h3');
            if (valueElement) {
                valueElement.textContent = value;
            }
        }
    });
}

/**
 * Loads and displays recent bookings
 */
function loadRecentBookings() {
    // In a real app, this would be an API call
    // For now, we'll use mock data
    const bookings = [
        {
            id: 'TOUR-7845',
            tour: 'Paris City Tour',
            customer: 'john.doe@example.com',
            date: '2025-02-15',
            travelers: 2,
            status: 'confirmed'
        },
        {
            id: 'TOUR-7844',
            tour: 'Mountain Hiking',
            customer: 'sarah.w@example.com',
            date: '2025-02-14',
            travelers: 4,
            status: 'pending'
        },
        {
            id: 'TOUR-7843',
            tour: 'Wine Tasting',
            customer: 'mike.j@example.com',
            date: '2025-02-13',
            travelers: 2,
            status: 'confirmed'
        }
    ];
    
    const tbody = document.querySelector('#recentBookingsTable tbody');
    if (!tbody) return;
    
    // Clear existing rows
    tbody.innerHTML = '';
    
    // Add booking rows
    bookings.forEach(booking => {
        const row = document.createElement('tr');
        
        // Format status badge
        let statusBadge = '';
        if (booking.status === 'confirmed') {
            statusBadge = '<span class="badge bg-success">Confirmed</span>';
        } else if (booking.status === 'pending') {
            statusBadge = '<span class="badge bg-warning text-dark">Pending</span>';
        } else {
            statusBadge = `<span class="badge bg-secondary">${booking.status}</span>`;
        }
        
        row.innerHTML = `
            <td>${booking.id}</td>
            <td>${booking.tour}</td>
            <td>${booking.customer}</td>
            <td>${booking.date}</td>
            <td>${booking.travelers}</td>
            <td>${statusBadge}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary view-booking" data-booking-id="${booking.id}">View</button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
    
    // Add event listeners to view buttons
    document.querySelectorAll('.view-booking').forEach(btn => {
        btn.addEventListener('click', function() {
            const bookingId = this.getAttribute('data-booking-id');
            viewBookingDetails(bookingId);
        });
    });
}

/**
 * Loads and displays upcoming tours
 */
function loadUpcomingTours() {
    // In a real app, this would be an API call
    // For now, we'll use mock data
    const upcomingTours = [
        {
            id: 'tour-101',
            title: 'Sunset Cruise',
            date: '2025-02-20T17:00:00',
            booked: 12,
            capacity: 20
        },
        {
            id: 'tour-102',
            title: 'Historic Walking Tour',
            date: '2025-02-22T10:00:00',
            booked: 8,
            capacity: 15
        },
        {
            id: 'tour-103',
            title: 'Food Tasting',
            date: '2025-02-25T18:30:00',
            booked: 15,
            capacity: 20
        }
    ];
    
    const container = document.getElementById('upcomingToursList');
    if (!container) return;
    
    // Clear existing content
    container.innerHTML = '';
    
    // Add tour items
    upcomingTours.forEach(tour => {
        const date = new Date(tour.date);
        const formattedDate = date.toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'short', 
            day: 'numeric' 
        });
        const time = date.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        
        const progress = Math.round((tour.booked / tour.capacity) * 100);
        
        const item = document.createElement('div');
        item.className = 'list-group-item d-flex justify-content-between align-items-center';
        item.innerHTML = `
            <div>
                <h6 class="mb-1">${tour.title}</h6>
                <small class="text-muted">${formattedDate}, ${time}</small>
            </div>
            <div class="d-flex align-items-center">
                <div class="progress me-2" style="width: 100px; height: 10px;">
                    <div class="progress-bar" role="progressbar" style="width: ${progress}%" 
                         aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100"></div>
                </div>
                <span class="badge bg-primary rounded-pill">${tour.booked} / ${tour.capacity}</span>
            </div>
        `;
        
        container.appendChild(item);
    });
}

/**
 * Initializes the dashboard page
 */
function initDashboardPage() {
    console.log('Initializing dashboard page');
    // Any dashboard-specific initialization code goes here
}

/**
 * Initializes the tours page
 */
function initToursPage() {
    console.log('Initializing tours page');
    // Load tours data
    loadTours();
    
    // Initialize tour form if it exists
    const tourForm = document.getElementById('tourForm');
    if (tourForm) {
        tourForm.addEventListener('submit', handleTourFormSubmit);
    }
}

/**
 * Initializes the bookings page
 */
function initBookingsPage() {
    console.log('Initializing bookings page');
    // Load bookings data
    loadAllBookings();
}

/**
 * Initializes the users page
 */
function initUsersPage() {
    console.log('Initializing users page');
    // Load users data
    loadUsers();
}

/**
 * Initializes the reports page
 */
function initReportsPage() {
    console.log('Initializing reports page');
    // Load reports data
    loadReports();
}

/**
 * Loads all tours for the tours page
 */
function loadTours() {
    // In a real app, this would be an API call
    console.log('Loading tours...');
    // TODO: Implement tour loading
}

/**
 * Loads all bookings for the bookings page
 */
function loadAllBookings() {
    // In a real app, this would be an API call
    console.log('Loading all bookings...');
    // TODO: Implement bookings loading
}

/**
 * Loads all users for the users page
 */
function loadUsers() {
    // In a real app, this would be an API call
    console.log('Loading users...');
    // TODO: Implement users loading
}

/**
 * Loads reports data for the reports page
 */
function loadReports() {
    // In a real app, this would be an API call
    console.log('Loading reports...');
    // TODO: Implement reports loading
}

/**
 * Handles tour form submission
 * @param {Event} e - The form submission event
 */
function handleTourFormSubmit(e) {
    e.preventDefault();
    console.log('Tour form submitted');
    // TODO: Implement tour form submission
}

/**
 * Views details of a specific booking
 * @param {string} bookingId - The ID of the booking to view
 */
function viewBookingDetails(bookingId) {
    console.log('Viewing booking details for:', bookingId);
    // In a real app, this would open a modal or navigate to a details page
    // TODO: Implement booking details view
    alert(`Viewing booking details for: ${bookingId}`);
}

/**
 * Handles admin logout
 */
function handleLogout() {
    // In a real app, this would invalidate the session on the server
    localStorage.removeItem('adminToken');
    
    // Redirect to login page
    window.location.href = 'login.html';
}

// Make functions available globally
window.TourEase = window.TourEase || {};
window.TourEase.Admin = {
    initDashboard,
    loadDashboardData,
    loadTours,
    loadAllBookings,
    loadUsers,
    loadReports,
    viewBookingDetails,
    handleLogout
};
