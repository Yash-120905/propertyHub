const mongoose = require('mongoose');
require('dotenv').config();
const Property = require('./models/Property');
const connectDB = require('./config/db');

// Same sample data from the original script.js
const sampleProperties = [
    {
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
        landlord: { name: "Rajesh Kumar", phone: "9876543210", email: "rajesh@email.com" }
    },
    {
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
        landlord: { name: "Priya Singh", phone: "9876543211", email: "priya@email.com" }
    },
    {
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
        landlord: { name: "Amit Patel", phone: "9876543212", email: "amit@email.com" }
    },
    {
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
        landlord: { name: "Deepak Verma", phone: "9876543213", email: "deepak@email.com" }
    },
    {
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
        landlord: { name: "Neha Desai", phone: "9876543214", email: "neha@email.com" }
    },
    {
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
        landlord: { name: "Vikram Singh", phone: "9876543215", email: "vikram@email.com" }
    },
    {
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
        landlord: { name: "Sneha Reddy", phone: "9876543216", email: "sneha@email.com" }
    },
    {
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
        landlord: { name: "Carlos Silva", phone: "9876543217", email: "carlos@email.com" }
    },
    {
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
        landlord: { name: "Ananya Kulkarni", phone: "9876543218", email: "ananya@email.com" }
    },
    {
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
        landlord: { name: "Sameer Malhotra", phone: "9876543219", email: "sameer@email.com" }
    }
];

const seedDB = async () => {
    try {
        await connectDB();

        // Clear existing properties
        await Property.deleteMany({});
        console.log('🗑️  Cleared existing properties');

        // Insert sample properties
        const inserted = await Property.insertMany(sampleProperties);
        console.log(`✅ Seeded ${inserted.length} properties successfully!`);

        // List them
        inserted.forEach(p => {
            console.log(`   📍 ${p.title} - ₹${p.price}/month`);
        });

        process.exit(0);
    } catch (error) {
        console.error('❌ Seed error:', error);
        process.exit(1);
    }
};

seedDB();
