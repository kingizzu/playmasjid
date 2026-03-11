/**
 * E-MMKB - Islamic Center Website
 * Main JavaScript File
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Initialize popovers
    var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    var popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add active class to current nav item
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.php')) {
            link.classList.add('active');
        }
    });

    // Initialize Google Map if map container exists
    if (document.getElementById('map')) {
        // Map will be initialized by the Google Maps API callback
        // See the HTML for the script tag with the callback function
        window.initMap = initMap;
    }

    // Initialize search functionality
    const searchForm = document.querySelector('.search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchInput = this.querySelector('input[type="search"]');
            
            if (searchInput.value.trim() !== '') {
                // Perform search (this would normally connect to a backend search functionality)
                alert('Search functionality will be implemented with backend integration.');
                searchInput.value = '';
            }
        });
    }

    // Form validation for newsletter
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            
            if (emailInput.value.trim() !== '' && isValidEmail(emailInput.value)) {
                // Submit the form (this would normally connect to a backend subscription endpoint)
                alert('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }

    // Email validation helper function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Social media links click handler
    const socialLinks = document.querySelectorAll('.social-link, .social-item');
    socialLinks.forEach(link => {
        link.addEventListener('click', function() {
            const platform = this.getAttribute('title') || this.querySelector('p').textContent;
            alert(`You will be redirected to our ${platform} page.`);
        });
    });

    // Authentication buttons handlers
    const loginBtn = document.querySelector('.login-btn');
    const signupBtn = document.querySelector('.signup-btn');
    
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // This would normally open a login modal or redirect to login page
            alert('Login functionality will be implemented with backend integration.');
        });
    }
    
    if (signupBtn) {
        signupBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // This would normally open a signup modal or redirect to signup page
            alert('Sign Up functionality will be implemented with backend integration.');
        });
    }

    // Prayer reminder form handler (for next-prayer.php)
    const reminderForm = document.querySelector('.reminder-form');
    if (reminderForm) {
        reminderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // This would normally connect to a notification service
            alert('Prayer reminders have been set successfully!');
        });
    }
});

// Google Maps initialization function
function initMap() {
    // Default coordinates for the mosque (Kota Bharu, Kelantan)
    const mosqueLocation = {lat: 6.1333, lng: 102.2417};
    
    // Create a map centered at the mosque
    const map = new google.maps.Map(document.getElementById('map'), {
        zoom: 15,
        center: mosqueLocation,
        mapTypeId: 'roadmap',
        styles: [
            {
                "featureType": "poi.business",
                "stylers": [{"visibility": "off"}]
            },
            {
                "featureType": "transit",
                "elementType": "labels.icon",
                "stylers": [{"visibility": "off"}]
            }
        ]
    });
    
    // Add a marker at the mosque location
    const marker = new google.maps.Marker({
        position: mosqueLocation,
        map: map,
        title: 'Masjid Muhammadi',
        animation: google.maps.Animation.DROP,
        icon: {
            url: 'assets/mosque-icon.svg',
            scaledSize: new google.maps.Size(40, 40)
        }
    });

    // Add info window for the marker
    const infoContent = `
        <div class="info-window">
            <h5>Masjid Muhammadi</h5>
            <p>Jalan Sultanah Zainab, Kota Bharu, Kelantan</p>
            <p><a href="https://maps.google.com/maps?daddr=6.1333,102.2417" target="_blank">Get Directions</a></p>
        </div>
    `;
    
    const infoWindow = new google.maps.InfoWindow({
        content: infoContent
    });

    marker.addListener('click', function() {
        infoWindow.open(map, marker);
    });
}
