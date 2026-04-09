const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Property title is required'],
        trim: true
    },
    location: {
        type: String,
        required: [true, 'Location is required'],
        trim: true
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price cannot be negative']
    },
    type: {
        type: String,
        required: [true, 'Property type is required'],
        enum: ['apartment', 'house', 'villa', 'studio']
    },
    bedrooms: {
        type: Number,
        required: [true, 'Number of bedrooms is required'],
        min: 1
    },
    bathrooms: {
        type: Number,
        required: [true, 'Number of bathrooms is required'],
        min: 1
    },
    area: {
        type: Number,
        required: [true, 'Area is required'],
        min: 1
    },
    image: {
        type: String,
        default: 'https://via.placeholder.com/400x300?text=Property+Image'
    },
    description: {
        type: String,
        required: [true, 'Description is required']
    },
    amenities: [{
        type: String
    }],
    landlord: {
        name: { type: String, required: true },
        phone: { type: String, required: true },
        email: { type: String, required: true }
    },
    postedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    }
}, {
    timestamps: true
});

// Text index for search
propertySchema.index({ title: 'text', location: 'text', description: 'text' });

module.exports = mongoose.model('Property', propertySchema);
