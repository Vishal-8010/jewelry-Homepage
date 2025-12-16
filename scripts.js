// Wait for the page to load completely
document.addEventListener('DOMContentLoaded', function () {

    // ============================================
    // PRODUCT FILTER FUNCTIONALITY
    // ============================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productGrid = document.querySelector('.product-grid');

    // Sample product data for different categories
    const productData = {
        rings: [
            {
                name: 'ELEGANT DIAMOND RING',
                image: 'images/ring.jpg',
                currentPrice: '₹89,904',
                originalPrice: '₹109,904',
                colors: ['gold', 'silver']
            },
            {
                name: 'TWISTED PETAL GOLD RING',
                image: 'images/ring.jpg',
                currentPrice: '₹79,904',
                originalPrice: '₹99,904',
                colors: ['gold', 'silver']
            },
            {
                name: 'CLASSIC SOLITAIRE RING',
                image: 'images/ring.jpg',
                currentPrice: '₹99,904',
                originalPrice: '₹119,904',
                colors: ['gold', 'silver']
            }
        ],
        earrings: [
            {
                name: 'GOLDEN HOOP EARRINGS',
                image: 'images/earrings.jpg',
                currentPrice: '₹45,904',
                originalPrice: '₹65,904',
                colors: ['gold', 'silver']
            },
            {
                name: 'DIAMOND STUD EARRINGS',
                image: 'images/earrings.jpg',
                currentPrice: '₹55,904',
                originalPrice: '₹75,904',
                colors: ['gold', 'silver']
            },
            {
                name: 'PEARL DROP EARRINGS',
                image: 'images/earrings.jpg',
                currentPrice: '₹35,904',
                originalPrice: '₹55,904',
                colors: ['gold', 'silver']
            }
        ],
        pendants: [
            {
                name: 'HEART PENDANT NECKLACE',
                image: 'images/necklace.jpg',
                currentPrice: '₹65,904',
                originalPrice: '₹85,904',
                colors: ['gold', 'silver']
            },
            {
                name: 'DIAMOND PENDANT',
                image: 'images/necklace.jpg',
                currentPrice: '₹75,904',
                originalPrice: '₹95,904',
                colors: ['gold', 'silver']
            },
            {
                name: 'INFINITY PENDANT',
                image: 'images/necklace.jpg',
                currentPrice: '₹55,904',
                originalPrice: '₹75,904',
                colors: ['gold', 'silver']
            }
        ],
        bracelets: [
            {
                name: 'TWISTED PETAL GOLD BRACELET',
                image: 'images/bracelete.jpg',
                currentPrice: '₹79,904',
                originalPrice: '₹99,904',
                colors: ['gold', 'silver']
            },
            {
                name: 'DIAMOND TENNIS BRACELET',
                image: 'images/bracelete.jpg',
                currentPrice: '₹89,904',
                originalPrice: '₹109,904',
                colors: ['gold', 'silver']
            },
            {
                name: 'CHARM BRACELET',
                image: 'images/bracelete.jpg',
                currentPrice: '₹69,904',
                originalPrice: '₹89,904',
                colors: ['gold', 'silver']
            }
        ],
        bangles: [
            {
                name: 'GOLD KADA BANGLE',
                image: 'images/bangles.jpg',
                currentPrice: '₹95,904',
                originalPrice: '₹115,904',
                colors: ['gold', 'silver']
            },
            {
                name: 'DESIGNER BANGLE SET',
                image: 'images/bangles.jpg',
                currentPrice: '₹85,904',
                originalPrice: '₹105,904',
                colors: ['gold', 'silver']
            },
            {
                name: 'TRADITIONAL BANGLE',
                image: 'images/bangles.jpg',
                currentPrice: '₹75,904',
                originalPrice: '₹95,904',
                colors: ['gold', 'silver']
            }
        ]
    };

    // Function to create product card HTML
    function createProductCard(product) {
        return `
            <div class="product-card fade-in">
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}" class="product-img" />
                </div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">
                    <span class="current-price">${product.currentPrice}</span>
                    <span class="original-price">${product.originalPrice}</span>
                </div>
                <div class="color-options">
                    ${product.colors.map((color, index) =>
            `<span class="color-swatch ${color}${index === 0 ? '-active' : ''}"></span>`
        ).join('')}
                </div>
            </div>
        `;
    }

    // Function to update products based on category
    function updateProducts(category) {
        const products = productData[category];

        if (!products) return;

        // Add fade-out animation
        productGrid.style.opacity = '0';
        productGrid.style.transform = 'translateY(20px)';

        setTimeout(() => {
            // Clear existing products
            productGrid.innerHTML = '';

            // Add new products
            products.forEach(product => {
                productGrid.innerHTML += createProductCard(product);
            });

            // Fade in animation
            setTimeout(() => {
                productGrid.style.opacity = '1';
                productGrid.style.transform = 'translateY(0)';
            }, 50);
        }, 300);
    }

    // Add click event to filter buttons
    filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons
            filterBtns.forEach(function (b) {
                b.classList.remove('active');
            });

            // Add active class to clicked button
            this.classList.add('active');

            // Get the category from button text
            const category = this.textContent.toLowerCase().trim();

            // Update products
            updateProducts(category);

            // Show notification
            showNotification(`Showing ${this.textContent}`);
        });
    });

    // Add transition styles to product grid
    if (productGrid) {
        productGrid.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    }

    // ============================================
    // MOBILE MENU TOGGLE
    // ============================================
    const mobileMenuBtn = document.querySelector('.mobile-menu-toggle');
    const secondaryNav = document.querySelector('.secondary-nav');

    if (mobileMenuBtn && secondaryNav) {
        mobileMenuBtn.addEventListener('click', function () {
            secondaryNav.classList.toggle('active');

            const icon = this.querySelector('i');
            if (secondaryNav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', function (event) {
            if (!mobileMenuBtn.contains(event.target) && !secondaryNav.contains(event.target)) {
                secondaryNav.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    }

    // ============================================
    // SEARCH FUNCTIONALITY
    // ============================================
    const searchInput = document.querySelector('.search-box input');
    const searchBtn = document.querySelector('.search-box button');

    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', function () {
            const searchTerm = searchInput.value.trim();
            if (searchTerm) {
                showNotification('Searching for: ' + searchTerm);
                // In a real website, you would send this to a search page
                // window.location.href = 'search.html?q=' + searchTerm;
            }
        });

        // Search when pressing Enter
        searchInput.addEventListener('keypress', function (event) {
            if (event.key === 'Enter') {
                searchBtn.click();
            }
        });
    }

    // ============================================
    // COLOR SWATCH SELECTION
    // ============================================
    document.addEventListener('click', function (event) {
        if (event.target.classList.contains('color-swatch')) {
            const colorOptions = event.target.parentElement;
            const swatches = colorOptions.querySelectorAll('.color-swatch');

            // Remove active classes from all swatches
            swatches.forEach(swatch => {
                swatch.classList.remove('gold-active', 'silver-active');
            });

            // Add active class to clicked swatch
            if (event.target.classList.contains('gold')) {
                event.target.classList.add('gold-active');
            } else if (event.target.classList.contains('silver')) {
                event.target.classList.add('silver-active');
            }
        }
    });

    // ============================================
    // SCROLL TO TOP BUTTON
    // ============================================
    // Create scroll to top button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background-color: var(--color-dark-green);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        z-index: 1000;
        transition: all 0.3s ease;
        box-shadow: 0 4px 10px rgba(0,0,0,0.2);
    `;
    document.body.appendChild(scrollTopBtn);

    // Show/hide button based on scroll position
    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.display = 'flex';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });

    // Scroll to top when clicked
    scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ============================================
    // SMOOTH SCROLLING FOR ANCHOR LINKS
    // ============================================
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {
            const href = this.getAttribute('href');

            // Only smooth scroll if it's a valid anchor
            if (href !== '#' && document.querySelector(href)) {
                event.preventDefault();
                const target = document.querySelector(href);

                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ============================================
    // HEADER SCROLL EFFECT
    // ============================================
    const header = document.querySelector('.main-header');

    if (header) {
        window.addEventListener('scroll', function () {
            const currentScroll = window.pageYOffset;

            // Add shadow when scrolling down
            if (currentScroll > 50) {
                header.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
            } else {
                header.style.boxShadow = 'none';
            }
        });
    }

    // ============================================
    // TESTIMONIALS SLIDER
    // ============================================
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    let currentTestimonial = 0;

    if (testimonialCards.length > 0) {
        // Auto-rotate testimonials every 5 seconds
        function rotateTestimonials() {
            testimonialCards.forEach(function (card, index) {
                if (index === currentTestimonial) {
                    card.style.transform = 'scale(1.05)';
                    card.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
                } else {
                    card.style.transform = 'scale(1)';
                    card.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                }
            });

            currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        }

        // Start rotation
        setInterval(rotateTestimonials, 5000);
    }

    // ============================================
    // ANIMATION ON SCROLL
    // ============================================
    function animateOnScroll() {
        const elements = document.querySelectorAll('.product-card, .gift-card, .testimonial-card, .category-item-card, .offer-card');

        elements.forEach(function (element) {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            // If element is in viewport
            if (elementTop < windowHeight - 100) {
                element.classList.add('fade-in');
            }
        });
    }

    // Run on scroll
    window.addEventListener('scroll', animateOnScroll);

    // Run once on page load
    animateOnScroll();

    // ============================================
    // HEADER ICONS INTERACTIONS
    // ============================================
    const headerIcons = document.querySelectorAll('.header-icons i');

    headerIcons.forEach(function (icon) {
        icon.addEventListener('click', function () {
            if (this.classList.contains('fa-heart')) {
                showNotification('Wishlist feature coming soon!');
            } else if (this.classList.contains('fa-user')) {
                showNotification('Please login to continue');
            } else if (this.classList.contains('fa-shopping-bag')) {
                showNotification('Opening cart...');
                // In a real website, this would open the cart page
                // window.location.href = 'cart.html';
            }
        });
    });

    // ============================================
    // READ MORE REVIEWS BUTTON
    // ============================================
    const readMoreBtn = document.querySelector('.read-more-btn button');

    if (readMoreBtn) {
        readMoreBtn.addEventListener('click', function () {
            showNotification('Loading more reviews...');
            // In a real website, this would load more testimonials
        });
    }

    // ============================================
    // SOCIAL LINKS
    // ============================================
    const socialIcons = document.querySelectorAll('.social-icons i');

    socialIcons.forEach(function (icon) {
        icon.addEventListener('click', function () {
            if (this.classList.contains('fa-facebook-f')) {
                showNotification('Opening Facebook page...');
                // window.open('https://facebook.com/kilangi', '_blank');
            } else if (this.classList.contains('fa-instagram')) {
                showNotification('Opening Instagram page...');
                // window.open('https://instagram.com/kilangi', '_blank');
            }
        });
    });

    // ============================================
    // FOOTER LINKS
    // ============================================
    const footerLinks = document.querySelectorAll('.footer-column a');

    footerLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            const linkText = this.textContent;
            showNotification('Navigating to: ' + linkText);
            // In a real website, these would navigate to actual pages
        });
    });

    // ============================================
    // NAVIGATION LINKS
    // ============================================
    const navLinks = document.querySelectorAll('.secondary-nav a');

    navLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {
            event.preventDefault();

            // Close mobile menu if open
            if (secondaryNav && secondaryNav.classList.contains('active')) {
                secondaryNav.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }

            const linkText = this.textContent;
            showNotification('Navigating to: ' + linkText);
            // In a real website, these would navigate to actual pages
        });
    });

    // ============================================
    // IMAGE LAZY LOADING EFFECT
    // ============================================
    const images = document.querySelectorAll('img');

    images.forEach(function (img) {
        img.addEventListener('load', function () {
            this.style.opacity = '0';
            this.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                this.style.opacity = '1';
            }, 100);
        });
    });

    // ============================================
    // NOTIFICATION SYSTEM
    // ============================================
    function showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;

        // Style the notification
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.backgroundColor = 'var(--color-dark-green)';
        notification.style.color = 'white';
        notification.style.padding = '15px 25px';
        notification.style.borderRadius = '8px';
        notification.style.boxShadow = '0 5px 15px rgba(0,0,0,0.3)';
        notification.style.zIndex = '10000';
        notification.style.animation = 'slideIn 0.3s ease';
        notification.style.fontWeight = '500';

        // Add to page
        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(function () {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(function () {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Add notification and animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }

        .fade-in {
            animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .silver-active {
            border: 2px solid var(--color-dark-green) !important;
        }

        .scroll-top-btn:hover {
            transform: scale(1.1);
            background-color: #1e3d30;
        }
    `;
    document.head.appendChild(style);

    // ============================================
    // CONSOLE MESSAGE
    // ============================================
    console.log('%c Welcome to Kilangi Jewellery! ', 'background: #d4af37; color: #fff; font-size: 20px; padding: 10px;');
    console.log('%c This website is created for educational purposes ', 'font-size: 14px; color: #666;');

    // ============================================
    // PAGE LOAD ANIMATION
    // ============================================
    window.addEventListener('load', function () {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        setTimeout(function () {
            document.body.style.opacity = '1';
        }, 100);
    });

});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Format price with commas
function formatPrice(price) {
    return '₹' + price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Calculate discount percentage
function calculateDiscount(originalPrice, currentPrice) {
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}