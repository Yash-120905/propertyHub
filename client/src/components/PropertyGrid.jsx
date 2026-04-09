import PropertyCard from './PropertyCard';

const PropertyGrid = ({ properties, favorites, onToggleFavorite, onViewDetails, loading, showingFavorites, onShowAll }) => {

    // Skeleton loading
    if (loading) {
        return (
            <section className="properties-grid">
                {[1, 2, 3].map(i => (
                    <div className="property-card skeleton-card" key={i}>
                        <div className="skeleton-image skeleton-animate"></div>
                        <div className="skeleton-content">
                            <div className="skeleton-line skeleton-animate" style={{ width: '60%' }}></div>
                            <div className="skeleton-line skeleton-animate" style={{ width: '80%' }}></div>
                            <div className="skeleton-line skeleton-animate" style={{ width: '40%' }}></div>
                            <div className="skeleton-line-short skeleton-animate"></div>
                        </div>
                    </div>
                ))}
            </section>
        );
    }

    return (
        <>
            <div className="results-info">
                <div className="results-header">
                    <h2>Available Properties</h2>
                    {showingFavorites && (
                        <button className="btn btn-secondary show-all-btn" onClick={onShowAll}>
                            <i className="fas fa-th"></i> Show All Properties
                        </button>
                    )}
                </div>
                <p>Showing <span>{properties.length}</span> properties</p>
            </div>

            {properties.length === 0 ? (
                <div className="no-results" style={{ display: 'block' }}>
                    <i className="fas fa-search"></i>
                    <h3>No Properties Found</h3>
                    <p>Try adjusting your search filters or explore all available properties.</p>
                    <button className="btn btn-primary" onClick={onShowAll}>Reset Filters</button>
                </div>
            ) : (
                <section className="properties-grid" aria-label="Property listings">
                    {properties.map(property => (
                        <PropertyCard
                            key={property._id}
                            property={property}
                            isFavorited={favorites.includes(property._id)}
                            onToggleFavorite={onToggleFavorite}
                            onViewDetails={onViewDetails}
                        />
                    ))}
                </section>
            )}
        </>
    );
};

export default PropertyGrid;
