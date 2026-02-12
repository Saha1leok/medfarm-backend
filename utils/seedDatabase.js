const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Product = require('../models/Product');

const seedDatabase = async () => {
    try {
        // Create admin user if doesn't exist
        const adminExists = await User.findOne({ email: 'admin@medfarm.kz' });

        if (!adminExists) {
            const adminPassword = await bcrypt.hash('admin123', 10);
            await User.create({
                email: 'admin@medfarm.kz',
                password: adminPassword,
                name: 'Администратор',
                role: 'admin',
                phone: '+77771234567'
            });

            const userPassword = await bcrypt.hash('user123', 10);
            await User.create({
                email: 'user@example.com',
                password: userPassword,
                name: 'Тестовый Пользователь',
                role: 'user',
                phone: '+77779876543'
            });

            console.log('✅ Тестовые пользователи созданы');
        }

        // Create sample products if database is empty
        const productsCount = await Product.countDocuments();

        if (productsCount === 0) {
            const sampleProducts = [
                {
                    name: 'Парацетамол',
                    description: 'Жаропонижающее и обезболивающее средство. Эффективен при головной боли, зубной боли и высокой температуре.',
                    price: 450,
                    category: 'pain',
                    icon: '💊',
                    stock: 100,
                    prescription: false
                },
                {
                    name: 'Ибупрофен',
                    description: 'Противовоспалительное средство. Помогает при боли, воспалении и жаре.',
                    price: 890,
                    category: 'pain',
                    icon: '💊',
                    stock: 80,
                    prescription: false
                },
                {
                    name: 'Аспирин',
                    description: 'Обезболивающее и жаропонижающее средство. Разжижает кровь.',
                    price: 320,
                    category: 'pain',
                    icon: '💊',
                    stock: 120,
                    prescription: false
                },
                {
                    name: 'Нурофен',
                    description: 'Сильное обезболивающее на основе ибупрофена.',
                    price: 1450,
                    category: 'pain',
                    icon: '💊',
                    stock: 60,
                    prescription: false
                },
                {
                    name: 'Колдрекс',
                    description: 'Комплексное средство от простуды. Снимает симптомы гриппа и ОРВИ.',
                    price: 1250,
                    category: 'cold',
                    icon: '🌡️',
                    stock: 60,
                    prescription: false
                },
                {
                    name: 'Терафлю',
                    description: 'Порошок от симптомов гриппа и простуды. Быстро снимает жар и боль.',
                    price: 1450,
                    category: 'cold',
                    icon: '🌡️',
                    stock: 45,
                    prescription: false
                },
                {
                    name: 'Стрепсилс',
                    description: 'Таблетки для рассасывания от боли в горле. Антисептик.',
                    price: 780,
                    category: 'cold',
                    icon: '🍬',
                    stock: 90,
                    prescription: false
                },
                {
                    name: 'АЦЦ',
                    description: 'Отхаркивающее средство при кашле. Разжижает мокроту.',
                    price: 980,
                    category: 'cold',
                    icon: '💊',
                    stock: 70,
                    prescription: false
                },
                {
                    name: 'Витамин C',
                    description: 'Аскорбиновая кислота для иммунитета. Помогает при простуде.',
                    price: 650,
                    category: 'vitamins',
                    icon: '🍊',
                    stock: 150,
                    prescription: false
                },
                {
                    name: 'Витамин D3',
                    description: 'Для костей и иммунной системы. Особенно важен зимой.',
                    price: 1200,
                    category: 'vitamins',
                    icon: '☀️',
                    stock: 70,
                    prescription: false
                },
                {
                    name: 'Мультивитамины',
                    description: 'Комплекс витаминов и минералов для общего здоровья.',
                    price: 2100,
                    category: 'vitamins',
                    icon: '💪',
                    stock: 55,
                    prescription: false
                },
                {
                    name: 'Омега-3',
                    description: 'Рыбий жир для сердца и мозга. Улучшает когнитивные функции.',
                    price: 1850,
                    category: 'vitamins',
                    icon: '🐟',
                    stock: 40,
                    prescription: false
                },
                {
                    name: 'Бинт эластичный',
                    description: 'Для фиксации повязок и поддержки суставов.',
                    price: 350,
                    category: 'first-aid',
                    icon: '🩹',
                    stock: 200,
                    prescription: false
                },
                {
                    name: 'Пластырь',
                    description: 'Набор лейкопластырей разных размеров для ран и порезов.',
                    price: 280,
                    category: 'first-aid',
                    icon: '🩹',
                    stock: 180,
                    prescription: false
                },
                {
                    name: 'Перекись водорода',
                    description: 'Антисептическое средство для обработки ран.',
                    price: 180,
                    category: 'first-aid',
                    icon: '🧪',
                    stock: 100,
                    prescription: false
                },
                {
                    name: 'Йод',
                    description: 'Антисептик для обработки краев ран и царапин.',
                    price: 220,
                    category: 'first-aid',
                    icon: '🧪',
                    stock: 95,
                    prescription: false
                }
            ];

            await Product.insertMany(sampleProducts);
            console.log('✅ Тестовые товары созданы');
        }
    } catch (error) {
        console.error('❌ Ошибка инициализации базы данных:', error);
    }
};

module.exports = seedDatabase;
