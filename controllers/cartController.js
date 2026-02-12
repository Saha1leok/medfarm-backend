const Cart = require('../models/Cart');
const Product = require('../models/Product');

exports.getCart = async (req, res, next) => {
    try {
        let cart = await Cart.findOne({ userId: req.user.id }).populate('items.productId');
        
        if (!cart) {
            // Create empty cart if doesn't exist
            cart = await Cart.create({ 
                userId: req.user.id, 
                items: [] 
            });
            return res.json([]);
        }

        // Filter out items where product no longer exists
        const validItems = cart.items.filter(item => item.productId != null);
        
        if (validItems.length !== cart.items.length) {
            cart.items = validItems;
            await cart.save();
        }

        const formattedCart = validItems.map(item => ({
            productId: item.productId._id,
            quantity: item.quantity,
            product: item.productId
        }));

        res.json(formattedCart);
    } catch (error) {
        next(error);
    }
};

exports.addToCart = async (req, res, next) => {
    try {
        const { productId, quantity } = req.body;

        if (!productId) {
            return res.status(400).json({ error: 'ID товара обязателен' });
        }

        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ error: 'Товар не найден' });
        }

        if (product.stock < (quantity || 1)) {
            return res.status(400).json({ error: 'Недостаточно товара на складе' });
        }

        let cart = await Cart.findOne({ userId: req.user.id });

        if (!cart) {
            cart = await Cart.create({
                userId: req.user.id,
                items: [{ productId, quantity: quantity || 1 }]
            });
        } else {
            const existingItemIndex = cart.items.findIndex(
                item => item.productId.toString() === productId
            );

            if (existingItemIndex > -1) {
                cart.items[existingItemIndex].quantity += (quantity || 1);
            } else {
                cart.items.push({ productId, quantity: quantity || 1 });
            }

            cart.updatedAt = Date.now();
            await cart.save();
        }

        await cart.populate('items.productId');

        const formattedCart = cart.items.map(item => ({
            productId: item.productId._id,
            quantity: item.quantity,
            product: item.productId
        }));

        res.status(201).json(formattedCart);
    } catch (error) {
        next(error);
    }
};

exports.updateCartItem = async (req, res, next) => {
    try {
        const { productId } = req.params;
        const { quantity } = req.body;

        if (!quantity || quantity < 1) {
            return res.status(400).json({ error: 'Количество должно быть больше 0' });
        }

        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ error: 'Товар не найден' });
        }

        if (product.stock < quantity) {
            return res.status(400).json({ error: 'Недостаточно товара на складе' });
        }

        const cart = await Cart.findOne({ userId: req.user.id });
        if (!cart) {
            return res.status(404).json({ error: 'Корзина пуста' });
        }

        const itemIndex = cart.items.findIndex(
            item => item.productId.toString() === productId
        );

        if (itemIndex === -1) {
            return res.status(404).json({ error: 'Товар не найден в корзине' });
        }

        cart.items[itemIndex].quantity = quantity;
        cart.updatedAt = Date.now();
        await cart.save();
        await cart.populate('items.productId');

        const formattedCart = cart.items.map(item => ({
            productId: item.productId._id,
            quantity: item.quantity,
            product: item.productId
        }));

        res.json(formattedCart);
    } catch (error) {
        next(error);
    }
};

exports.removeFromCart = async (req, res, next) => {
    try {
        const { productId } = req.params;

        const cart = await Cart.findOne({ userId: req.user.id });
        if (!cart) {
            return res.status(404).json({ error: 'Корзина пуста' });
        }

        cart.items = cart.items.filter(
            item => item.productId.toString() !== productId
        );
        cart.updatedAt = Date.now();
        await cart.save();
        await cart.populate('items.productId');

        const formattedCart = cart.items.map(item => ({
            productId: item.productId._id,
            quantity: item.quantity,
            product: item.productId
        }));

        res.json(formattedCart);
    } catch (error) {
        next(error);
    }
};

exports.clearCart = async (req, res, next) => {
    try {
        await Cart.findOneAndDelete({ userId: req.user.id });
        res.json({ message: 'Корзина очищена' });
    } catch (error) {
        next(error);
    }
};
