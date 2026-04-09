const Filters = ({ filters, onFilterChange, onClearFilters }) => {
    const handleChange = (field, value) => {
        onFilterChange({ ...filters, [field]: value });
    };

    return (
        <section className="filters-section" aria-label="Property filters">
            <div className="filters-container">
                <div className="filter-group">
                    <label htmlFor="priceFilter">Price Range</label>
                    <select
                        id="priceFilter"
                        className="filter-select"
                        value={filters.price || ''}
                        onChange={(e) => handleChange('price', e.target.value)}
                    >
                        <option value="">All Prices</option>
                        <option value="0-10000">₹0 - ₹10,000</option>
                        <option value="10000-20000">₹10,000 - ₹20,000</option>
                        <option value="20000-50000">₹20,000 - ₹50,000</option>
                        <option value="50000-Infinity">₹50,000+</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label htmlFor="typeFilter">Property Type</label>
                    <select
                        id="typeFilter"
                        className="filter-select"
                        value={filters.type || ''}
                        onChange={(e) => handleChange('type', e.target.value)}
                    >
                        <option value="">All Types</option>
                        <option value="apartment">Apartment</option>
                        <option value="house">House</option>
                        <option value="villa">Villa</option>
                        <option value="studio">Studio</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label htmlFor="bedroomFilter">Bedrooms</label>
                    <select
                        id="bedroomFilter"
                        className="filter-select"
                        value={filters.bedrooms || ''}
                        onChange={(e) => handleChange('bedrooms', e.target.value)}
                    >
                        <option value="">All Bedrooms</option>
                        <option value="1">1 BHK</option>
                        <option value="2">2 BHK</option>
                        <option value="3">3 BHK</option>
                        <option value="4">4+ BHK</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label htmlFor="sortFilter">Sort By</label>
                    <select
                        id="sortFilter"
                        className="filter-select"
                        value={filters.sort || ''}
                        onChange={(e) => handleChange('sort', e.target.value)}
                    >
                        <option value="">Default</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="area-low">Area: Small to Large</option>
                        <option value="area-high">Area: Large to Small</option>
                        <option value="bedrooms">Bedrooms</option>
                    </select>
                </div>

                <button className="clear-filters-btn" onClick={onClearFilters} aria-label="Clear all filters">
                    <i className="fas fa-redo"></i> Clear Filters
                </button>
            </div>
        </section>
    );
};

export default Filters;
