// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    init();
});

// Initialize the application
function init() {
    // Initialize navigation
    initNavigation();
    
    // Initialize image slider
    initImageSlider();
    
    // Load destinations
    loadDestinations();
    
    // Load packages
    loadPackages();
    
    // Initialize testimonial slider
    initTestimonialSlider();
    
    // Initialize search functionality
    initSearch();
    
    // Initialize form submissions
    initForms();
}

// Navigation functionality
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle mobile menu
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // Change navbar style on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
}

// Image slider functionality
function initImageSlider() {
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    
    // Function to show next slide
    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }
    
    // Change slide every 5 seconds
    setInterval(nextSlide, 5000);
}

// Load destinations data
function loadDestinations() {
    const destinations = [
        {
            name: "Bali, Indonesia",
            image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            description: "The Island of Gods with stunning beaches, vibrant culture, and lush landscapes.",
            season: "Best: April-October",
            price: "From $899"
        },
        {
            name: "Santorini, Greece",
            image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            description: "Famous for its dramatic views, stunning sunsets, and white-washed buildings.",
            season: "Best: May-October",
            price: "From $1,299"
        },
        {
            name: "Kyoto, Japan",
            image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            description: "Ancient temples, traditional gardens, and the beautiful cherry blossom season.",
            season: "Best: March-May, October-November",
            price: "From $1,499"
        },
        {
            name: "Paris, France",
            image: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            description: "The City of Light, known for its art, fashion, gastronomy, and culture.",
            season: "Year-round",
            price: "From $1,099"
        },
        {
            name: "New York, USA",
            image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            description: "The city that never sleeps, with iconic landmarks and vibrant energy.",
            season: "Year-round",
            price: "From $1,199"
        },
        {
            name: "Barcelona, Spain",
            image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            description: "Gaudi architecture, beautiful beaches, and vibrant Catalan culture.",
            season: "Best: May-June, September-October",
            price: "From $999"
        }
    ];
    
    const destinationGrid = document.querySelector('.destination-grid');
    
    // Clear any existing content
    destinationGrid.innerHTML = '';
    
    // Create destination cards
    destinations.forEach(destination => {
        const card = document.createElement('div');
        card.className = 'destination-card';
        card.innerHTML = `
            <div class="destination-image" style="background-image: url('${destination.image}')"></div>
            <div class="destination-info">
                <h3>${destination.name}</h3>
                <p>${destination.description}</p>
                <div class="destination-meta">
                    <span>${destination.season}</span>
                    <span>${destination.price}</span>
                </div>
            </div>
        `;
        
        destinationGrid.appendChild(card);
    });
}

// Load packages data
function loadPackages() {
    const packages = [
        {
            name: "Bali Paradise Escape",
            image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            category: "relaxation",
            description: "7 days of luxury in Bali's most beautiful resorts with spa treatments and private tours.",
            duration: "7 Days",
            price: "$1,299"
        },
        {
            name: "Japanese Cultural Journey",
            image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            category: "cultural",
            description: "Explore Tokyo, Kyoto, and Osaka with expert guides and traditional experiences.",
            duration: "10 Days",
            price: "$2,499"
        },
        {
            name: "European Adventure",
            image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            category: "adventure",
            description: "Hike the Alps, cycle through French countryside, and explore historic cities.",
            duration: "14 Days",
            price: "$3,199"
        },
        {
            name: "Greek Island Hopping",
            image: "https://images.unsplash.com/photo-1536152470836-b943b246224c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            category: "relaxation",
            description: "Visit Santorini, Mykonos, and Crete with luxury accommodations and private tours.",
            duration: "10 Days",
            price: "$2,799"
        },
        {
            name: "Costa Rican Rainforest Expedition",
            image: "https://images.unsplash.com/photo-1536700503339-1e4b06520771?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            category: "adventure",
            description: "Zip-line through canopy, wildlife spotting, and beach relaxation on both coasts.",
            duration: "12 Days",
            price: "$2,199"
        },
        {
            name: "Moroccan Cultural Immersion",
            image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            category: "cultural",
            description: "Explore Marrakech, Fez, and the Sahara Desert with local guides and authentic experiences.",
            duration: "9 Days",
            price: "$1,899"
        }
    ];
    
    const packageGrid = document.querySelector('.package-grid');
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    // Function to display packages based on category
    function displayPackages(category = 'all') {
        // Clear existing packages
        packageGrid.innerHTML = '';
        
        // Filter packages based on category
        const filteredPackages = category === 'all' 
            ? packages 
            : packages.filter(pkg => pkg.category === category);
        
        // Create package cards
        filteredPackages.forEach(pkg => {
            const card = document.createElement('div');
            card.className = 'package-card';
            card.innerHTML = `
                <div class="package-image" style="background-image: url('${pkg.image}')"></div>
                <div class="package-info">
                    <span class="package-category">${pkg.category.charAt(0).toUpperCase() + pkg.category.slice(1)}</span>
                    <h3>${pkg.name}</h3>
                    <p>${pkg.description}</p>
                    <div class="package-details">
                        <span class="package-price">${pkg.price}</span>
                        <span class="package-duration">${pkg.duration}</span>
                    </div>
                    <button class="book-btn">Book Now</button>
                </div>
            `;
            
            packageGrid.appendChild(card);
        });
        
        // Add event listeners to book buttons
        document.querySelectorAll('.book-btn').forEach(button => {
            button.addEventListener('click', function() {
                const packageName = this.closest('.package-info').querySelector('h3').textContent;
                alert(`Thank you for your interest in ${packageName}! Our travel experts will contact you shortly.`);
            });
        });
    }
    
    // Initially display all packages
    displayPackages();
    
    // Add event listeners to tab buttons
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Display packages for selected category
            const category = this.getAttribute('data-category');
            displayPackages(category);
        });
    });
}

// Testimonial slider functionality
function initTestimonialSlider() {
    const testimonials = document.querySelectorAll('.testimonial');
    const prevButton = document.getElementById('prev-testimonial');
    const nextButton = document.getElementById('next-testimonial');
    let currentTestimonial = 0;
    
    // Function to show a specific testimonial
    function showTestimonial(index) {
        testimonials.forEach(testimonial => testimonial.classList.remove('active'));
        testimonials[index].classList.add('active');
        currentTestimonial = index;
    }
    
    // Show next testimonial
    nextButton.addEventListener('click', function() {
        let nextIndex = currentTestimonial + 1;
        if (nextIndex >= testimonials.length) nextIndex = 0;
        showTestimonial(nextIndex);
    });
    
    // Show previous testimonial
    prevButton.addEventListener('click', function() {
        let prevIndex = currentTestimonial - 1;
        if (prevIndex < 0) prevIndex = testimonials.length - 1;
        showTestimonial(prevIndex);
    });
    
    // Auto-advance testimonials
    setInterval(() => {
        let nextIndex = currentTestimonial + 1;
        if (nextIndex >= testimonials.length) nextIndex = 0;
        showTestimonial(nextIndex);
    }, 7000);
}

// Search functionality
function initSearch() {
    const searchInput = document.getElementById('destination-search');
    const searchButton = document.getElementById('search-btn');
    
    searchButton.addEventListener('click', function() {
        const searchTerm = searchInput.value.trim();
        if (searchTerm) {
            alert(`Searching for destinations matching: "${searchTerm}"`);
            // In a real application, this would filter destinations
            searchInput.value = '';
        }
    });
    
    // Allow searching with Enter key
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchButton.click();
        }
    });
}

// Form submission handling
function initForms() {
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        alert(`Thank you for subscribing with ${email}! You'll receive our travel inspiration soon.`);
        this.reset();
    });
    
    // Contact form
    const contactForm = document.querySelector('.contact-form');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you within 24 hours.');
        this.reset();
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});