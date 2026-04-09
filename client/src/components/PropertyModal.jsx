import { useEffect } from 'react';
import { useToast } from './Toast';

const PropertyModal = ({ property, isOpen, onClose, isFavorited, onToggleFavorite }) => {
    const { showToast } = useToast();

    // Close on Escape
    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleKey);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleKey);
            document.body.style.overflow = 'auto';
        };
    }, [isOpen, onClose]);

    if (!isOpen || !property) return null;

    const landlordInitials = property.landlord.name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase();

    const handleContact = () => {
        showToast(`Contact request sent to ${property.landlord.name}!`, 'success');
    };

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: property.title,
                text: `Check out this property: ${property.title} in ${property.location}`,
                url: window.location.href
            }).catch(() => {});
        } else {
            navigator.clipboard.writeText(window.location.href).then(() => {
                showToast('Link copied to clipboard!', 'success');
            }).catch(() => {
                showToast('Shared successfully!', 'success');
            });
        }
    };

    return (
        <div className="modal active" role="dialog" aria-modal="true" onClick={(e) => {
            if (e.target.classList.contains('modal')) onClose();
        }}>
            <div className="modal-content">
                <button className="modal-close" onClick={onClose} aria-label="Close modal">&times;</button>
                <div className="modal-header">
                    <img src={property.image} alt={property.title} className="modal-image" loading="lazy" />
                    <button
                        className={`modal-favorite-btn ${isFavorited ? 'favorited' : ''}`}
                        onClick={() => onToggleFavorite(property._id)}
                        aria-label="Toggle favorite"
                    >
                        <i className="fas fa-heart"></i>
                    </button>
                </div>
                <div className="modal-body">
                    <h2>{property.title}</h2>
                    <div className="modal-price">₹{property.price.toLocaleString()}/month</div>
                    <div className="modal-meta">
                        <div className="meta-item"><i className="fas fa-map-marker-alt"></i> {property.location}</div>
                        <div className="meta-item"><i className="fas fa-door-open"></i> {property.bedrooms} Bedrooms</div>
                        <div className="meta-item"><i className="fas fa-shower"></i> {property.bathrooms} Bathrooms</div>
                        <div className="meta-item"><i className="fas fa-ruler"></i> {property.area} sqft</div>
                    </div>
                    <div className="modal-amenities">
                        <h3>Amenities</h3>
                        <ul>
                            {property.amenities.map((a, i) => <li key={i}>{a}</li>)}
                        </ul>
                    </div>
                    <div className="modal-description">
                        <h3>Description</h3>
                        <p>{property.description}</p>
                    </div>
                    <div className="modal-landlord">
                        <h3>Landlord Information</h3>
                        <div className="landlord-info">
                            <div className="landlord-avatar">{landlordInitials}</div>
                            <div>
                                <p className="landlord-name">{property.landlord.name}</p>
                                <p className="landlord-contact"><i className="fas fa-phone"></i> {property.landlord.phone}</p>
                                <p className="landlord-contact"><i className="fas fa-envelope"></i> {property.landlord.email}</p>
                            </div>
                        </div>
                    </div>
                    <div className="modal-actions">
                        <button className="btn btn-primary" onClick={handleContact}>
                            <i className="fas fa-phone"></i> Contact Landlord
                        </button>
                        <button className="btn btn-secondary" onClick={handleShare}>
                            <i className="fas fa-share-alt"></i> Share
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertyModal;
