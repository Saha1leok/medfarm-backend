const Product = require('../models/Product');

exports.getAllProducts = async (req, res, next) => {
    try {
        const { category, search } = req.query;
        let query = {};

        if (category) {
            query.category = category;
        }

        if (search) {
            query.name = { $regex: search, $options: 'i' };
        }

        const products = await Product.find(query).sort({ createdAt: -1 });
        res.json(products);
    } catch (error) {
        next(error);
    }
};

exports.getProductById = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ error: 'Товар не найден' });
        }
        res.json(product);
    } catch (error) {
        next(error);
    }
};

exports.createProduct = async (req, res, next) => {
    try {
        const { name, description, price, category, icon, stock, prescription } = req.body;

        if (!name || !description || !price || !category) {
            return res.status(400).json({ error: 'Заполните все обязательные поля' });
        }

        const newProduct = await Product.create({
            name,
            description,
            price,
            category,
            icon: icon || '💊',
            stock: stock || 0,
            prescription: prescription || false
        });

        res.status(201).json(newProduct);
    } catch (error) {
        next(error);
    }
};

exports.updateProduct = async (req, res, next) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({ error: 'Товар не найден' });
        }

        res.json(updatedProduct);
    } catch (error) {
        next(error);
    }
};

exports.deleteProduct = async (req, res, next) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);

        if (!deletedProduct) {
            return res.status(404).json({ error: 'Товар не найден' });
        }

        res.json({ message: 'Товар успешно удалён' });
    } catch (error) {
        next(error);
    }
};
