const mongoose = require('mongoose');

const PropertySchema = new mongoose.Schema({
    title: { type: String, required: true },
    type: { type: String, required: true, enum: ['Apartment', 'Villa', 'Penthouse', 'Plot'] },
    location: { type: String, required: true },
    price: { type: Number, required: true },
    beds: { type: Number, default: 0 },
    sqft: { type: Number, required: true },
    owner: { type: String, required: true },
    image: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Property', PropertySchema);