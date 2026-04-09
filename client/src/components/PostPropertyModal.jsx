import { useState, useEffect } from 'react';
import { propertiesAPI } from '../api/api';
import { useToast } from './Toast';

const PostPropertyModal = ({ isOpen, onClose, onPropertyCreated }) => {
    const { showToast } = useToast();
    const [formData, setFormData] = useState({
        title: '', location: '', price: '', type: '',
        bedrooms: '', bathrooms: '', area: '',
        description: '', image: '',
        landlordName: '', landlordPhone: '', landlordEmail: '',
        amenities: []
    });
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);

    // Close on Escape
    useEffect(() => {
        const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
        if (isOpen) {
            document.addEventListener('keydown', handleKey);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleKey);
            document.body.style.overflow = 'auto';
        };
    }, [isOpen, onClose]);

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors(prev => ({ ...prev, [field]: false }));
    };

    const toggleAmenity = (amenity) => {
        setFormData(prev => ({
            ...prev,
            amenities: prev.amenities.includes(amenity)
                ? prev.amenities.filter(a => a !== amenity)
                : [...prev.amenities, amenity]
        }));
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.title.trim()) newErrors.title = true;
        if (!formData.location.trim()) newErrors.location = true;
        if (!formData.price || parseInt(formData.price) <= 0) newErrors.price = true;
        if (!formData.type) newErrors.type = true;
        if (!formData.bedrooms || parseInt(formData.bedrooms) < 1) newErrors.bedrooms = true;
        if (!formData.bathrooms || parseInt(formData.bathrooms) < 1) newErrors.bathrooms = true;
        if (!formData.area || parseInt(formData.area) < 1) newErrors.area = true;
        if (!formData.description.trim()) newErrors.description = true;
        if (!formData.landlordName.trim()) newErrors.landlordName = true;
        if (!/^[0-9]{10}$/.test(formData.landlordPhone)) newErrors.landlordPhone = true;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.landlordEmail)) newErrors.landlordEmail = true;
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) {
            showToast('Please fix the errors in the form', 'error');
            return;
        }

        setSubmitting(true);
        try {
            const propertyData = {
                title: formData.title,
                location: formData.location,
                price: parseInt(formData.price),
                type: formData.type,
                bedrooms: parseInt(formData.bedrooms),
                bathrooms: parseInt(formData.bathrooms),
                area: parseInt(formData.area),
                description: formData.description,
                image: formData.image || undefined,
                amenities: formData.amenities,
                landlord: {
                    name: formData.landlordName,
                    phone: formData.landlordPhone,
                    email: formData.landlordEmail
                }
            };

            const res = await propertiesAPI.create(propertyData);
            showToast(res.data.message, 'success');
            onPropertyCreated();
            resetForm();
            onClose();
        } catch (error) {
            showToast(error.response?.data?.message || 'Error posting property', 'error');
        } finally {
            setSubmitting(false);
        }
    };

    const resetForm = () => {
        setFormData({
            title: '', location: '', price: '', type: '',
            bedrooms: '', bathrooms: '', area: '',
            description: '', image: '',
            landlordName: '', landlordPhone: '', landlordEmail: '',
            amenities: []
        });
        setErrors({});
    };

    if (!isOpen) return null;

    const amenityOptions = ['WiFi', 'Parking', 'AC', 'Gym', 'Pool', 'Security'];

    return (
        <div className="modal active" role="dialog" aria-modal="true" onClick={(e) => {
            if (e.target.classList.contains('modal')) { onClose(); resetForm(); }
        }}>
            <div className="modal-content post-property-modal">
                <button className="modal-close" onClick={() => { onClose(); resetForm(); }} aria-label="Close modal">&times;</button>
                <h2>Post a New Property</h2>
                <form onSubmit={handleSubmit} noValidate>
                    <div className={`form-group ${errors.title ? 'invalid' : ''}`}>
                        <label htmlFor="propTitle">Property Title</label>
                        <input type="text" id="propTitle" placeholder="e.g., Beautiful 2 BHK near Metro"
                            value={formData.title} onChange={(e) => handleChange('title', e.target.value)} />
                        <span className="form-error">Please enter a property title</span>
                    </div>

                    <div className={`form-group ${errors.location ? 'invalid' : ''}`}>
                        <label htmlFor="propLocation">Location</label>
                        <input type="text" id="propLocation" placeholder="e.g., Whitefield, Bangalore"
                            value={formData.location} onChange={(e) => handleChange('location', e.target.value)} />
                        <span className="form-error">Please enter a location</span>
                    </div>

                    <div className="form-row">
                        <div className={`form-group ${errors.price ? 'invalid' : ''}`}>
                            <label htmlFor="propPrice">Price (₹/month)</label>
                            <input type="number" id="propPrice" min="0" placeholder="e.g., 25000"
                                value={formData.price} onChange={(e) => handleChange('price', e.target.value)} />
                            <span className="form-error">Please enter a valid price</span>
                        </div>
                        <div className={`form-group ${errors.type ? 'invalid' : ''}`}>
                            <label htmlFor="propType">Property Type</label>
                            <select id="propType" value={formData.type}
                                onChange={(e) => handleChange('type', e.target.value)}>
                                <option value="">Select Type</option>
                                <option value="apartment">Apartment</option>
                                <option value="house">House</option>
                                <option value="villa">Villa</option>
                                <option value="studio">Studio</option>
                            </select>
                            <span className="form-error">Please select a property type</span>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className={`form-group ${errors.bedrooms ? 'invalid' : ''}`}>
                            <label htmlFor="propBedrooms">Bedrooms</label>
                            <input type="number" id="propBedrooms" min="1" placeholder="e.g., 2"
                                value={formData.bedrooms} onChange={(e) => handleChange('bedrooms', e.target.value)} />
                            <span className="form-error">Enter at least 1 bedroom</span>
                        </div>
                        <div className={`form-group ${errors.bathrooms ? 'invalid' : ''}`}>
                            <label htmlFor="propBathrooms">Bathrooms</label>
                            <input type="number" id="propBathrooms" min="1" placeholder="e.g., 1"
                                value={formData.bathrooms} onChange={(e) => handleChange('bathrooms', e.target.value)} />
                            <span className="form-error">Enter at least 1 bathroom</span>
                        </div>
                        <div className={`form-group ${errors.area ? 'invalid' : ''}`}>
                            <label htmlFor="propArea">Area (sqft)</label>
                            <input type="number" id="propArea" min="1" placeholder="e.g., 1200"
                                value={formData.area} onChange={(e) => handleChange('area', e.target.value)} />
                            <span className="form-error">Please enter the area</span>
                        </div>
                    </div>

                    <div className={`form-group ${errors.description ? 'invalid' : ''}`}>
                        <label htmlFor="propDescription">Description</label>
                        <textarea id="propDescription" placeholder="Describe the property..." rows="4"
                            value={formData.description} onChange={(e) => handleChange('description', e.target.value)}></textarea>
                        <span className="form-error">Please add a description</span>
                    </div>

                    <div className="form-group">
                        <label>Amenities</label>
                        <div className="amenities-checkbox">
                            {amenityOptions.map(amenity => (
                                <label key={amenity}>
                                    <input type="checkbox"
                                        checked={formData.amenities.includes(amenity)}
                                        onChange={() => toggleAmenity(amenity)}
                                    /> {amenity}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="propImage">Image URL</label>
                        <input type="url" id="propImage" placeholder="https://example.com/image.jpg"
                            value={formData.image} onChange={(e) => handleChange('image', e.target.value)} />
                    </div>

                    <div className={`form-group ${errors.landlordName ? 'invalid' : ''}`}>
                        <label htmlFor="landlordName">Your Name</label>
                        <input type="text" id="landlordName" placeholder="Full Name"
                            value={formData.landlordName} onChange={(e) => handleChange('landlordName', e.target.value)} />
                        <span className="form-error">Please enter your name</span>
                    </div>

                    <div className="form-row">
                        <div className={`form-group ${errors.landlordPhone ? 'invalid' : ''}`}>
                            <label htmlFor="landlordPhone">Phone</label>
                            <input type="tel" id="landlordPhone" placeholder="9876543210"
                                value={formData.landlordPhone} onChange={(e) => handleChange('landlordPhone', e.target.value)} />
                            <span className="form-error">Enter a valid 10-digit phone number</span>
                        </div>
                        <div className={`form-group ${errors.landlordEmail ? 'invalid' : ''}`}>
                            <label htmlFor="landlordEmail">Email</label>
                            <input type="email" id="landlordEmail" placeholder="you@example.com"
                                value={formData.landlordEmail} onChange={(e) => handleChange('landlordEmail', e.target.value)} />
                            <span className="form-error">Enter a valid email address</span>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
                        {submitting ? 'Posting...' : 'Post Property'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PostPropertyModal;
