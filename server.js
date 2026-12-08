const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const path = require('path');
const { MongoMemoryServer } = require('mongodb-memory-server');
require('dotenv').config();

// Load Models
const User = require('./models/User');
const Property = require('./models/Property');
const Inquiry = require('./models/Inquiry');

const app = express();
app.use(cors());
app.use(express.json());

// Serve static frontend from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Seed Default Data Function
async function seedDefaultCatalog() {
    const propertyCount = await Property.countDocuments();
    if (propertyCount === 0) {
        const defaultProperties = [
            { title: "Skyline Luxury Penthouse", type: "Penthouse", location: "Worli, Mumbai", price: 45000000, beds: 4, sqft: 3200, owner: "Anand Verma", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80" },
            { title: "Greenfield Garden Villa", type: "Villa", location: "Jubilee Hills, Hyderabad", price: 28000000, beds: 3, sqft: 2400, owner: "Priya Reddy", image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80" },
            { title: "Urban Height Apartment", type: "Apartment", location: "Whitefield, Bengaluru", price: 8500000, beds: 2, sqft: 1250, owner: "Kiran Kumar", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80" },
            { title: "Elysium Beachfront Haven", type: "Villa", location: "Anjuna, Goa", price: 65000000, beds: 5, sqft: 4500, owner: "Siddharth Roy", image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80" },
            { title: "Silicon Hub Residency", type: "Apartment", location: "Outer Ring Road, Bengaluru", price: 11000000, beds: 3, sqft: 1550, owner: "Meera Nair", image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80" },
            { title: "Royal Palms Gated Plot", type: "Plot", location: "East Coast Road, Chennai", price: 9500000, beds: 0, sqft: 2400, owner: "Venkatesh Iyer", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80" },
            { title: "The Grand Regent Duplex", type: "Penthouse", location: "Golf Course Road, Gurugram", price: 38000000, beds: 4, sqft: 3100, owner: "Vikramjit Singh", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80" },
            { title: "Serene Hilltop Cottage", type: "Villa", location: "Kodaikanal, Tamil Nadu", price: 17500000, beds: 3, sqft: 2100, owner: "David Miller", image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80" },
            { title: "Metropolis Smart Towers", type: "Apartment", location: "HITEC City, Hyderabad", price: 13500000, beds: 2, sqft: 1380, owner: "Sunita Agarwal", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80" },
            { title: "Heritage Colonial Estate", type: "Villa", location: "Alipore, Kolkata", price: 52000000, beds: 6, sqft: 5200, owner: "Debashis Banerjee", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" }
        ];
        await Property.insertMany(defaultProperties);
        console.log('✨ Seeded default 10 properties into database!');
    }

    const email = process.env.ADMIN_EMAIL?.trim();
const password = process.env.ADMIN_PASSWORD;

if (email && password) {
    const existingUser = await User.findOne({ email });

    if (!existingUser) {
        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({
            name: 'Global Admin',
            email,
            password: hashedPassword,
            role: 'admin'
        });
    }
}
    }

// Start Server & Connect DB
// Start Server
async function startServer() {
    try {
        let mongoUri = process.env.MONGO_URI;

        if (!mongoUri) {
            const mongoServer = await MongoMemoryServer.create({
                binary: {
                    arch: 'x64',
                    version: '7.0.14'
                }
            });
            mongoUri = mongoServer.getUri();
        }

        await mongoose.connect(mongoUri);
        console.log('✅ Connected to MongoDB Database!');
        
        await seedDefaultCatalog();

        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => {
            console.log(`🚀 EstateVista Server live on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.log('❌ Database Connection Error:', err);
    }
}

// --- REST API ENDPOINTS ---

// 1. Register User
app.post('/api/auth/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existing = await User.findOne({ email });
        if (existing) return res.status(400).json({ success: false, message: 'Email already registered.' });

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hashedPassword, role: 'user' });
        res.json({ success: true, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Registration failed.' });
    }
});

// 2. Login User
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ success: false, message: 'User not found.' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ success: false, message: 'Incorrect password.' });

        res.json({ success: true, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error during login.' });
    }
});

// 3. Get All Properties
app.get('/api/properties', async (req, res) => {
    try {
        const properties = await Property.find().sort({ createdAt: -1 });
        res.json(properties);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching properties.' });
    }
});

// 4. Create New Property (Admin)
app.post('/api/properties', async (req, res) => {
    try {
        const newProperty = await Property.create(req.body);
        res.json(newProperty);
    } catch (err) {
        res.status(400).json({ message: 'Failed to create property.' });
    }
});

// 5. Update Property (Admin)
app.put('/api/properties/:id', async (req, res) => {
    try {
        const updated = await Property.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: 'Failed to update property.' });
    }
});

// 6. Delete Property (Admin)
app.delete('/api/properties/:id', async (req, res) => {
    try {
        await Property.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch (err) {
        res.status(400).json({ message: 'Failed to delete property.' });
    }
});

// 7. Get All Inquiries (Admin)
app.get('/api/inquiries', async (req, res) => {
    try {
        const inquiries = await Inquiry.find().sort({ createdAt: -1 });
        res.json(inquiries);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching inquiries.' });
    }
});

// 8. Submit Contact Inquiry
app.post('/api/inquiries', async (req, res) => {
    try {
        const inquiry = await Inquiry.create(req.body);
        res.json({ success: true, inquiry });
    } catch (err) {
        res.status(400).json({ message: 'Failed to submit inquiry.' });
    }
});

startServer();