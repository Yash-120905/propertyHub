import { useState, useEffect, useCallback } from 'react';
import { propertiesAPI, favoritesAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import Hero from '../components/Hero';
import Filters from '../components/Filters';
import PropertyGrid from '../components/PropertyGrid';
import PropertyModal from '../components/PropertyModal';
import PostPropertyModal from '../components/PostPropertyModal';
import Footer from '../components/Footer';

const Home = ({ onSearch, searchTrigger }) => {
    const { user } = useAuth();
    const { showToast } = useToast();

    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [favorites, setFavorites] = useState([]);
    const [showingFavorites, setShowingFavorites] = useState(false);
    const [selectedProperty, setSelectedProperty] = useState(null);
    const [postModalOpen, setPostModalOpen] = useState(false);
    const [filters, setFilters] = useState({
        search: '', price: '', type: '', bedrooms: '', sort: ''
    });

    // Fetch properties
    const fetchProperties = useCallback(async (filterParams = {}) => {
        try {
            const params = {};
            if (filterParams.search) params.search = filterParams.search;
            if (filterParams.type) params.type = filterParams.type;
            if (filterParams.bedrooms) params.bedrooms = filterParams.bedrooms;
            if (filterParams.sort) params.sort = filterParams.sort;
            if (filterParams.price) {
                const [min, max] = filterParams.price.split('-');
                params.minPrice = min;
                if (max !== 'Infinity') params.maxPrice = max;
            }

            const res = await propertiesAPI.getAll(params);
            setProperties(res.data);
        } catch (error) {
            showToast('Error loading properties', 'error');
        } finally {
            setLoading(false);
        }
    }, [showToast]);

    // Fetch favorites
    const fetchFavorites = useCallback(async () => {
        if (!user) {
            setFavorites([]);
            return;
        }
        try {
            const res = await favoritesAPI.getAll();
            const favIds = res.data.map(p => p._id);
            setFavorites(favIds);
            localStorage.setItem('favoriteCount', favIds.length);
            window.dispatchEvent(new Event('favoritesUpdated'));
        } catch {
            // Silently fail for favorites
        }
    }, [user]);

    // Initial load
    useEffect(() => {
        fetchProperties();
        fetchFavorites();
    }, [fetchProperties, fetchFavorites]);

    // Handle search from navbar/hero
    useEffect(() => {
        if (searchTrigger === undefined) return;
        
        const handler = (searchValue) => {
            if (searchValue === '__favorites__') {
                handleShowFavorites();
                return;
            }
            setShowingFavorites(false);
            const newFilters = { ...filters, search: searchValue };
            setFilters(newFilters);
            fetchProperties(newFilters);
        };
        
        handler(searchTrigger);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchTrigger]);

    // Listen for post modal open event
    useEffect(() => {
        const handler = () => setPostModalOpen(true);
        window.addEventListener('openPostModal', handler);
        return () => window.removeEventListener('openPostModal', handler);
    }, []);

    // Filter change
    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
        setShowingFavorites(false);
        fetchProperties(newFilters);
    };

    // Clear filters
    const handleClearFilters = () => {
        const cleared = { search: '', price: '', type: '', bedrooms: '', sort: '' };
        setFilters(cleared);
        setShowingFavorites(false);
        fetchProperties(cleared);
    };

    // Toggle favorite
    const handleToggleFavorite = async (propertyId) => {
        if (!user) {
            showToast('Please login to save favorites', 'error');
            return;
        }
        try {
            const res = await favoritesAPI.toggle(propertyId);
            const newFavs = res.data.favorites;
            setFavorites(newFavs);
            localStorage.setItem('favoriteCount', newFavs.length);
            window.dispatchEvent(new Event('favoritesUpdated'));

            if (showingFavorites) {
                // Refresh favorites view
                const favRes = await favoritesAPI.getAll();
                setProperties(favRes.data);
                if (favRes.data.length === 0) {
                    handleClearFilters();
                    showToast('No favorites left, showing all properties', 'success');
                }
            }
        } catch {
            showToast('Error updating favorites', 'error');
        }
    };

    // Show favorites
    const handleShowFavorites = async () => {
        if (!user) {
            showToast('Please login to view favorites', 'error');
            return;
        }
        try {
            const res = await favoritesAPI.getAll();
            if (res.data.length === 0) {
                showToast('No favorites yet! Click ❤️ on a property to add it.', 'error');
                return;
            }
            setProperties(res.data);
            setShowingFavorites(true);
            showToast(`Showing ${res.data.length} favorite${res.data.length > 1 ? 's' : ''}`, 'success');
        } catch {
            showToast('Error loading favorites', 'error');
        }
    };

    // Hero search
    const handleHeroSearch = (searchValue) => {
        const newFilters = { ...filters, search: searchValue };
        setFilters(newFilters);
        setShowingFavorites(false);
        fetchProperties(newFilters);
    };

    return (
        <>
            <Hero onSearch={handleHeroSearch} />
            <Filters
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
            />
            <main className="main-container">
                <PropertyGrid
                    properties={properties}
                    favorites={favorites}
                    onToggleFavorite={handleToggleFavorite}
                    onViewDetails={setSelectedProperty}
                    loading={loading}
                    showingFavorites={showingFavorites}
                    onShowAll={handleClearFilters}
                />
            </main>

            <PropertyModal
                property={selectedProperty}
                isOpen={!!selectedProperty}
                onClose={() => setSelectedProperty(null)}
                isFavorited={selectedProperty ? favorites.includes(selectedProperty._id) : false}
                onToggleFavorite={handleToggleFavorite}
            />

            <PostPropertyModal
                isOpen={postModalOpen}
                onClose={() => setPostModalOpen(false)}
                onPropertyCreated={() => fetchProperties(filters)}
            />

            <Footer />
        </>
    );
};

export default Home;
