// Booking related functionality for TourEase

document.addEventListener('DOMContentLoaded', function() {
    // Initialize date picker
    initDatePicker();
    
    // Initialize form submission
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBookingSubmission);
    }
    
    // Initialize traveler count change handler
    const travelersSelect = document.getElementById('travelers');
    if (travelersSelect) {
        travelersSelect.addEventListener('change', updateTotalPrice);
    }
    
    // Load tour details if tour ID is in URL
    const urlParams = new URLSearchParams(window.location.search);
    const tourId = urlParams.get('tour');
    
    if (tourId) {
        // In a real app, we would fetch the tour details from an API
        loadTourDetails(tourId);
    } else {
        // Show error if no tour ID is provided
        showNotification('No tour selected. Please select a tour first.', 'error');
        // Redirect to tours page after a delay
        setTimeout(() => {
            window.location.href = 'tours.html';
        }, 3000);
    }
});

/**
 * Initializes the date picker for the booking form
 */
function initDatePicker() {
    const dateInput = document.getElementById('bookingDate');
    if (!dateInput) return;
    
    // Initialize flatpickr
    flatpickr(dateInput, {
        minDate: 'today',
        dateFormat: 'Y-m-d',
        disable: [
            function(date) {
                // Disable weekends (Saturday = 6, Sunday = 0)
                return (date.getDay() === 0 || date.getDay() === 6);
            }
        ],
        onChange: function(selectedDates, dateStr) {
            // Update any dependent fields when date changes
            updateAvailableTimeSlots(dateStr);
        }
    });
}

/**
 * Loads tour details based on the tour ID
 * @param {string} tourId - The ID of the tour to load
 */
function loadTourDetails(tourId) {
    console.log('Loading tour details for:', tourId);
    
    // Show loading state
    const tourTitle = document.getElementById('tourTitle');
    const tourDates = document.getElementById('tourDates');
    const tourPrice = document.getElementById('tourPrice');
    
    if (tourTitle) tourTitle.textContent = 'Loading tour details...';
    if (tourDates) tourDates.textContent = 'Date: Loading...';
    if (tourPrice) tourPrice.textContent = 'Price: Loading...';
    
    // In a real app, this would be an API call
    // For now, we'll use mock data
    setTimeout(() => {
        // Mock tour data
        const mockTour = {
            id: tourId,
            title: `Amazing ${tourId.split('-')[1].charAt(0).toUpperCase() + tourId.split('-')[1].slice(1)} Adventure`,
            price: 199.99,
            duration: '3 days',
            startDate: '2025-03-15',
            endDate: '2025-03-17',
            maxTravelers: 12,
            availableSpots: 8
        };
        
        // Update UI with tour details
        if (tourTitle) tourTitle.textContent = mockTour.title;
        if (tourDates) tourDates.textContent = `Date: ${formatDate(mockTour.startDate)} - ${formatDate(mockTour.endDate)}`;
        if (tourPrice) tourPrice.textContent = `Price: $${mockTour.price.toFixed(2)}`;
        
        // Store tour data for later use
        window.currentTour = mockTour;
        
        // Update available spots
        updateAvailableSpots(mockTour.availableSpots, mockTour.maxTravelers);
        
    }, 800);
}

/**
 * Updates the available time slots based on the selected date
 * @param {string} date - The selected date in YYYY-MM-DD format
 */
function updateAvailableTimeSlots(date) {
    console.log('Updating time slots for date:', date);
    // In a real app, this would fetch available time slots from an API
    // For now, we'll just log it
}

/**
 * Updates the available spots display
 * @param {number} available - Number of available spots
 * @param {number} max - Maximum number of travelers allowed
 */
function updateAvailableSpots(available, max) {
    const spotsElement = document.getElementById('availableSpots');
    if (!spotsElement) return;
    
    spotsElement.textContent = `Available spots: ${available} of ${max}`;
    
    // Update travelers select options
    const travelersSelect = document.getElementById('travelers');
    if (!travelersSelect) return;
    
    // Clear existing options
    while (travelersSelect.options.length > 1) {
        travelersSelect.remove(1);
    }
    
    // Add options based on available spots (max 5 per booking)
    const maxTravelers = Math.min(available, 5);
    for (let i = 1; i <= maxTravelers; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i === 1 ? '1 Traveler' : `${i} Travelers`;
        travelersSelect.appendChild(option);
    }
    
    // Update total price
    updateTotalPrice();
}

/**
 * Updates the total price based on the number of travelers
 */
function updateTotalPrice() {
    const travelersSelect = document.getElementById('travelers');
    const totalPriceElement = document.getElementById('totalPrice');
    const pricePerPersonElement = document.getElementById('pricePerPerson');
    
    if (!travelersSelect || !totalPriceElement || !window.currentTour) return;
    
    const numTravelers = parseInt(travelersSelect.value) || 1;
    const pricePerPerson = window.currentTour.price;
    const totalPrice = pricePerPerson * numTravelers;
    
    if (pricePerPersonElement) {
        pricePerPersonElement.textContent = `$${pricePerPerson.toFixed(2)} x ${numTravelers} ${numTravelers === 1 ? 'person' : 'people'}`;
    }
    
    totalPriceElement.textContent = `$${totalPrice.toFixed(2)}`;
}

/**
 * Handles the booking form submission
 * @param {Event} e - The form submission event
 */
function handleBookingSubmission(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        tourId: window.currentTour?.id || '',
        tourTitle: window.currentTour?.title || '',
        firstName: document.getElementById('travelerFirstName')?.value || '',
        lastName: document.getElementById('travelerLastName')?.value || '',
        email: document.getElementById('travelerEmail')?.value || '',
        phone: document.getElementById('travelerPhone')?.value || '',
        bookingDate: document.getElementById('bookingDate')?.value || '',
        numTravelers: parseInt(document.getElementById('travelers')?.value) || 1,
        specialRequests: document.getElementById('specialRequests')?.value || '',
        payment: {
            cardName: document.getElementById('cardName')?.value || '',
            cardNumber: document.getElementById('cardNumber')?.value || '',
            expiryDate: document.getElementById('expiryDate')?.value || '',
            cvv: document.getElementById('cvv')?.value || ''
        }
    };
    
    // Basic validation
    if (!validateBookingForm(formData)) {
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Processing...';
    
    // Submit booking
    submitBooking(formData)
        .then(response => {
            // On success, redirect to ticket page
            showNotification('Booking successful!', 'success');
            setTimeout(() => {
                window.location.href = `ticket.html?booking=${response.bookingId}`;
            }, 1500);
        })
        .catch(error => {
            showNotification(error.message || 'Booking failed. Please try again.', 'error');
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        });
}

/**
 * Validates the booking form data
 * @param {object} formData - The form data to validate
 * @returns {boolean} True if the form data is valid, false otherwise
 */
function validateBookingForm(formData) {
    // Check required fields
    const requiredFields = [
        'firstName', 'lastName', 'email', 'phone', 'bookingDate'
    ];
    
    for (const field of requiredFields) {
        if (!formData[field]) {
            showNotification(`Please fill in all required fields: ${field} is missing`, 'error');
            return false;
        }
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        showNotification('Please enter a valid email address', 'error');
        return false;
    }
    
    // Validate phone number (basic validation)
    const phoneRegex = /^[0-9\-\+\(\)\s]{10,20}$/;
    if (!phoneRegex.test(formData.phone)) {
        showNotification('Please enter a valid phone number', 'error');
        return false;
    }
    
    // Validate booking date is in the future
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const bookingDate = new Date(formData.bookingDate);
    
    if (bookingDate < today) {
        showNotification('Please select a future date for your booking', 'error');
        return false;
    }
    
    // Validate payment details
    const { cardName, cardNumber, expiryDate, cvv } = formData.payment;
    
    if (!cardName || !cardNumber || !expiryDate || !cvv) {
        showNotification('Please fill in all payment details', 'error');
        return false;
    }
    
    // Basic card number validation (16 digits, may contain spaces or dashes)
    const cardNumberRegex = /^[0-9\s-]{16,19}$/;
    if (!cardNumberRegex.test(cardNumber.replace(/[\s-]/g, ''))) {
        showNotification('Please enter a valid card number', 'error');
        return false;
    }
    
    // Basic expiry date validation (MM/YY format, future date)
    const expiryRegex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
    if (!expiryRegex.test(expiryDate)) {
        showNotification('Please enter a valid expiry date (MM/YY)', 'error');
        return false;
    }
    
    // Check if card is expired
    const [month, year] = expiryDate.split('/').map(Number);
    const currentYear = new Date().getFullYear() % 100;
    const currentMonth = new Date().getMonth() + 1;
    
    if (year < currentYear || (year === currentYear && month < currentMonth)) {
        showNotification('Your card has expired', 'error');
        return false;
    }
    
    // Basic CVV validation (3 or 4 digits)
    const cvvRegex = /^[0-9]{3,4}$/;
    if (!cvvRegex.test(cvv)) {
        showNotification('Please enter a valid CVV (3 or 4 digits)', 'error');
        return false;
    }
    
    return true;
}

/**
 * Submits a booking to the server
 * @param {object} bookingData - The booking data to submit
 * @returns {Promise} A promise that resolves with the booking response
 */
function submitBooking(bookingData) {
    console.log('Submitting booking:', bookingData);
    
    // In a real app, this would be an API call
    return new Promise((resolve, reject) => {
        // Simulate API call delay
        setTimeout(() => {
            // Simulate random failure for demo purposes
            if (Math.random() < 0.1) { // 10% chance of failure
                reject(new Error('Payment processing failed. Please try again or use a different payment method.'));
                return;
            }
            
            // Generate a random booking reference
            const bookingRef = 'TOUR-' + Math.floor(100000 + Math.random() * 900000);
            
            // Mock response
            const response = {
                success: true,
                bookingId: bookingRef,
                message: 'Booking confirmed',
                bookingDetails: {
                    ...bookingData,
                    bookingDate: new Date().toISOString(),
                    status: 'confirmed'
                }
            };
            
            resolve(response);
        }, 2000);
    });
}

// Make functions available globally
window.TourEase = window.TourEase || {};
window.TourEase.Booking = {
    submitBooking,
    validateBookingForm
};
