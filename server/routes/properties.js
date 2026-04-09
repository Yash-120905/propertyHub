const express = require('express');
const { body, validationResult } = require('express-validator');
const Property = require('../models/Property');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// ==================== GET ALL PROPERTIES ==================== //
// GET /api/properties?search=&type=&minPrice=&maxPrice=&bedrooms=&sort=
router.get('/', async (req, res) => {
    try {
        const { search, type, minPrice, maxPrice, bedrooms, sort } = req.query;
        
        let query = {};

        // Search filter (title, location, description)
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { location: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        // Type filter
        if (type) {
            query.type = type;
        }

        // Price range filter
        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = parseInt(minPrice);
            if (maxPrice) query.price.$lte = parseInt(maxPrice);
        }

        // Bedrooms filter
        if (bedrooms) {
            if (parseInt(bedrooms) >= 4) {
                query.bedrooms = { $gte: 4 };
            } else {
                query.bedrooms = parseInt(bedrooms);
            }
        }

        // Sort
        let sortOption = { createdAt: -1 }; // Default: newest first
        if (sort) {
            switch (sort) {
                case 'price-low':
                    sortOption = { price: 1 };
                    break;
                case 'price-high':
                    sortOption = { price: -1 };
                    break;
                case 'area-low':
                    sortOption = { area: 1 };
                    break;
                case 'area-high':
                    sortOption = { area: -1 };
                    break;
                case 'bedrooms':
                    sortOption = { bedrooms: -1 };
                    break;
            }
        }

        const properties = await Property.find(query).sort(sortOption);
        res.json(properties);
    } catch (error) {
        console.error('Get properties error:', error);
        res.status(500).json({ message: 'Server error fetching properties' });
    }
});

// ==================== GET SINGLE PROPERTY ==================== //
// GET /api/properties/:id
router.get('/:id', async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (!property) {
            return res.status(404).json({ message: 'Property not found' });
        }
        res.json(property);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// ==================== CREATE PROPERTY ==================== //
// POST /api/properties (protected)
router.post('/', auth, [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('location').trim().notEmpty().withMessage('Location is required'),
    body('price').isNumeric().withMessage('Price must be a number'),
    body('type').isIn(['apartment', 'house', 'villa', 'studio']).withMessage('Invalid property type'),
    body('bedrooms').isInt({ min: 1 }).withMessage('At least 1 bedroom required'),
    body('bathrooms').isInt({ min: 1 }).withMessage('At least 1 bathroom required'),
    body('area').isInt({ min: 1 }).withMessage('Area is required'),
    body('description').trim().notEmpty().withMessage('Description is required')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                message: errors.array()[0].msg,
                errors: errors.array() 
            });
        }

        const property = new Property({
            ...req.body,
            postedBy: req.user._id
        });

        await property.save();
        res.status(201).json({ 
            message: `Property "${property.title}" posted successfully!`,
            property 
        });
    } catch (error) {
        console.error('Create property error:', error);
        res.status(500).json({ message: 'Server error creating property' });
    }
});

// ==================== DELETE PROPERTY ==================== //
// DELETE /api/properties/:id (protected)
router.delete('/:id', auth, async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (!property) {
            return res.status(404).json({ message: 'Property not found' });
        }

        // Only allow owner to delete (or if no owner — seeded data)
        if (property.postedBy && property.postedBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to delete this property' });
        }

        await Property.findByIdAndDelete(req.params.id);
        res.json({ message: 'Property deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// ==================== GET FAVORITES ==================== //
// GET /api/favorites (protected)
router.get('/user/favorites', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate('favorites');
        res.json(user.favorites);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// ==================== TOGGLE FAVORITE ==================== //
// PUT /api/favorites/:id (protected)
router.put('/user/favorites/:id', auth, async (req, res) => {
    try {
        const propertyId = req.params.id;
        const user = await User.findById(req.user._id);

        const index = user.favorites.indexOf(propertyId);
        let action;

        if (index > -1) {
            user.favorites.splice(index, 1);
            action = 'removed';
        } else {
            // Verify property exists
            const property = await Property.findById(propertyId);
            if (!property) {
                return res.status(404).json({ message: 'Property not found' });
            }
            user.favorites.push(propertyId);
            action = 'added';
        }

        await user.save();
        res.json({ 
            message: `Property ${action} ${action === 'added' ? 'to' : 'from'} favorites`,
            favorites: user.favorites,
            action
        });
    } catch (error) {
        console.error('Toggle favorite error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
