import { useState } from 'react';

const Hero = ({ onSearch }) => {
    const [searchValue, setSearchValue] = useState('');

    const handleSearch = () => {
        if (onSearch) onSearch(searchValue.trim());
    };

    return (
        <section className="hero">
            <div className="hero-content">
                <h1>Find Your Perfect Home</h1>
                <p>Discover thousands of rental properties in your area</p>
                <div className="hero-search">
                    <input
                        type="text"
                        placeholder="Enter location, price, or property type..."
                        className="hero-input"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        aria-label="Search properties by location, price, or type"
                    />
                    <button className="hero-search-btn" onClick={handleSearch} aria-label="Search properties">
                        <i className="fas fa-search"></i> Search
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
