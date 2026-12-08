const mongoose = require('mongoose');

const InquirySchema = new mongoose.Schema({
    propertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Property' },
    propTitle: { type: String, required: true },
    userName: { type: String, required: true },
    phone: { type: String, required: true },
    msg: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Inquiry', InquirySchema);