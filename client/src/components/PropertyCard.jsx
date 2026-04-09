const DESCRIPTION_PREVIEW_LENGTH = 80;

const PropertyCard = ({ property, isFavorited, onToggleFavorite, onViewDetails }) => {
    return (
        <div className="property-card">
            <div className="property-image">
                <img
                    src={property.image}
                    alt={property.title}
                    loading="lazy"
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=Property+Image'; }}
                />
                <span className="property-badge">{property.type.toUpperCase()}</span>
                <button
                    className={`property-favorite ${isFavorited ? 'favorited' : ''}`}
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(property._id);
                    }}
                    aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
                >
                    <i className="fas fa-heart"></i>
                </button>
            </div>
            <div className="property-content">
                <p className="property-location">
                    <i className="fas fa-map-marker-alt"></i> {property.location}
                </p>
                <h3 className="property-title">{property.title}</h3>
                <div className="property-price">
                    ₹{property.price.toLocaleString()}
                    <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-light)' }}>/month</span>
                </div>
                <div className="property-meta">
                    <div className="meta-item">
                        <i className="fas fa-door-open"></i> {property.bedrooms} BHK
                    </div>
                    <div className="meta-item">
                        <i className="fas fa-shower"></i> {property.bathrooms} BA
                    </div>
                    <div className="meta-item">
                        <i className="fas fa-ruler"></i> {property.area} sqft
                    </div>
                </div>
                <p className="property-description">
                    {property.description.substring(0, DESCRIPTION_PREVIEW_LENGTH)}...
                </p>
                <div className="property-amenities">
                    {property.amenities.slice(0, 3).map((a, i) => (
                        <span className="amenity-tag" key={i}>{a}</span>
                    ))}
                    {property.amenities.length > 3 && (
                        <span className="amenity-tag">+{property.amenities.length - 3}</span>
                    )}
                </div>
                <button
                    className="property-button"
                    onClick={() => onViewDetails(property)}
                >
                    <i className="fas fa-eye"></i> View Details
                </button>
            </div>
        </div>
    );
};

export default PropertyCard;
