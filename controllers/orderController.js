const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

exports.createOrder = async (req, res, next) => {
    try {
        const cart = await Cart.findOne({ userId: req.user.id }).populate('items.productId');

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ error: 'Корзина пуста' });
        }

        const { address, deliveryMethod, paymentMethod } = req.body;

        if (!address) {
            return res.status(400).json({ error: 'Адрес доставки обязателен' });
        }

        // Check stock availability
        for (const item of cart.items) {
            if (item.productId.stock < item.quantity) {
                return res.status(400).json({ 
                    error: `Недостаточно товара "${item.productId.name}" на складе` 
                });
            }
        }

        const orderItems = cart.items.map(item => ({
            productId: item.productId._id,
            productName: item.productId.name,
            price: item.productId.price,
            quantity: item.quantity
        }));

        const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const deliveryFee = deliveryMethod === 'express' ? 1000 : 500;
        const total = subtotal + deliveryFee;

        const newOrder = await Order.create({
            userId: req.user.id,
            items: orderItems,
            subtotal,
            deliveryFee,
            total,
            address,
            deliveryMethod: deliveryMethod || 'standard',
            paymentMethod: paymentMethod || 'card',
            paymentStatus: 'pending',
            status: 'pending'
        });

        // Decrease stock
        for (const item of cart.items) {
            await Product.findByIdAndUpdate(
                item.productId._id,
                { $inc: { stock: -item.quantity } }
            );
        }

        // Clear cart
        await Cart.findOneAndDelete({ userId: req.user.id });

        res.status(201).json(newOrder);
    } catch (error) {
        next(error);
    }
};

exports.getAllOrders = async (req, res, next) => {
    try {
        let orders;

        if (req.user.role === 'admin') {
            orders = await Order.find()
                .populate('userId', 'name email phone')
                .sort({ createdAt: -1 });

            orders = orders.map(order => ({
                ...order.toObject(),
                userName: order.userId.name,
                userEmail: order.userId.email,
                userPhone: order.userId.phone
            }));
        } else {
            orders = await Order.find({ userId: req.user.id })
                .sort({ createdAt: -1 });
        }

        res.json(orders);
    } catch (error) {
        next(error);
    }
};

exports.getOrderById = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id).populate('userId', 'name email phone');

        if (!order) {
            return res.status(404).json({ error: 'Заказ не найден' });
        }

        if (req.user.role !== 'admin' && order.userId._id.toString() !== req.user.id) {
            return res.status(403).json({ error: 'Доступ запрещён' });
        }

        res.json(order);
    } catch (error) {
        next(error);
    }
};

exports.updateOrderStatus = async (req, res, next) => {
    try {
        const { status } = req.body;

        if (!['pending', 'processing', 'completed', 'cancelled'].includes(status)) {
            return res.status(400).json({ error: 'Неверный статус заказа' });
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );

        if (!order) {
            return res.status(404).json({ error: 'Заказ не найден' });
        }

        res.json(order);
    } catch (error) {
        next(error);
    }
};

exports.updatePaymentStatus = async (req, res, next) => {
    try {
        const { paymentStatus } = req.body;

        if (!['pending', 'paid', 'failed'].includes(paymentStatus)) {
            return res.status(400).json({ error: 'Неверный статус оплаты' });
        }

        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ error: 'Заказ не найден' });
        }

        // Only order owner or admin can update payment status
        if (req.user.role !== 'admin' && order.userId.toString() !== req.user.id) {
            return res.status(403).json({ error: 'Доступ запрещён' });
        }

        order.paymentStatus = paymentStatus;
        
        // If payment is successful, update order status to processing
        if (paymentStatus === 'paid' && order.status === 'pending') {
            order.status = 'processing';
        }

        await order.save();

        res.json(order);
    } catch (error) {
        next(error);
    }
};

exports.cancelOrder = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ error: 'Заказ не найден' });
        }

        // Only order owner or admin can cancel
        if (req.user.role !== 'admin' && order.userId.toString() !== req.user.id) {
            return res.status(403).json({ error: 'Доступ запрещён' });
        }

        // Can't cancel completed orders
        if (order.status === 'completed') {
            return res.status(400).json({ error: 'Нельзя отменить выполненный заказ' });
        }

        // Return stock
        for (const item of order.items) {
            await Product.findByIdAndUpdate(
                item.productId,
                { $inc: { stock: item.quantity } }
            );
        }

        order.status = 'cancelled';
        await order.save();

        res.json(order);
    } catch (error) {
        next(error);
    }
};
