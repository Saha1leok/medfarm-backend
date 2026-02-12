const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/medfarm', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log(`✅ MongoDB подключена: ${conn.connection.host}`);
    } catch (error) {
        console.error('❌ Ошибка подключения к MongoDB:', error.message);
        console.log('⚠️  Используйте MongoDB локально или обновите MONGODB_URI в .env файле');
        process.exit(1);
    }
};

module.exports = connectDB;
