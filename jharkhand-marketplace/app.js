// Marketplace Data
const marketplaceData = {
  "handicrafts": [
    {
      "id": 1,
      "name": "Traditional Dokra Horse",
      "category": "Dokra Art",
      "price": 1200,
      "artisan": "Ram Bahadur",
      "location": "Khunti",
      "rating": 4.8,
      "reviews": 23,
      "image": "dokra-horse.jpg",
      "description": "Handcrafted bronze horse using ancient lost-wax technique",
      "verified": true
    },
    {
      "id": 2,
      "name": "Bamboo Basket Set",
      "category": "Bamboo Crafts",
      "price": 850,
      "artisan": "Sita Devi",
      "location": "Ranchi",
      "rating": 4.6,
      "reviews": 18,
      "image": "bamboo-basket.jpg",
      "description": "Set of 3 traditional bamboo storage baskets",
      "verified": true
    },
    {
      "id": 3,
      "name": "Tribal Saree",
      "category": "Traditional Textiles",
      "price": 2500,
      "artisan": "Maya Kumari",
      "location": "Dumka",
      "rating": 4.9,
      "reviews": 31,
      "image": "tribal-saree.jpg",
      "description": "Handwoven cotton saree with traditional tribal motifs",
      "verified": true
    },
    {
      "id": 4,
      "name": "Stone Carved Elephant",
      "category": "Stone Carvings",
      "price": 1800,
      "artisan": "Govind Mahto",
      "location": "Ranchi",
      "rating": 4.7,
      "reviews": 15,
      "image": "stone-elephant.jpg",
      "description": "Intricately carved stone elephant with tribal patterns",
      "verified": true
    },
    {
      "id": 5,
      "name": "Tribal Jewelry Set",
      "category": "Tribal Jewelry",
      "price": 3200,
      "artisan": "Sunita Munda",
      "location": "Khunti",
      "rating": 4.9,
      "reviews": 27,
      "image": "tribal-jewelry.jpg",
      "description": "Traditional silver jewelry with authentic tribal designs",
      "verified": true
    },
    {
      "id": 6,
      "name": "Clay Pottery Set",
      "category": "Pottery",
      "price": 600,
      "artisan": "Rajesh Kumar",
      "location": "Dumka",
      "rating": 4.4,
      "reviews": 12,
      "image": "clay-pottery.jpg",
      "description": "Handmade clay pots with traditional firing techniques",
      "verified": true
    }
  ],
  "homestays": [
    {
      "id": 1,
      "name": "Tribal Heritage Home",
      "host": "Suresh & Kamala Family",
      "location": "Netarhat",
      "price": 1500,
      "rating": 4.7,
      "reviews": 42,
      "image": "heritage-home.jpg",
      "amenities": ["Traditional Meals", "Cultural Activities", "Nature Walks", "Bonfire"],
      "description": "Experience authentic tribal lifestyle with panoramic hill views",
      "verified": true
    },
    {
      "id": 2,
      "name": "Forest Edge Cottage",
      "host": "Ravi Kumar Family",
      "location": "Betla",
      "price": 2000,
      "rating": 4.5,
      "reviews": 28,
      "image": "forest-cottage.jpg",
      "amenities": ["Wildlife Tours", "Organic Garden", "Yoga Sessions", "Local Cuisine"],
      "description": "Eco-friendly cottage near Betla National Park",
      "verified": true
    },
    {
      "id": 3,
      "name": "Mountain View Lodge",
      "host": "Anita & Rakesh Family",
      "location": "Ranchi",
      "price": 1200,
      "rating": 4.6,
      "reviews": 35,
      "image": "mountain-lodge.jpg",
      "amenities": ["City Tours", "Traditional Cooking", "Cultural Shows", "WiFi"],
      "description": "Modern comfort with traditional hospitality in the heart of Ranchi",
      "verified": true
    }
  ],
  "events": [
    {
      "id": 1,
      "name": "Sarhul Festival Celebration",
      "type": "Cultural Festival",
      "date": "2025-03-15",
      "time": "10:00 AM",
      "location": "Ranchi",
      "price": 0,
      "image": "sarhul-festival.jpg",
      "description": "Traditional spring festival celebrating nature and harvest",
      "capacity": 500,
      "registered": 234
    },
    {
      "id": 2,
      "name": "Dokra Art Workshop",
      "type": "Cultural Workshop",
      "date": "2025-09-20",
      "time": "2:00 PM",
      "location": "Khunti",
      "price": 800,
      "image": "dokra-workshop.jpg",
      "description": "Learn ancient bronze casting technique from master artisans",
      "capacity": 20,
      "registered": 12
    },
    {
      "id": 3,
      "name": "Tribal Dance Festival",
      "type": "Music & Dance",
      "date": "2025-12-10",
      "time": "6:00 PM",
      "location": "Dumka",
      "price": 300,
      "image": "tribal-dance.jpg",
      "description": "Experience authentic tribal dance forms and music",
      "capacity": 200,
      "registered": 89
    },
    {
      "id": 4,
      "name": "Harvest Ceremony",
      "type": "Traditional Ceremony",
      "date": "2025-11-25",
      "time": "9:00 AM",
      "location": "Netarhat",
      "price": 150,
      "image": "harvest-ceremony.jpg",
      "description": "Participate in traditional harvest rituals and celebrations",
      "capacity": 100,
      "registered": 45
    }
  ]
};

// Image file mapping (data image name -> actual uploaded file)
const imageFileMap = {
  // Handicrafts
  'dokra-horse.jpg': 'Dokra Art (Bronze Horses).png',
  'bamboo-basket.jpg': 'Bamboo Crafts.png',
  'tribal-saree.jpg': 'Traditional Textiles.png',
  'stone-elephant.jpg': 'Stone Carvings.png',
  'tribal-jewelry.jpg': 'Tribal Jewelry.png',
  'clay-pottery.jpg': 'Pottery.png',
  // Homestays
  'heritage-home.jpg': 'Traditional mud house.png',
  'forest-cottage.jpg': 'Traditional tribal-style eco cottages.png',
  'mountain-lodge.jpg': 'ChatGPT Image Sep 5, 2025, 09_26_57 PM.png',
  // Events
  'sarhul-festival.jpg': 'Sarhul Festival.png',
  'dokra-workshop.jpg': 'Dokra Art (Bronze Horses).png',
  'tribal-dance.jpg': 'Tribal Dance & Performances.png',
  'harvest-ceremony.jpg': 'A colorful traditional mask and headdress worn during the Sarhul tribal festival in Jharkhand,.png'
};

function resolveImage(src) {
  return imageFileMap[src] || src;
}

// Global variables
let cart = [];
let currentSection = 'home';
let filteredData = { ...marketplaceData };
let paymentsConfig = { baseUrl: 'http://localhost:5055', publicKey: '', merchant: null };

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupNavigation();
    setupSearch();
    setupFilters();
    setupCart();
    setupPayments();
    setupPriceRanges();
    setupCategoryCards();
    loadSection('home');
    renderHandicrafts();
    renderHomestays();
    renderEvents();
    bootstrapPaymentsConfig();
}

// Navigation Setup
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link[data-section]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            loadSection(section);
        });
    });
}

function setupCategoryCards() {
    const categoryCards = document.querySelectorAll('.category-card[data-section]');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', (e) => {
            const section = card.getAttribute('data-section');
            loadSection(section);
        });
    });
    
    // Also setup the buttons inside category cards
    const categoryButtons = document.querySelectorAll('.category-card .btn');
    categoryButtons.forEach((button, index) => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const sections = ['handicrafts', 'homestays', 'events'];
            if (sections[index]) {
                loadSection(sections[index]);
            }
        });
    });
}

function loadSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionName;
        
        // Scroll to top of new section
        targetSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    const activeNavLink = document.querySelector(`.nav-link[data-section="${sectionName}"]`);
    if (activeNavLink) {
        activeNavLink.classList.add('active');
    }
}

// Search Setup
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();
        
        if (query === '') {
            filteredData = { ...marketplaceData };
        } else {
            filteredData = {
                handicrafts: marketplaceData.handicrafts.filter(item => 
                    item.name.toLowerCase().includes(query) ||
                    item.category.toLowerCase().includes(query) ||
                    item.artisan.toLowerCase().includes(query) ||
                    item.description.toLowerCase().includes(query)
                ),
                homestays: marketplaceData.homestays.filter(item =>
                    item.name.toLowerCase().includes(query) ||
                    item.host.toLowerCase().includes(query) ||
                    item.location.toLowerCase().includes(query) ||
                    item.description.toLowerCase().includes(query)
                ),
                events: marketplaceData.events.filter(item =>
                    item.name.toLowerCase().includes(query) ||
                    item.type.toLowerCase().includes(query) ||
                    item.location.toLowerCase().includes(query) ||
                    item.description.toLowerCase().includes(query)
                )
            };
        }
        
        renderHandicrafts();
        renderHomestays();
        renderEvents();
        
        // Show notification with results
        const totalResults = filteredData.handicrafts.length + 
                           filteredData.homestays.length + 
                           filteredData.events.length;
        showNotification(`Found ${totalResults} results for "${query}"`);
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

// Filter Setup
function setupFilters() {
    // Handicrafts filters
    const craftCategory = document.getElementById('craftCategory');
    const craftSort = document.getElementById('craftSort');
    
    if (craftCategory) craftCategory.addEventListener('change', applyHandicraftFilters);
    if (craftSort) craftSort.addEventListener('change', applyHandicraftFilters);
    
    // Homestay filters
    const homestayLocation = document.getElementById('homestayLocation');
    const homestaySort = document.getElementById('homestaySort');
    
    if (homestayLocation) homestayLocation.addEventListener('change', applyHomestayFilters);
    if (homestaySort) homestaySort.addEventListener('change', applyHomestayFilters);
    
    // Event filters
    const eventType = document.getElementById('eventType');
    const eventLocation = document.getElementById('eventLocation');
    const eventDate = document.getElementById('eventDate');
    
    if (eventType) eventType.addEventListener('change', applyEventFilters);
    if (eventLocation) eventLocation.addEventListener('change', applyEventFilters);
    if (eventDate) eventDate.addEventListener('change', applyEventFilters);
}

function applyHandicraftFilters() {
    const categoryEl = document.getElementById('craftCategory');
    const sortEl = document.getElementById('craftSort');
    const priceRangeEl = document.getElementById('priceRange');
    
    const category = categoryEl ? categoryEl.value : '';
    const sort = sortEl ? sortEl.value : 'popularity';
    const maxPrice = priceRangeEl ? parseInt(priceRangeEl.value) : 5000;
    
    let filtered = [...filteredData.handicrafts];
    
    // Apply category filter
    if (category) {
        filtered = filtered.filter(item => item.category === category);
    }
    
    // Apply price filter
    filtered = filtered.filter(item => item.price <= maxPrice);
    
    // Apply sorting
    switch (sort) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            filtered.sort((a, b) => b.id - a.id);
            break;
        default: // popularity
            filtered.sort((a, b) => b.reviews - a.reviews);
    }
    
    renderHandicrafts(filtered);
}

function applyHomestayFilters() {
    const locationEl = document.getElementById('homestayLocation');
    const sortEl = document.getElementById('homestaySort');
    const priceRangeEl = document.getElementById('homestayPriceRange');
    
    const location = locationEl ? locationEl.value : '';
    const sort = sortEl ? sortEl.value : 'rating';
    const maxPrice = priceRangeEl ? parseInt(priceRangeEl.value) : 5000;
    
    let filtered = [...filteredData.homestays];
    
    // Apply location filter
    if (location) {
        filtered = filtered.filter(item => item.location === location);
    }
    
    // Apply price filter
    filtered = filtered.filter(item => item.price <= maxPrice);
    
    // Apply sorting
    switch (sort) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'reviews':
            filtered.sort((a, b) => b.reviews - a.reviews);
            break;
        default: // rating
            filtered.sort((a, b) => b.rating - a.rating);
    }
    
    renderHomestays(filtered);
}

function applyEventFilters() {
    const typeEl = document.getElementById('eventType');
    const locationEl = document.getElementById('eventLocation');
    const dateEl = document.getElementById('eventDate');
    
    const type = typeEl ? typeEl.value : '';
    const location = locationEl ? locationEl.value : '';
    const date = dateEl ? dateEl.value : '';
    
    let filtered = [...filteredData.events];
    
    // Apply type filter
    if (type) {
        filtered = filtered.filter(item => item.type === type);
    }
    
    // Apply location filter
    if (location) {
        filtered = filtered.filter(item => item.location === location);
    }
    
    // Apply date filter
    if (date) {
        filtered = filtered.filter(item => item.date >= date);
    }
    
    // Sort by date
    filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    renderEvents(filtered);
}

// Price Range Setup
function setupPriceRanges() {
    const priceRange = document.getElementById('priceRange');
    const maxPriceDisplay = document.getElementById('maxPrice');
    const homestayPriceRange = document.getElementById('homestayPriceRange');
    const homestayMaxPriceDisplay = document.getElementById('homestayMaxPrice');
    
    if (priceRange && maxPriceDisplay) {
        priceRange.addEventListener('input', (e) => {
            maxPriceDisplay.textContent = e.target.value;
            applyHandicraftFilters();
        });
    }
    
    if (homestayPriceRange && homestayMaxPriceDisplay) {
        homestayPriceRange.addEventListener('input', (e) => {
            homestayMaxPriceDisplay.textContent = e.target.value;
            applyHomestayFilters();
        });
    }
}

// Render Functions
function renderHandicrafts(data = filteredData.handicrafts) {
    const grid = document.getElementById('handicraftsGrid');
    if (!grid) return;
    
    if (data.length === 0) {
        grid.innerHTML = '<div class="loading">No handicrafts found matching your criteria</div>';
        return;
    }
    
    grid.innerHTML = data.map(item => `
        <div class="product-card">
            <div class="card-image">
                <img src="${resolveImage(item.image)}" alt="${item.name}">
            </div>
            <div class="card-content">
                <h3 class="card-title">${item.name}</h3>
                <p class="card-description">${item.description}</p>
                <div class="artisan-info">
                    <span>By ${item.artisan}</span>
                    ${item.verified ? '<span class="verified-badge">Blockchain Verified</span>' : ''}
                </div>
                <div class="card-meta">
                    <span class="price">₹${item.price.toLocaleString()}</span>
                    <div class="rating">
                        <span>⭐ ${item.rating}</span>
                        <span>(${item.reviews} reviews)</span>
                    </div>
                </div>
                <div class="card-actions">
                    <button class="btn btn--add-cart" onclick="addToCart('handicraft', ${item.id})">Add to Cart</button>
                    <button class="btn btn--quick-view" onclick="quickView('handicraft', ${item.id})">Quick View</button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderHomestays(data = filteredData.homestays) {
    const grid = document.getElementById('homestaysGrid');
    if (!grid) return;
    
    if (data.length === 0) {
        grid.innerHTML = '<div class="loading">No homestays found matching your criteria</div>';
        return;
    }
    
    grid.innerHTML = data.map(item => `
        <div class="homestay-card">
            <div class="card-image">
                <img src="${resolveImage(item.image)}" alt="${item.name}">
            </div>
            <div class="card-content">
                <h3 class="card-title">${item.name}</h3>
                <p class="card-description">${item.description}</p>
                <div class="host-info">
                    <span>Hosted by ${item.host}</span>
                    ${item.verified ? '<span class="verified-badge">Verified Host</span>' : ''}
                </div>
                <div class="amenities">
                    ${item.amenities.map(amenity => `<span class="amenity">${amenity}</span>`).join('')}
                </div>
                <div class="card-meta">
                    <span class="price">₹${item.price.toLocaleString()}/night</span>
                    <div class="rating">
                        <span>⭐ ${item.rating}</span>
                        <span>(${item.reviews} reviews)</span>
                    </div>
                </div>
                <div class="card-actions">
                    <button class="btn btn--book-now" onclick="bookHomestay(${item.id})">Book Now</button>
                    <button class="btn btn--view-details" onclick="viewDetails('homestay', ${item.id})">View Details</button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderEvents(data = filteredData.events) {
    const grid = document.getElementById('eventsGrid');
    if (!grid) return;
    
    if (data.length === 0) {
        grid.innerHTML = '<div class="loading">No events found matching your criteria</div>';
        return;
    }
    
    grid.innerHTML = data.map(item => {
        const eventDate = new Date(item.date);
        const isUpcoming = eventDate > new Date();
        const availableSpots = item.capacity - item.registered;
        
        return `
            <div class="event-card">
                <div class="card-image">
                    <img src="${resolveImage(item.image)}" alt="${item.name}">
                </div>
                <div class="card-content">
                    <div class="event-date">
                        ${eventDate.toLocaleDateString('en-IN', { 
                            weekday: 'short', 
                            year: 'numeric', 
                            month: 'short', 
                            day: 'numeric' 
                        })} at ${item.time}
                    </div>
                    <h3 class="card-title">${item.name}</h3>
                    <p class="card-description">${item.description}</p>
                    <div class="event-capacity">
                        📍 ${item.location} | ${availableSpots} spots available
                    </div>
                    <div class="card-meta">
                        <span class="price">${item.price === 0 ? 'Free' : '₹' + item.price.toLocaleString()}</span>
                        <span class="status ${isUpcoming ? 'status--success' : 'status--error'}">
                            ${isUpcoming ? 'Upcoming' : 'Past Event'}
                        </span>
                    </div>
                    <div class="card-actions">
                        <button class="btn btn--register" 
                                onclick="registerEvent(${item.id})" 
                                ${!isUpcoming || availableSpots === 0 ? 'disabled' : ''}>
                            ${availableSpots === 0 ? 'Sold Out' : 'Register'}
                        </button>
                        <button class="btn btn--learn-more" onclick="learnMore('event', ${item.id})">Learn More</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Cart Functions
function setupCart() {
    const cartModal = document.getElementById('cartModal');
    const closeCartBtn = document.getElementById('closeCart');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    // Find cart link in navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.textContent.includes('My Cart')) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                openCart();
            });
        }
    });
    
    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', closeCart);
    }
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }
    
    // Close modal when clicking outside
    if (cartModal) {
        cartModal.addEventListener('click', (e) => {
            if (e.target === cartModal) {
                closeCart();
            }
        });
    }
}

function addToCart(type, itemId) {
    let item;
    if (type === 'handicraft') {
        item = marketplaceData.handicrafts.find(h => h.id === itemId);
    } else if (type === 'event') {
        item = marketplaceData.events.find(e => e.id === itemId);
    }
    
    if (item) {
        const cartItem = {
            id: `${type}-${itemId}`,
            name: item.name,
            price: item.price,
            type: type
        };
        
        cart.push(cartItem);
        updateCartCount();
        showNotification(`${item.name} added to cart!`);
    }
}

function removeFromCart(cartItemId) {
    cart = cart.filter(item => item.id !== cartItemId);
    updateCartCount();
    renderCart();
    showNotification('Item removed from cart');
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

function openCart() {
    renderCart();
    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        cartModal.classList.remove('hidden');
    }
}

function closeCart() {
    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        cartModal.classList.add('hidden');
    }
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItems || !cartTotal) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        cartTotal.textContent = '0';
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotal.textContent = total.toLocaleString();
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price.toLocaleString()}</div>
            </div>
            <button class="remove-item" onclick="removeFromCart('${item.id}')">Remove</button>
        </div>
    `).join('');
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    // Open payment modal
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const checkoutTotal = document.getElementById('checkoutTotal');
    if (checkoutTotal) checkoutTotal.textContent = total.toLocaleString();
    const paymentModal = document.getElementById('paymentModal');
    if (paymentModal) {
        paymentModal.classList.remove('hidden');
    }
}

// Action Functions
function quickView(type, id) {
    showNotification('Quick view feature coming soon!');
}

function viewDetails(type, id) {
    showNotification('Detailed view feature coming soon!');
}

function bookHomestay(id) {
    const homestay = marketplaceData.homestays.find(h => h.id === id);
    if (homestay) {
        showNotification(`Booking ${homestay.name} added to cart`);
        cart.push({ id: `homestay-${id}`, name: homestay.name, price: homestay.price, type: 'homestay' });
        updateCartCount();
    }
}

function registerEvent(id) {
    const event = marketplaceData.events.find(e => e.id === id);
    if (event) {
        if (event.price > 0) {
            addToCart('event', id);
        } else {
            showNotification(`Successfully registered for ${event.name}! (This is a demo)`);
        }
    }
}

function learnMore(type, id) {
    showNotification('Learn more feature coming soon!');
}

// Utility Functions
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--color-forest-green);
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        z-index: 2000;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease-out;
        max-width: 300px;
    `;
    notification.textContent = message;
    
    // Add slide-in animation
    const style = document.createElement('style');
    if (!document.querySelector('#notification-styles')) {
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// ===================== Payments & Ledger =====================
function setupPayments() {
    const paymentModal = document.getElementById('paymentModal');
    const closePayment = document.getElementById('closePayment');
    const cancelPaymentBtn = document.getElementById('cancelPaymentBtn');
    const tabUpi = document.getElementById('tabUpi');
    const tabCard = document.getElementById('tabCard');
    const upiPanel = document.getElementById('upiPanel');
    const cardPanel = document.getElementById('cardPanel');
    const payUpiBtn = document.getElementById('payUpiBtn');
    const copyUpiLinkBtn = document.getElementById('copyUpiLinkBtn');
    const upiQr = document.getElementById('upiQr');
    const payCardBtn = document.getElementById('payCardBtn');

    if (closePayment) closePayment.addEventListener('click', hidePaymentModal);
    if (cancelPaymentBtn) cancelPaymentBtn.addEventListener('click', hidePaymentModal);

    if (paymentModal) {
        paymentModal.addEventListener('click', (e) => {
            if (e.target === paymentModal) hidePaymentModal();
        });
    }

    if (tabUpi) tabUpi.addEventListener('click', () => {
        upiPanel.classList.remove('hidden');
        cardPanel.classList.add('hidden');
    });
    if (tabCard) tabCard.addEventListener('click', () => {
        cardPanel.classList.remove('hidden');
        upiPanel.classList.add('hidden');
    });

    if (payUpiBtn) payUpiBtn.addEventListener('click', async () => {
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        await ensurePaymentsConfig();
        const { key } = await fetchJson(`${paymentsConfig.baseUrl}/api/public-key`);
        const orderRes = await fetchJson(`${paymentsConfig.baseUrl}/api/create-order`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount: total, notes: { source: 'marketplace' } })
        });
        const order = orderRes.order;
        const merchant = paymentsConfig.merchant || {};
        const options = {
            key: key,
            amount: order.amount,
            currency: order.currency,
            name: merchant.name || 'Jharkhand Marketplace',
            description: 'Order Payment',
            order_id: order.id,
            notes: order.notes,
            prefill: {},
            method: { upi: true, card: false, netbanking: false, wallet: false, emi: false, paylater: false },
            handler: async function (response) {
                const valid = await verifyPayment(response);
                if (valid) {
                    const totalNow = cart.reduce((sum, item) => sum + item.price, 0);
                    await recordOrderOnChain({ method: 'UPI_RAZORPAY', items: [...cart], total: totalNow, gateway: response });
                    cart = [];
                    updateCartCount();
                    renderCart();
                    hidePaymentModal();
                    closeCart();
                    showNotification('Payment successful and verified.');
                } else {
                    showNotification('Payment signature invalid.');
                }
            },
            theme: { color: '#1B4332' }
        };
        const rzp = new window.Razorpay(options);
        rzp.open();
    });

    if (copyUpiLinkBtn) copyUpiLinkBtn.addEventListener('click', async () => {
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        const pa = (document.getElementById('merchantUpiId')?.value || '').trim();
        const pn = (document.getElementById('merchantName')?.value || '').trim();
        const note = (document.getElementById('paymentNote')?.value || 'Jharkhand Marketplace order').trim();
        if (!pa) {
            showNotification('Enter your UPI ID to copy the link');
            return;
        }
        const upiLink = generateUpiLink({ pa, pn, amount: total, note });
        try {
            await navigator.clipboard.writeText(upiLink);
            showNotification('UPI link copied');
        } catch (e) {
            showNotification('Could not copy. Select and copy manually.');
        }
    });

    if (payCardBtn) payCardBtn.addEventListener('click', async () => {
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        await ensurePaymentsConfig();
        const { key } = await fetchJson(`${paymentsConfig.baseUrl}/api/public-key`);
        const orderRes = await fetchJson(`${paymentsConfig.baseUrl}/api/create-order`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount: total, notes: { source: 'marketplace' } })
        });
        const order = orderRes.order;
        const merchant = paymentsConfig.merchant || {};
        const options = {
            key: key,
            amount: order.amount,
            currency: order.currency,
            name: merchant.name || 'Jharkhand Marketplace',
            description: 'Order Payment',
            order_id: order.id,
            notes: order.notes,
            prefill: {},
            method: { upi: false, card: true, netbanking: true, wallet: true },
            handler: async function (response) {
                const valid = await verifyPayment(response);
                if (valid) {
                    const totalNow = cart.reduce((sum, item) => sum + item.price, 0);
                    await recordOrderOnChain({ method: 'CARD_RAZORPAY', items: [...cart], total: totalNow, gateway: response });
                    cart = [];
                    updateCartCount();
                    renderCart();
                    hidePaymentModal();
                    closeCart();
                    showNotification('Payment successful and verified.');
                } else {
                    showNotification('Payment signature invalid.');
                }
            },
            theme: { color: '#1B4332' }
        };
        const rzp = new window.Razorpay(options);
        rzp.open();
    });
}

function hidePaymentModal() {
    const paymentModal = document.getElementById('paymentModal');
    if (paymentModal) paymentModal.classList.add('hidden');
}

function generateUpiLink({ pa, pn, amount, note }) {
    const params = new URLSearchParams({
        pa,
        pn: pn || 'Merchant',
        am: String(amount || 0),
        cu: 'INR',
        tn: note || 'Payment'
    });
    return `upi://pay?${params.toString()}`;
}

function detectCardBrand(num) {
    if (/^4/.test(num)) return 'VISA';
    if (/^5[1-5]/.test(num)) return 'MASTERCARD';
    if (/^3[47]/.test(num)) return 'AMEX';
    if (/^6(?:011|5)/.test(num)) return 'DISCOVER';
    return 'CARD';
}

// ----------------- Lightweight Blockchain Ledger -----------------
const LEDGER_KEY = 'jh_mkt_ledger_v1';

function getLedger() {
    const raw = localStorage.getItem(LEDGER_KEY);
    if (!raw) {
        const genesis = [createGenesisBlock()];
        localStorage.setItem(LEDGER_KEY, JSON.stringify(genesis));
        return genesis;
    }
    try {
        return JSON.parse(raw);
    } catch (e) {
        const reset = [createGenesisBlock()];
        localStorage.setItem(LEDGER_KEY, JSON.stringify(reset));
        return reset;
    }
}

function createGenesisBlock() {
    return { index: 0, timestamp: Date.now(), previousHash: '0', data: { genesis: true }, nonce: 0, hash: 'GENESIS' };
}

async function recordOrderOnChain(order) {
    const chain = getLedger();
    const previousBlock = chain[chain.length - 1];
    const block = {
        index: previousBlock.index + 1,
        timestamp: Date.now(),
        previousHash: previousBlock.hash,
        data: order,
        nonce: 0
    };
    block.hash = await computeHash(block);
    chain.push(block);
    localStorage.setItem(LEDGER_KEY, JSON.stringify(chain));
    return block;
}

async function computeHash(block) {
    const encoder = new TextEncoder();
    const input = encoder.encode(JSON.stringify({
        index: block.index,
        timestamp: block.timestamp,
        previousHash: block.previousHash,
        data: block.data,
        nonce: block.nonce
    }));
    if (window.crypto && window.crypto.subtle) {
        const digest = await window.crypto.subtle.digest('SHA-256', input);
        return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    // Fallback (non-cryptographic)
    let hash = 0;
    for (let i = 0; i < input.length; i++) {
        hash = (hash * 31 + input[i]) >>> 0;
    }
    return String(hash);
}

// ----------------- Backend helpers -----------------
async function fetchJson(url, options) {
    const res = await fetch(url, options);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
}

async function verifyPayment(resp) {
    try {
        const verify = await fetchJson(`${paymentsConfig.baseUrl}/api/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(resp)
        });
        return !!verify.valid;
    } catch (e) {
        return false;
    }
}

async function bootstrapPaymentsConfig() {
    try {
        const merchant = await fetchJson(`${paymentsConfig.baseUrl}/api/merchant`);
        paymentsConfig.merchant = merchant;
        // Populate merchant details in UI if fields exist
        const upiInput = document.getElementById('merchantUpiId');
        const nameInput = document.getElementById('merchantName');
        if (upiInput && merchant.upi) upiInput.value = merchant.upi;
        if (nameInput && merchant.name) nameInput.value = merchant.name;
    } catch (e) {
        // no-op in dev if backend not running
    }
}

async function ensurePaymentsConfig() {
    if (!paymentsConfig.merchant) {
        await bootstrapPaymentsConfig();
    }
}