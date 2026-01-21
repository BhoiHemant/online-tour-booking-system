// Ticket related functionality for TourEase

document.addEventListener('DOMContentLoaded', function() {
    // Get booking reference from URL
    const urlParams = new URLSearchParams(window.location.search);
    const bookingRef = urlParams.get('booking');
    
    if (bookingRef) {
        // Load booking details
        loadBookingDetails(bookingRef);
    } else {
        // Show error if no booking reference is provided
        showNotification('No booking reference found. Please check your email for the booking confirmation.', 'error');
    }
    
    // Initialize download ticket button
    const downloadBtn = document.getElementById('downloadTicket');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', handleDownloadTicket);
    }
});

/**
 * Loads booking details based on the booking reference
 * @param {string} bookingRef - The booking reference number
 */
function loadBookingDetails(bookingRef) {
    console.log('Loading booking details for:', bookingRef);
    
    // In a real app, this would be an API call to fetch booking details
    // For now, we'll use mock data
    setTimeout(() => {
        // Generate mock booking data
        const mockBooking = generateMockBooking(bookingRef);
        
        // Update the UI with booking details
        updateTicketDetails(mockBooking);
        
        // Store booking data for download/print
        window.currentBooking = mockBooking;
        
    }, 800);
}

/**
 * Updates the ticket UI with booking details
 * @param {object} booking - The booking data
 */
function updateTicketDetails(booking) {
    // Update ticket elements
    const elements = {
        'ticketTourTitle': booking.tour.title,
        'bookingRef': booking.bookingRef,
        'travelerName': `${booking.traveler.firstName} ${booking.traveler.lastName}`,
        'tourDate': formatDate(booking.tourDate, 'full'),
        'meetingPoint': booking.tour.meetingPoint || 'Main Entrance (details will be sent via email)',
        'tourDuration': booking.tour.duration,
        'travelerCount': booking.numTravelers,
        'totalAmount': formatCurrency(booking.totalAmount)
    };
    
    // Update each element
    Object.entries(elements).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    });
    
    // Update QR code placeholder with booking reference
    const qrPlaceholder = document.querySelector('.ticket-qr');
    if (qrPlaceholder) {
        qrPlaceholder.innerHTML = `
            <div class="text-center">
                <div class="mb-2">${booking.bookingRef}</div>
                <small class="text-muted">Booking Reference</small>
            </div>
        `;
    }
}

/**
 * Handles the download ticket button click
 */
function handleDownloadTicket() {
    console.log('Downloading ticket...');
    
    // In a real app, this would generate a PDF of the ticket
    // For now, we'll just show a message
    showNotification('Preparing your ticket for download...', 'info');
    
    // Simulate download delay
    setTimeout(() => {
        showNotification('Ticket downloaded successfully!', 'success');
        
        // In a real app, this would trigger a file download
        // For now, we'll just open a print dialog
        window.print();
    }, 1500);
}

/**
 * Formats a date string into a more readable format
 * @param {string} dateString - The date string to format
 * @param {string} format - The format to use ('short' or 'full')
 * @returns {string} Formatted date string
 */
function formatDate(dateString, format = 'short') {
    const date = new Date(dateString);
    
    if (isNaN(date.getTime())) {
        return 'Date not specified';
    }
    
    const options = format === 'full' 
        ? { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }
        : { year: 'numeric', month: 'short', day: 'numeric' };
    
    return date.toLocaleDateString('en-US', options);
}

/**
 * Formats a number as currency
 * @param {number} amount - The amount to format
 * @returns {string} Formatted currency string
 */
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
}

/**
 * Generates mock booking data for development
 * @param {string} bookingRef - The booking reference number
 * @returns {object} Mock booking data
 */
function generateMockBooking(bookingRef) {
    const tourTitles = [
        'Paris City Tour', 'Mountain Hiking Adventure', 'Beach Getaway', 
        'Cultural Experience', 'Food Tasting Tour', 'Historic Landmarks'
    ];
    
    const firstNames = ['John', 'Jane', 'Michael', 'Emily', 'David', 'Sarah'];
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia'];
    
    // Generate random dates (next 30 days)
    const startDate = new Date();
    startDate.setDate(startDate.getDate() + Math.floor(Math.random() * 30) + 1);
    
    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + Math.floor(Math.random() * 7) + 1);
    
    const numTravelers = Math.floor(Math.random() * 4) + 1; // 1-5 travelers
    const pricePerPerson = 50 + Math.floor(Math.random() * 200); // $50-$250 per person
    const totalAmount = pricePerPerson * numTravelers;
    
    return {
        bookingRef: bookingRef || `TOUR-${Math.floor(100000 + Math.random() * 900000)}`,
        bookingDate: new Date().toISOString(),
        status: 'confirmed',
        tour: {
            id: `tour-${Math.floor(Math.random() * 1000)}`,
            title: tourTitles[Math.floor(Math.random() * tourTitles.length)],
            duration: `${Math.floor(Math.random() * 7) + 1} days`,
            price: pricePerPerson,
            meetingPoint: 'Main Entrance, 123 Tour Street',
            description: 'An amazing tour experience that you will never forget!',
            image: `https://source.unsplash.com/random/800x400/?travel,${Math.floor(Math.random() * 1000)}`
        },
        traveler: {
            firstName: firstNames[Math.floor(Math.random() * firstNames.length)],
            lastName: lastNames[Math.floor(Math.random() * lastNames.length)],
            email: 'traveler@example.com',
            phone: `+1 (${Math.floor(200) + Math.floor(Math.random() * 800)}) ${Math.floor(100) + Math.floor(Math.random() * 900)}-${Math.floor(1000) + Math.floor(Math.random() * 9000)}`
        },
        tourDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        numTravelers: numTravelers,
        pricePerPerson: pricePerPerson,
        totalAmount: totalAmount,
        specialRequests: Math.random() > 0.7 ? 'Vegetarian meal required' : ''
    };
}

// Make functions available globally
window.TourEase = window.TourEase || {};
window.TourEase.Ticket = {
    loadBookingDetails,
    downloadTicket: handleDownloadTicket
};
