const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const connectDB = require('./config/database');
const seedDatabase = require('./utils/seedDatabase');
const { errorLogger, errorHandler } = require('./middleware/errorHandler');

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const adminRoutes = require('./routes/adminRoutes');
const aiRoutes = require('./routes/aiRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

connectDB();

seedDatabase();

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/ai', aiRoutes);

app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'МедФарм+ API работает',
        timestamp: new Date().toISOString()
    });
});

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use(errorLogger);
app.use(errorHandler);

app.listen(PORT, () => {
    console.log('\n' + '='.repeat(60));
    console.log(`🚀 Сервер МедФарм+ запущен на порту ${PORT}`);
    console.log(`📍 API доступен по адресу: http://localhost:${PORT}/api`);
    console.log(`🌐 Веб-интерфейс: http://localhost:${PORT}`);
    console.log('\n👤 Тестовые аккаунты:');
    console.log(`   Админ: admin@medfarm.kz / admin123`);
    console.log(`   Юзер:  user@example.com / user123`);
    console.log('='.repeat(60) + '\n');
});

module.exports = app;
