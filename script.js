// ==================== PROPERTY DATA ==================== //
// Sample property data - In Review 2, this will come from a Node backend
const DESCRIPTION_PREVIEW_LENGTH = 80;

const sampleProperties = [
    {
        id: 1,
        title: "Modern 2 BHK in Whitefield",
        location: "Whitefield, Bangalore",
        price: 25000,
        type: "apartment",
        bedrooms: 2,
        bathrooms: 2,
        area: 1200,
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&h=400&fit=crop",
        description: "Beautiful modern apartment with stunning city views. Recently renovated with high-end finishes.",
        amenities: ["WiFi", "Parking", "AC", "Gym", "Security"],
        landlord: {
            name: "Rajesh Kumar",
            phone: "9876543210",
            email: "rajesh@email.com"
        }
    },
    {
        id: 2,
        title: "Luxury 3 BHK Villa",
        location: "Indiranagar, Bangalore",
        price: 55000,
        type: "villa",
        bedrooms: 3,
        bathrooms: 3,
        area: 2500,
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&h=400&fit=crop",
        description: "Spacious villa with private garden and pool. Perfect for families looking for luxury living.",
        amenities: ["WiFi", "Parking", "AC", "Pool", "Security"],
        landlord: {
            name: "Priya Singh",
            phone: "9876543211",
            email: "priya@email.com"
        }
    },
    {
        id: 3,
        title: "Cozy 1 BHK Studio",
        location: "Koramangala, Bangalore",
        price: 15000,
        type: "studio",
        bedrooms: 1,
        bathrooms: 1,
        area: 600,
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=400&fit=crop",
        description: "Compact and modern studio apartment. Great for professionals and students.",
        amenities: ["WiFi", "AC", "Security"],
        landlord: {
            name: "Amit Patel",
            phone: "9876543212",
            email: "amit@email.com"
        }
    },
    {
        id: 4,
        title: "Spacious 4 BHK House",
        location: "Sarjapur Road, Bangalore",
        price: 75000,
        type: "house",
        bedrooms: 4,
        bathrooms: 3,
        area: 3500,
        image: "https://images.unsplash.com/photo-1570129477492-45c003cedd70?w=500&h=400&fit=crop",
        description: "Large independent house with garden and parking. Perfect for big families.",
        amenities: ["WiFi", "Parking", "AC", "Gym", "Pool", "Security"],
        landlord: {
            name: "Deepak Verma",
            phone: "9876543213",
            email: "deepak@email.com"
        }
    },
    {
        id: 5,
        title: "Premium 2 BHK Apartment",
        location: "HSR Layout, Bangalore",
        price: 30000,
        type: "apartment",
        bedrooms: 2,
        bathrooms: 2,
        area: 1400,
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&h=400&fit=crop",
        description: "Well-furnished apartment with modern amenities and excellent connectivity.",
        amenities: ["WiFi", "Parking", "AC", "Gym", "Security"],
        landlord: {
            name: "Neha Desai",
            phone: "9876543214",
            email: "neha@email.com"
        }
    },
    {
        id: 6,
        title: "Affordable 1 BHK Flat",
        location: "Domlur, Bangalore",
        price: 18000,
        type: "apartment",
        bedrooms: 1,
        bathrooms: 1,
        area: 750,
        image: "https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=500&h=400&fit=crop",
        description: "Budget-friendly option with all essential amenities. Close to metro station.",
        amenities: ["WiFi", "AC", "Security"],
        landlord: {
            name: "Vikram Singh",
            phone: "9876543215",
            email: "vikram@email.com"
        }
    },
    {
        id: 7,
        title: "Elegant 3 BHK Apartment",
        location: "Banaswadi, Bangalore",
        price: 40000,
        type: "apartment",
        bedrooms: 3,
        bathrooms: 2,
        area: 1800,
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=400&fit=crop",
        description: "Modern apartment with high ceiling and natural lighting. Great community.",
        amenities: ["WiFi", "Parking", "AC", "Gym", "Security"],
        landlord: {
            name: "Sneha Reddy",
            phone: "9876543216",
            email: "sneha@email.com"
        }
    },
    {
        id: 8,
        title: "Beachfront 2 BHK Villa",
        location: "Goa",
        price: 35000,
        type: "villa",
        bedrooms: 2,
        bathrooms: 2,
        area: 1600,
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&h=400&fit=crop",
        description: "Beautiful villa with direct beach access. Perfect for vacation rentals.",
        amenities: ["WiFi", "Parking", "AC", "Pool"],
        landlord: {
            name: "Carlos Silva",
            phone: "9876543217",
            email: "carlos@email.com"
        }
    },
    {
        id: 9,
        title: "Studio Apartment",
        location: "MG Road, Bangalore",
        price: 12000,
        type: "studio",
        bedrooms: 1,
        bathrooms: 1,
        area: 500,
        image: "https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=500&h=400&fit=crop",
        description: "Minimalist studio perfect for young professionals. Fully furnished.",
        amenities: ["WiFi", "AC"],
        landlord: {
            name: "Ananya Kulkarni",
            phone: "9876543218",
            email: "ananya@email.com"
        }
    },
    {
        id: 10,
        title: "Luxury 3 BHK Penthouse",
        location: "Marathahalli, Bangalore",
        price: 65000,
        type: "apartment",
        bedrooms: 3,
        bathrooms: 3,
        area: 2200,
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&h=400&fit=crop",
        description: "Premium penthouse with 360-degree views. Top-notch amenities and security.",
        amenities: ["WiFi", "Parking", "AC", "Gym", "Pool", "Security"],
        landlord: {
            name: "Sameer Malhotra",
            phone: "9876543219",
            email: "sameer@email.com"
        }
    }
];

// ==================== STATE MANAGEMENT ==================== //
class PropertyMarketplace {
    constructor() {
        // State
        this.allProperties = [...sampleProperties];
        this.filteredProperties = [...sampleProperties];
        this.favorites = this.loadFavorites();
        this.currentProperty = null;
        this.activeModal = null;
        this.showingFavorites = false;

        // Filters
        this.filters = {
            search: '',
            price: '',
            type: '',
            bedrooms: '',
            sort: ''
        };

        // Initialize app
        this.init();
    }

    // ==================== INITIALIZATION ==================== //
    /**
     * Initialize the application
     * Set up event listeners and render initial data
     */
    init() {
        this.cacheElements();
        this.attachEventListeners();
        this.initTheme();
        this.initBackToTop();
        this.initAuth();
        this.showSkeletonLoading();
    }

    /**
     * Cache DOM elements for better performance
     */
    cacheElements() {
        // Navigation
        this.searchInput = document.getElementById('searchInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.favoritesBtn = document.getElementById('favoritesBtn');
        this.postPropertyBtn = document.getElementById('postPropertyBtn');

        // Hero search
        this.heroSearchInput = document.getElementById('heroSearchInput');
        this.heroSearchBtn = document.getElementById('heroSearchBtn');

        // Filters
        this.priceFilter = document.getElementById('priceFilter');
        this.typeFilter = document.getElementById('typeFilter');
        this.bedroomFilter = document.getElementById('bedroomFilter');
        this.sortFilter = document.getElementById('sortFilter');
        this.clearFiltersBtn = document.getElementById('clearFiltersBtn');

        // Main content
        this.propertiesGrid = document.getElementById('propertiesGrid');
        this.skeletonGrid = document.getElementById('skeletonGrid');
        this.resultCount = document.getElementById('resultNumber');
        this.noResults = document.getElementById('noResults');
        this.resetFiltersBtn = document.getElementById('resetFiltersBtn');
        this.showAllBtn = document.getElementById('showAllBtn');

        // Modals
        this.propertyModal = document.getElementById('propertyModal');
        this.closeModal = document.getElementById('closeModal');
        this.postPropertyModal = document.getElementById('postPropertyModal');
        this.closePostModal = document.getElementById('closePostModal');
        this.postPropertyForm = document.getElementById('postPropertyForm');

        // Theme
        this.themeToggle = document.getElementById('themeToggle');
        this.themeIcon = document.getElementById('themeIcon');

        // Back to top
        this.backToTopBtn = document.getElementById('backToTop');

        // Auth
        this.loginBtn = document.getElementById('loginBtn');
        this.userMenu = document.getElementById('userMenu');
        this.userAvatarBtn = document.getElementById('userAvatarBtn');
        this.userDropdown = document.getElementById('userDropdown');
        this.logoutBtn = document.getElementById('logoutBtn');
        this.myProfileBtn = document.getElementById('myProfileBtn');
        this.myListingsBtn = document.getElementById('myListingsBtn');

        // Toast
        this.toast = document.getElementById('toast');
    }

    /**
     * Attach all event listeners
     */
    attachEventListeners() {
        // Search
        this.searchBtn.addEventListener('click', () => this.handleSearch());
        this.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSearch();
        });
        this.heroSearchBtn.addEventListener('click', () => this.handleHeroSearch());
        this.heroSearchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleHeroSearch();
        });

        // Filters
        this.priceFilter.addEventListener('change', () => this.applyFilters());
        this.typeFilter.addEventListener('change', () => this.applyFilters());
        this.bedroomFilter.addEventListener('change', () => this.applyFilters());
        this.sortFilter.addEventListener('change', () => this.applyFilters());
        this.clearFiltersBtn.addEventListener('click', () => this.clearAllFilters());
        this.resetFiltersBtn.addEventListener('click', () => this.clearAllFilters());

        // Show All
        this.showAllBtn.addEventListener('click', () => this.showAllProperties());

        // Post property
        this.postPropertyBtn.addEventListener('click', () => this.openPostModal());
        this.closePostModal.addEventListener('click', () => this.closePostPropertyModal());
        this.postPropertyForm.addEventListener('submit', (e) => this.handlePostProperty(e));

        // Favorites
        this.favoritesBtn.addEventListener('click', () => this.showFavorites());

        // Modal
        this.closeModal.addEventListener('click', () => this.closePropertyModal());
        this.propertyModal.addEventListener('click', (e) => {
            if (e.target === this.propertyModal) this.closePropertyModal();
        });
        this.postPropertyModal.addEventListener('click', (e) => {
            if (e.target === this.postPropertyModal) this.closePostPropertyModal();
        });

        // Theme toggle
        this.themeToggle.addEventListener('click', () => this.toggleTheme());

        // Auth
        this.userAvatarBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.userDropdown.classList.toggle('active');
        });
        this.logoutBtn.addEventListener('click', () => this.handleLogout());
        this.myProfileBtn.addEventListener('click', () => {
            this.showToast('Profile page coming soon!', 'success');
            this.userDropdown.classList.remove('active');
        });
        this.myListingsBtn.addEventListener('click', () => {
            this.showToast('My Listings page coming soon!', 'success');
            this.userDropdown.classList.remove('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (this.userDropdown && !this.userMenu.contains(e.target)) {
                this.userDropdown.classList.remove('active');
            }
        });

        // Modal buttons — delegated (fixes event listener leak)
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('property-button')) {
                this.openPropertyModal(parseInt(e.target.dataset.propertyId));
            }
            if (e.target.classList.contains('property-favorite') || 
                e.target.parentElement?.classList.contains('property-favorite')) {
                const btn = e.target.classList.contains('property-favorite') ? 
                    e.target : e.target.parentElement;
                const id = parseInt(btn.dataset.propertyId);
                this.toggleFavorite(id);
                e.stopPropagation();
            }
        });

        // Keyboard accessibility — close modals with Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (this.activeModal === 'property') this.closePropertyModal();
                if (this.activeModal === 'post') this.closePostPropertyModal();
            }
        });
    }

    // ==================== SKELETON LOADING ==================== //
    /**
     * Show skeleton loading, then reveal real content
     */
    showSkeletonLoading() {
        this.skeletonGrid.style.display = 'grid';
        this.propertiesGrid.style.display = 'none';

        setTimeout(() => {
            this.skeletonGrid.style.display = 'none';
            this.propertiesGrid.style.display = 'grid';
            this.renderProperties(this.filteredProperties);
            this.updateFavoriteCount();
        }, 800);
    }

    // ==================== AUTH ==================== //
    /**
     * Initialize auth state — show login or user menu
     */
    initAuth() {
        const user = this.getCurrentUser();
        if (user) {
            this.loginBtn.classList.add('hidden');
            this.userMenu.classList.remove('hidden');

            // Set user info
            const initials = (user.firstName[0] + user.lastName[0]).toUpperCase();
            document.getElementById('userInitials').textContent = initials;
            document.getElementById('userDisplayName').textContent = user.firstName;
            document.getElementById('dropdownFullName').textContent = `${user.firstName} ${user.lastName}`;
            document.getElementById('dropdownEmail').textContent = user.email;
        } else {
            this.loginBtn.classList.remove('hidden');
            this.userMenu.classList.add('hidden');
        }
    }

    /**
     * Get current logged-in user
     */
    getCurrentUser() {
        try {
            const user = localStorage.getItem('propertyHubUser');
            return user ? JSON.parse(user) : null;
        } catch {
            return null;
        }
    }

    /**
     * Handle logout
     */
    handleLogout() {
        localStorage.removeItem('propertyHubUser');
        this.userDropdown.classList.remove('active');
        this.showToast('Logged out successfully!', 'success');

        setTimeout(() => {
            this.loginBtn.classList.remove('hidden');
            this.userMenu.classList.add('hidden');
        }, 500);
    }

    // ==================== THEME ==================== //
    /**
     * Initialize theme from localStorage
     */
    initTheme() {
        const savedTheme = localStorage.getItem('propertyHubTheme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        this.updateThemeIcon(savedTheme);
    }

    /**
     * Toggle between light and dark theme
     */
    toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('propertyHubTheme', next);
        this.updateThemeIcon(next);
        this.showToast(`${next === 'dark' ? '🌙 Dark' : '☀️ Light'} mode activated`, 'success');
    }

    /**
     * Update theme icon
     */
    updateThemeIcon(theme) {
        this.themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    // ==================== BACK TO TOP ==================== //
    /**
     * Initialize back-to-top button
     */
    initBackToTop() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                this.backToTopBtn.classList.add('visible');
            } else {
                this.backToTopBtn.classList.remove('visible');
            }
        });

        this.backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==================== SEARCH & FILTER ==================== //
    /**
     * Handle main search
     */
    handleSearch() {
        this.filters.search = this.searchInput.value.trim().toLowerCase();
        this.showingFavorites = false;
        this.showAllBtn.style.display = 'none';
        this.applyFilters();
    }

    /**
     * Handle hero section search
     */
    handleHeroSearch() {
        this.filters.search = this.heroSearchInput.value.trim().toLowerCase();
        this.showingFavorites = false;
        this.showAllBtn.style.display = 'none';
        this.applyFilters();
    }

    /**
     * Apply all active filters
     */
    applyFilters() {
        // Read current filter values
        this.filters.price = this.priceFilter.value;
        this.filters.type = this.typeFilter.value;
        this.filters.bedrooms = this.bedroomFilter.value;
        this.filters.sort = this.sortFilter.value;

        this.filteredProperties = this.allProperties.filter(property => {
            // Search filter
            const matchesSearch = !this.filters.search || 
                property.title.toLowerCase().includes(this.filters.search) ||
                property.location.toLowerCase().includes(this.filters.search) ||
                property.description.toLowerCase().includes(this.filters.search);

            // Price filter
            const matchesPrice = !this.filters.price || this.matchPriceRange(property.price);

            // Type filter
            const matchesType = !this.filters.type || property.type === this.filters.type;

            // Bedroom filter
            const matchesBedrooms = !this.filters.bedrooms || 
                (this.filters.bedrooms === '4' ? property.bedrooms >= 4 : 
                    property.bedrooms === parseInt(this.filters.bedrooms));

            return matchesSearch && matchesPrice && matchesType && matchesBedrooms;
        });

        // Apply sorting
        this.applySorting();

        this.renderProperties(this.filteredProperties);
    }

    /**
     * Apply sorting to filtered properties
     */
    applySorting() {
        const sort = this.filters.sort;
        if (!sort) return;

        this.filteredProperties.sort((a, b) => {
            switch (sort) {
                case 'price-low':
                    return a.price - b.price;
                case 'price-high':
                    return b.price - a.price;
                case 'area-low':
                    return a.area - b.area;
                case 'area-high':
                    return b.area - a.area;
                case 'bedrooms':
                    return b.bedrooms - a.bedrooms;
                default:
                    return 0;
            }
        });
    }

    /**
     * Check if property price matches selected range
     */
    matchPriceRange(price) {
        const range = this.filters.price.split('-');
        const min = parseInt(range[0]);
        const max = range[1] === 'Infinity' ? Infinity : parseInt(range[1]);
        return price >= min && price <= max;
    }

    /**
     * Clear all filters
     */
    clearAllFilters() {
        this.filters = {
            search: '',
            price: '',
            type: '',
            bedrooms: '',
            sort: ''
        };

        this.searchInput.value = '';
        this.heroSearchInput.value = '';
        this.priceFilter.value = '';
        this.typeFilter.value = '';
        this.bedroomFilter.value = '';
        this.sortFilter.value = '';

        this.showingFavorites = false;
        this.showAllBtn.style.display = 'none';

        this.filteredProperties = [...this.allProperties];
        this.renderProperties(this.filteredProperties);
    }

    /**
     * Show all properties (used after viewing favorites)
     */
    showAllProperties() {
        this.showingFavorites = false;
        this.showAllBtn.style.display = 'none';
        this.clearAllFilters();
        this.showToast('Showing all properties', 'success');
    }

    // ==================== RENDERING ==================== //
    /**
     * Render properties to the grid
     */
    renderProperties(properties) {
        this.propertiesGrid.innerHTML = '';

        if (properties.length === 0) {
            this.noResults.style.display = 'block';
            this.resultCount.textContent = '0';
            return;
        }

        this.noResults.style.display = 'none';
        this.resultCount.textContent = properties.length;

        properties.forEach(property => {
            const card = this.createPropertyCard(property);
            this.propertiesGrid.appendChild(card);
        });
    }

    /**
     * Create a property card element
     */
    createPropertyCard(property) {
        const isFavorited = this.favorites.includes(property.id);
        
        const card = document.createElement('div');
        card.className = 'property-card';
        
        card.innerHTML = `
            <div class="property-image">
                <img src="${property.image}" alt="${property.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300?text=Property+Image'">
                <span class="property-badge">${property.type.toUpperCase()}</span>
                <button class="property-favorite ${isFavorited ? 'favorited' : ''}" data-property-id="${property.id}" aria-label="${isFavorited ? 'Remove from favorites' : 'Add to favorites'}">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="property-content">
                <p class="property-location">
                    <i class="fas fa-map-marker-alt"></i> ${property.location}
                </p>
                <h3 class="property-title">${property.title}</h3>
                <div class="property-price">₹${property.price.toLocaleString()}<span style="font-size: 0.875rem; font-weight: 500; color: var(--text-light);">/month</span></div>
                <div class="property-meta">
                    <div class="meta-item">
                        <i class="fas fa-door-open"></i> ${property.bedrooms} BHK
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-shower"></i> ${property.bathrooms} BA
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-ruler"></i> ${property.area} sqft
                    </div>
                </div>
                <p class="property-description">${property.description.substring(0, DESCRIPTION_PREVIEW_LENGTH)}...</p>
                <div class="property-amenities">
                    ${property.amenities.slice(0, 3).map(a => `<span class="amenity-tag">${a}</span>`).join('')}
                    ${property.amenities.length > 3 ? `<span class="amenity-tag">+${property.amenities.length - 3}</span>` : ''}
                </div>
                <button class="property-button" data-property-id="${property.id}">
                    <i class="fas fa-eye"></i> View Details
                </button>
            </div>
        `;

        return card;
    }

    // ==================== MODAL OPERATIONS ==================== //
    /**
     * Open property detail modal (fixed: uses onclick to prevent listener leak)
     */
    openPropertyModal(propertyId) {
        this.currentProperty = this.allProperties.find(p => p.id === propertyId);
        
        if (!this.currentProperty) return;

        const isFavorited = this.favorites.includes(propertyId);

        // Populate modal
        const modalImage = document.getElementById('modalImage');
        modalImage.src = this.currentProperty.image;
        modalImage.alt = this.currentProperty.title;
        document.getElementById('modalTitle').textContent = this.currentProperty.title;
        document.getElementById('modalPrice').textContent = `₹${this.currentProperty.price.toLocaleString()}`;
        document.getElementById('modalLocation').textContent = this.currentProperty.location;
        document.getElementById('modalBedrooms').textContent = this.currentProperty.bedrooms;
        document.getElementById('modalBathrooms').textContent = this.currentProperty.bathrooms;
        document.getElementById('modalArea').textContent = this.currentProperty.area;
        document.getElementById('modalDescription').textContent = this.currentProperty.description;

        // Amenities
        const amenitiesList = document.getElementById('modalAmenities');
        amenitiesList.innerHTML = this.currentProperty.amenities
            .map(a => `<li>${a}</li>`)
            .join('');

        // Landlord info
        const initials = this.currentProperty.landlord.name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase();
        
        document.getElementById('modalLandlordAvatar').textContent = initials;
        document.getElementById('modalLandlordName').textContent = this.currentProperty.landlord.name;
        document.getElementById('modalLandlordPhone').textContent = this.currentProperty.landlord.phone;
        document.getElementById('modalLandlordEmail').textContent = this.currentProperty.landlord.email;

        // Favorite button — use onclick to avoid stacking listeners (BUG FIX)
        const favBtn = document.getElementById('modalFavoriteBtn');
        favBtn.classList.toggle('favorited', isFavorited);
        favBtn.dataset.propertyId = propertyId;
        favBtn.onclick = () => {
            this.toggleFavorite(propertyId);
            favBtn.classList.toggle('favorited', this.favorites.includes(propertyId));
        };

        // Modal buttons — use onclick to avoid stacking listeners (BUG FIX)
        document.getElementById('contactBtn').onclick = () => {
            this.showToast(`Contact request sent to ${this.currentProperty.landlord.name}!`, 'success');
        };

        document.getElementById('shareBtn').onclick = () => {
            if (navigator.share) {
                navigator.share({
                    title: this.currentProperty.title,
                    text: `Check out this property: ${this.currentProperty.title} in ${this.currentProperty.location}`,
                    url: window.location.href
                }).catch(() => {});
            } else {
                navigator.clipboard.writeText(window.location.href).then(() => {
                    this.showToast('Link copied to clipboard!', 'success');
                }).catch(() => {
                    this.showToast('Shared successfully!', 'success');
                });
            }
        };

        // Show modal
        this.propertyModal.classList.add('active');
        this.activeModal = 'property';
        document.body.style.overflow = 'hidden';

        // Focus trap — focus the close button
        this.closeModal.focus();
    }

    /**
     * Close property modal
     */
    closePropertyModal() {
        this.propertyModal.classList.remove('active');
        this.activeModal = null;
        document.body.style.overflow = 'auto';
        this.currentProperty = null;
    }

    /**
     * Open post property modal
     */
    openPostModal() {
        this.postPropertyModal.classList.add('active');
        this.activeModal = 'post';
        document.body.style.overflow = 'hidden';

        // Focus the first input
        setTimeout(() => {
            document.getElementById('propTitle').focus();
        }, 100);
    }

    /**
     * Close post property modal
     */
    closePostPropertyModal() {
        this.postPropertyModal.classList.remove('active');
        this.activeModal = null;
        document.body.style.overflow = 'auto';
        this.postPropertyForm.reset();
        this.clearFormValidation();
    }

    // ==================== FORM VALIDATION ==================== //
    /**
     * Validate the post property form
     * @returns {boolean}
     */
    validateForm() {
        let isValid = true;
        const form = this.postPropertyForm;
        const requiredFields = form.querySelectorAll('[required]');

        requiredFields.forEach(field => {
            const group = field.closest('.form-group');
            if (!group) return;

            let fieldValid = true;

            if (field.type === 'email') {
                fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
            } else if (field.type === 'tel') {
                fieldValid = /^[0-9]{10}$/.test(field.value);
            } else if (field.type === 'number') {
                fieldValid = field.value !== '' && parseFloat(field.value) >= (parseFloat(field.min) || 0);
            } else {
                fieldValid = field.value.trim() !== '';
            }

            if (!fieldValid) {
                group.classList.add('invalid');
                isValid = false;
            } else {
                group.classList.remove('invalid');
            }
        });

        return isValid;
    }

    /**
     * Clear form validation state
     */
    clearFormValidation() {
        const groups = this.postPropertyForm.querySelectorAll('.form-group');
        groups.forEach(g => g.classList.remove('invalid'));
    }

    // ==================== POST PROPERTY ==================== //
    /**
     * Handle form submission for posting property
     */
    handlePostProperty(e) {
        e.preventDefault();

        // Validate form
        if (!this.validateForm()) {
            this.showToast('Please fix the errors in the form', 'error');
            return;
        }

        // Get amenities
        const amenitiesCheckboxes = document.querySelectorAll('.amenities-checkbox input[type="checkbox"]:checked');
        const amenities = Array.from(amenitiesCheckboxes).map(cb => cb.value);

        // Create new property
        const newProperty = {
            id: Math.max(...this.allProperties.map(p => p.id)) + 1,
            title: document.getElementById('propTitle').value,
            location: document.getElementById('propLocation').value,
            price: parseInt(document.getElementById('propPrice').value),
            type: document.getElementById('propType').value,
            bedrooms: parseInt(document.getElementById('propBedrooms').value),
            bathrooms: parseInt(document.getElementById('propBathrooms').value),
            area: parseInt(document.getElementById('propArea').value),
            image: document.getElementById('propImage').value || 'https://via.placeholder.com/400x300?text=Property+Image',
            description: document.getElementById('propDescription').value,
            amenities: amenities,
            landlord: {
                name: document.getElementById('landlordName').value,
                phone: document.getElementById('landlordPhone').value,
                email: document.getElementById('landlordEmail').value
            }
        };

        // Add to properties
        this.allProperties.unshift(newProperty);
        this.filteredProperties = [...this.allProperties];
        this.renderProperties(this.filteredProperties);

        // Show success message and close modal
        this.showToast(`Property "${newProperty.title}" posted successfully!`, 'success');
        this.closePostPropertyModal();
    }

    // ==================== FAVORITES ==================== //
    /**
     * Toggle favorite status
     */
    toggleFavorite(propertyId) {
        const index = this.favorites.indexOf(propertyId);
        
        if (index > -1) {
            this.favorites.splice(index, 1);
        } else {
            this.favorites.push(propertyId);
        }

        this.saveFavorites();
        this.updateFavoriteCount();

        // Re-render current view
        if (this.showingFavorites) {
            const favoriteProperties = this.allProperties.filter(p => this.favorites.includes(p.id));
            if (favoriteProperties.length === 0) {
                this.showAllProperties();
                return;
            }
            this.renderProperties(favoriteProperties);
        } else {
            this.renderProperties(this.filteredProperties);
        }
    }

    /**
     * Show only favorite properties
     */
    showFavorites() {
        if (this.favorites.length === 0) {
            this.showToast('No favorites yet! Click ❤️ on a property to add it.', 'error');
            return;
        }

        const favoriteProperties = this.allProperties.filter(p => this.favorites.includes(p.id));
        this.showingFavorites = true;
        this.showAllBtn.style.display = 'inline-flex';

        // Reset other filters
        this.filters.search = '';
        this.filters.price = '';
        this.filters.type = '';
        this.filters.bedrooms = '';
        this.filters.sort = '';

        this.searchInput.value = '';
        this.priceFilter.value = '';
        this.typeFilter.value = '';
        this.bedroomFilter.value = '';
        this.sortFilter.value = '';

        this.renderProperties(favoriteProperties);
        this.showToast(`Showing ${favoriteProperties.length} favorite${favoriteProperties.length > 1 ? 's' : ''}`, 'success');
    }

    /**
     * Update favorite count badge
     */
    updateFavoriteCount() {
        document.getElementById('favoriteCount').textContent = this.favorites.length;
    }

    /**
     * Save favorites to localStorage
     */
    saveFavorites() {
        localStorage.setItem('propertyFavorites', JSON.stringify(this.favorites));
    }

    /**
     * Load favorites from localStorage (with error handling)
     */
    loadFavorites() {
        try {
            const saved = localStorage.getItem('propertyFavorites');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    }

    // ==================== NOTIFICATIONS ==================== //
    /**
     * Show toast notification
     */
    showToast(message, type = 'success') {
        this.toast.textContent = message;
        this.toast.className = `toast show ${type}`;

        setTimeout(() => {
            this.toast.classList.remove('show');
        }, 3000);
    }
}

// ==================== INITIALIZE APP ==================== //
document.addEventListener('DOMContentLoaded', () => {
    new PropertyMarketplace();
});
