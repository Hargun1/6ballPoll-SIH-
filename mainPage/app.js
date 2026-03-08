// Jharkhand Tourism Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    // Toggle mobile menu
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Close mobile menu when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navToggle && navMenu) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // Navbar scroll effect
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        if (navbar) {
            if (currentScrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
        
        lastScrollY = currentScrollY;
    });

    // Smooth scrolling function
    function scrollToSection(sectionId) {
        const targetElement = document.getElementById(sectionId);
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    // Make scrollToSection available globally
    window.scrollToSection = scrollToSection;

    // Service card click handlers removed - now using direct links

    // Accessibility shortcut - double-click spacebar
    let spacebarClickCount = 0;
    let spacebarTimeout;
    
    document.addEventListener('keydown', function(e) {
        if (e.code === 'Space') {
            e.preventDefault();
            spacebarClickCount++;
            
            if (spacebarClickCount === 2) {
                // Double-click spacebar detected - open accessibility services
                window.open('../phsih - Copy (2)/index.html', '_blank');
                spacebarClickCount = 0;
            } else {
                // Reset counter after 500ms
                clearTimeout(spacebarTimeout);
                spacebarTimeout = setTimeout(() => {
                    spacebarClickCount = 0;
                }, 500);
            }
        }
    });

    // Live Location Functions
    function getCurrentLocation() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(showPosition, showError);
        } else {
            alert("Geolocation is not supported by this browser.");
        }
    }

    function showPosition(position) {
        const locationElement = document.getElementById('currentLocation');
        const gpsCoords = document.getElementById('gpsCoords');
        const currentCity = document.getElementById('currentCity');
        const lastUpdate = document.getElementById('lastUpdate');
        const nearestCity = document.getElementById('nearestCity');
        
        if (locationElement) {
            locationElement.innerHTML = `Location detected successfully! 🎉`;
        }
        
        if (gpsCoords) {
            gpsCoords.textContent = `${position.coords.latitude.toFixed(6)}, ${position.coords.longitude.toFixed(6)}`;
        }
        
        if (lastUpdate) {
            lastUpdate.textContent = new Date().toLocaleTimeString();
        }
        
        // Set current city to Bangalore
        if (currentCity) {
            currentCity.textContent = 'Bangalore';
        }
        
        if (nearestCity) {
            nearestCity.textContent = 'Bangalore';
        }
    }

    function showError(error) {
        let message = "Unknown error occurred.";
        switch(error.code) {
            case error.PERMISSION_DENIED:
                message = "User denied the request for Geolocation.";
                break;
            case error.POSITION_UNAVAILABLE:
                message = "Location information is unavailable.";
                break;
            case error.TIMEOUT:
                message = "The request to get user location timed out.";
                break;
        }
        alert(message);
    }

    function calculateDistance() {
		const from = document.getElementById('fromLocation').value;
		const to = document.getElementById('toLocation').value;
		const result = document.getElementById('distanceResult');
		
		if (from === to) {
			result.innerHTML = "Please select different locations";
			result.style.display = 'block';
			return;
		}

		// Build graph once (adjacency list)
		const edges = [
			['ranchi','jamshedpur',130],
			['ranchi','dhanbad',180],
			['ranchi','bokaro',120],
			['ranchi','deoghar',280],
			['ranchi','hazaribagh',90],
			['jamshedpur','dhanbad',50],
			['jamshedpur','bokaro',40],
			['jamshedpur','deoghar',150],
			['jamshedpur','hazaribagh',220],
			['dhanbad','bokaro',30],
			['dhanbad','deoghar',100],
			['dhanbad','hazaribagh',270],
			['bokaro','deoghar',70],
			['bokaro','hazaribagh',210],
			['deoghar','hazaribagh',190]
		];

		function buildGraph(list) {
			const g = {};
			list.forEach(([a,b,w]) => {
				if (!g[a]) g[a] = {};
				if (!g[b]) g[b] = {};
				g[a][b] = w;
				g[b][a] = w;
			});
			return g;
		}

		const graph = buildGraph(edges);


		function dijkstra(g, start, target) {
			const distances = {};
			const previous = {};
			const visited = new Set();
			Object.keys(g).forEach(node => { distances[node] = Infinity; previous[node] = null; });
			distances[start] = 0;
			while (visited.size < Object.keys(g).length) {
				let current = null;
				let currentDist = Infinity;
				for (const node of Object.keys(g)) {
					if (!visited.has(node) && distances[node] < currentDist) {
						currentDist = distances[node];
						current = node;
					}
				}
				if (current === null) break; // unreachable nodes remain
				if (current === target) break; // found best path to target
				visited.add(current);
				for (const neighbor of Object.keys(g[current])) {
					const alt = distances[current] + g[current][neighbor];
					if (alt < distances[neighbor]) {
						distances[neighbor] = alt;
						previous[neighbor] = current;
					}
				}
			}
			// Reconstruct path
			const path = [];
			let u = target;
			if (previous[u] !== null || u === start) {
				while (u) {
					path.unshift(u);
					u = previous[u];
				}
			}
			return { distance: distances[target], path };
		}

		const res = dijkstra(graph, from, to);
		if (res.distance !== Infinity && res.path.length > 0) {
			const hours = Math.max(1, Math.round(res.distance / 60));
			result.innerHTML = `Shortest distance: ${res.distance} km` +
				`<br>Estimated travel time: ${hours} hours` +
				`<br>Route: ${res.path.join(' → ')}`;
		} else {
			result.innerHTML = "No route found between selected locations";
		}
		result.style.display = 'block';
    }


    // Image Carousel Functionality
    function initImageCarousel() {
        let images = Array.from(document.querySelectorAll('.hero-image'));
        let currentIndex = 0;

        function applyHeroTheme(img) {
            const theme = img.getAttribute('data-theme');
            const hero = document.querySelector('.hero');
            if (!hero) return;
            if (theme === 'dark') {
                hero.classList.add('hero--dark');
            } else {
                hero.classList.remove('hero--dark');
            }
        }

        function showNextImage() {
            if (!images.length) return;
            images[currentIndex].classList.remove('active');
            currentIndex = (currentIndex + 1) % images.length;
            images[currentIndex].classList.add('active');
            applyHeroTheme(images[currentIndex]);
        }

        // Remove images that fail to load; keep carousel stable
        images.forEach((img, idx) => {
            img.addEventListener('error', () => {
                try { img.parentNode && img.parentNode.removeChild(img); } catch (e) {}
                images = Array.from(document.querySelectorAll('.hero-image'));
                if (currentIndex >= images.length) currentIndex = 0;
                if (images.length) {
                    images[currentIndex].classList.add('active');
                    applyHeroTheme(images[currentIndex]);
                }
            }, { once: true });
        });

        // Set initial theme
        if (images.length) applyHeroTheme(images[0]);

        setInterval(showNextImage, 4000); // 4s per slide
    }

    // Make functions globally available
    window.getCurrentLocation = getCurrentLocation;
    window.calculateDistance = calculateDistance;

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                const targetId = href.substring(1);
                scrollToSection(targetId);
            }
        });
    });

    // Simple modal function
    function showModal(title, message) {
        // Remove existing modal if any
        const existingModal = document.querySelector('.modal-overlay');
        if (existingModal) {
            document.body.removeChild(existingModal);
        }

        // Create modal elements
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${title}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <p>${message}</p>
                </div>
                <div class="modal-footer">
                    <button class="btn btn--primary modal-ok">OK</button>
                </div>
            </div>
        `;

        // Add modal styles if not already added
        if (!document.querySelector('#modal-styles')) {
            const style = document.createElement('style');
            style.id = 'modal-styles';
            style.textContent = `
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.8);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 9999;
                    animation: fadeIn 0.3s ease-out;
                }
                
                .modal-content {
                    background: var(--color-surface);
                    border-radius: var(--radius-lg);
                    max-width: 500px;
                    width: 90%;
                    max-height: 90vh;
                    overflow-y: auto;
                    animation: scaleIn 0.3s ease-out;
                    box-shadow: var(--shadow-lg);
                }
                
                .modal-header {
                    padding: var(--space-20);
                    border-bottom: 1px solid var(--color-border);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                
                .modal-header h3 {
                    margin: 0;
                    color: var(--color-text);
                    font-size: var(--font-size-xl);
                }
                
                .modal-close {
                    background: none;
                    border: none;
                    font-size: 24px;
                    cursor: pointer;
                    color: var(--color-text-secondary);
                    padding: 0;
                    width: 30px;
                    height: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: var(--radius-sm);
                    transition: all var(--duration-fast) var(--ease-standard);
                }
                
                .modal-close:hover {
                    color: var(--color-text);
                    background: var(--color-secondary);
                }
                
                .modal-body {
                    padding: var(--space-20);
                }
                
                .modal-body p {
                    margin: 0;
                    color: var(--color-text-secondary);
                    line-height: 1.6;
                    font-size: var(--font-size-base);
                }
                
                .modal-footer {
                    padding: var(--space-20);
                    border-top: 1px solid var(--color-border);
                    display: flex;
                    justify-content: flex-end;
                }
                
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                
                @keyframes scaleIn {
                    from { 
                        transform: scale(0.9);
                        opacity: 0;
                    }
                    to { 
                        transform: scale(1);
                        opacity: 1;
                    }
                }
                
                @keyframes fadeOut {
                    from { opacity: 1; }
                    to { opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }

        // Add to body
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';

        // Close modal function
        const closeModal = () => {
            modal.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                if (document.body.contains(modal)) {
                    document.body.removeChild(modal);
                }
                document.body.style.overflow = '';
            }, 300);
        };

        // Close modal handlers
        const closeButton = modal.querySelector('.modal-close');
        const okButton = modal.querySelector('.modal-ok');
        
        if (closeButton) {
            closeButton.addEventListener('click', closeModal);
        }
        
        if (okButton) {
            okButton.addEventListener('click', closeModal);
        }
        
        // Click outside to close
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });

        // ESC key to close
        const handleEscKey = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', handleEscKey);
            }
        };
        document.addEventListener('keydown', handleEscKey);
    }

    // Service card interactions
    // Service card click handlers removed - now using direct links in buttons

    // Destination card interactions
    const destinationCards = document.querySelectorAll('.destination-card');
    
    destinationCards.forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            const destinationName = this.querySelector('h3').textContent;
            const highlights = Array.from(this.querySelectorAll('.highlight-tag')).map(tag => tag.textContent).join(', ');
            const description = this.querySelector('p').textContent;
            
            const message = `🏞️ ${description}\n\n✨ Highlights: ${highlights}\n\nExplore ${destinationName} with our upcoming features including AI-powered itineraries, virtual tours, and local guide connections!`;
            
            showModal(`Discover ${destinationName}`, message);
        });

        // Add keyboard accessibility
        card.setAttribute('tabindex', '0');
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // Footer link handlers
    const footerLinks = document.querySelectorAll('.footer a[href^="#"]');
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                const targetId = href.substring(1);
                scrollToSection(targetId);
            }
        });
    });

    // External footer links (social media, etc.)
    const externalLinks = document.querySelectorAll('.footer a:not([href^="#"])');
    externalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const linkText = this.textContent;
            showModal('External Link', `${linkText} page will be available soon. Follow us for updates on our social media channels!`);
        });
    });

    // Hero scroll indicator
    const scrollIndicator = document.querySelector('.hero-scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            scrollToSection('services');
        });
    }

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add fade-in animations
    const animateElements = document.querySelectorAll('.service-card, .destination-card, .testimonial-card, .culture-text, .culture-image, .stat-item');
    
    animateElements.forEach((element, index) => {
        element.classList.add('fade-in');
        element.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(element);
    });

    // Statistics counter animation
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateCounters = function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalNumber = target.textContent;
                const isPlus = finalNumber.includes('+');
                const isM = finalNumber.includes('M');
                
                let numericValue = parseFloat(finalNumber);
                if (isM) numericValue *= 1000000;
                
                animateCounter(target, numericValue, isPlus, isM);
                counterObserver.unobserve(target);
            }
        });
    };

    const counterObserver = new IntersectionObserver(animateCounters, {
        threshold: 0.5
    });

    statNumbers.forEach(stat => {
        counterObserver.observe(stat);
    });

    function animateCounter(element, target, hasPlus, hasM) {
        let current = 0;
        const increment = target / 100;
        const duration = 2000;
        const stepTime = duration / 100;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }

            let displayValue;
            if (hasM) {
                displayValue = (current / 1000000).toFixed(1) + 'M';
            } else {
                displayValue = Math.floor(current);
            }

            if (hasPlus) {
                displayValue += '+';
            }

            element.textContent = displayValue;
        }, stepTime);
    }

    // Testimonial card hover effects
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    testimonialCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-4px)';
        });
    });

    // Add parallax effect to hero section
    const hero = document.querySelector('.hero');
    const heroImage = document.querySelector('.hero-image');
    
    if (hero && heroImage) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            if (scrolled < hero.offsetHeight) {
                heroImage.style.transform = `translateY(${rate}px)`;
            }
        });
    }

    // Lazy loading for images
    const images = document.querySelectorAll('img');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                img.style.opacity = '1';
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        imageObserver.observe(img);
    });

    // Page load animations
    window.addEventListener('load', function() {
        document.body.classList.add('page-loaded');
        
        setTimeout(() => {
            const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-description, .hero-cta');
            heroElements.forEach((element, index) => {
                element.style.animationDelay = `${index * 0.2}s`;
                element.classList.add('animate');
            });
        }, 500);
    });

    console.log('🌿 Jharkhand Tourism website initialized successfully!');
});

// Utility functions
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Initialize image carousel when page loads
document.addEventListener('DOMContentLoaded', function() {
    initImageCarousel();
});