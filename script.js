// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {

    // --- Utility Functions ---
    // Debounce function to limit how often a function is called
    const debounce = (func, delay) => {
        let timeout;
        return function(...args) {
            const context = this;
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(context, args), delay);
        };
    };

    // --- Mobile Navigation Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // --- Navbar scroll effect ---
    const navbar = document.querySelector('.navbar');
    const handleNavbarScroll = () => {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        }
    };
    window.addEventListener('scroll', debounce(handleNavbarScroll, 10)); // Debounce for performance

    // --- Booking Modal ---
    const bookingModal = document.getElementById('bookingModal');
    const closeModal = document.querySelector('.close');
    const bookingRoom = document.getElementById('bookingRoom');
    const roomsSection = document.getElementById('rooms'); // Parent for event delegation

    // Open modal when booking button is clicked (using event delegation)
    if (roomsSection) {
        roomsSection.addEventListener('click', function(event) {
            if (event.target.classList.contains('book-btn')) {
                const roomType = event.target.getAttribute('data-room');
                bookingRoom.value = roomType;
                bookingModal.style.display = 'block';
                document.body.style.overflow = 'hidden'; // Prevent scrolling
                // Focus management for accessibility
                const firstFocusableElement = bookingModal.querySelector('input, select, button');
                if (firstFocusableElement) {
                    firstFocusableElement.focus();
                }
            }
        });
    }

    // Close modal when X is clicked
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            bookingModal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Re-enable scrolling
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === bookingModal) {
            bookingModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && bookingModal.style.display === 'block') {
            bookingModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // --- Booking Form Submission ---
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const roomType = document.getElementById('bookingRoom').value;
            const checkin = document.getElementById('checkin').value;
            const checkout = document.getElementById('checkout').value;
            const guests = document.getElementById('guests').value;

            // Validate dates
            if (new Date(checkin) >= new Date(checkout)) {
                alert('Check-out date must be after check-in date.'); // Replace with better UI feedback
                return;
            }

            // Simulate server submission
            // In a real application, you would send this data to a server
            // For demo purposes, we'll just show an alert
            alert(`Thank you for your booking!\n\nRoom: ${roomType}\nCheck-in: ${checkin}\nCheck-out: ${checkout}\nGuests: ${guests}\n\nWe will contact you shortly to confirm your reservation.`);

            // Close modal and reset form
            bookingModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            bookingForm.reset();
        });
    }

    // --- Contact Form Submission ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Simulate server submission
            // In a real application, you would send this data to a server
            // For demo purposes, we'll just show an alert
            alert(`Thank you for your message, ${name}!\n\nWe have received your inquiry and will respond to ${email} within 24 hours.`);

            // Reset form
            contactForm.reset();
        });
    }

    // --- Newsletter Subscription ---
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;

            // Simulate server submission
            // In a real application, you would send this data to a server
            alert(`Thank you for subscribing with ${email}! You'll receive our latest offers and news.`);

            // Reset form
            newsletterForm.reset();
        });
    }

    // --- Date Input Logic ---
    const today = new Date().toISOString().split('T')[0];
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');

    if (checkinInput) {
        checkinInput.min = today;

        // Update checkout min date when checkin changes
        checkinInput.addEventListener('change', function() {
            checkoutInput.min = this.value;
            // Ensure checkout date is not before checkin date if checkin changes
            if (new Date(checkoutInput.value) < new Date(this.value)) {
                checkoutInput.value = this.value;
            }
        });
    }

    if (checkoutInput) {
        checkoutInput.min = today;
    }

    // --- Smooth scrolling for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Add animation on scroll ---
    const animatedElements = document.querySelectorAll('.room-card, .amenity, .gallery-item, .feature');

    function checkScrollAnimation() {
        animatedElements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;

            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }

    // Initialize elements with hidden state
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    // Check scroll on load and scroll (debounced)
    window.addEventListener('load', checkScrollAnimation);
    window.addEventListener('scroll', debounce(checkScrollAnimation, 10));
});