const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    items: [{
        productId: { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'Product', 
            required: true 
        },
        productName: String,
        price: Number,
        quantity: Number
    }],
    subtotal: { 
        type: Number, 
        required: true 
    },
    deliveryFee: { 
        type: Number, 
        required: true 
    },
    total: { 
        type: Number, 
        required: true 
    },
    address: { 
        type: String, 
        required: true 
    },
    deliveryMethod: { 
        type: String, 
        enum: ['standard', 'express'], 
        default: 'standard' 
    },
    paymentMethod: { 
        type: String, 
        enum: ['card', 'cash', 'kaspi'], 
        default: 'card' 
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'failed'],
        default: 'pending'
    },
    status: { 
        type: String, 
        enum: ['pending', 'processing', 'completed', 'cancelled'], 
        default: 'pending' 
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
});

module.exports = mongoose.model('Order', orderSchema);
