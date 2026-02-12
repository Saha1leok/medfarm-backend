const Product = require('../models/Product');

// AI Assistant logic for symptom-based recommendations
exports.getRecommendations = async (req, res, next) => {
    try {
        const { symptoms, hasPrescription } = req.body;

        if (!symptoms || !Array.isArray(symptoms) || symptoms.length === 0) {
            return res.status(400).json({ 
                error: 'Пожалуйста, укажите симптомы' 
            });
        }

        // Symptom to category mapping
        const symptomMap = {
            'боль': 'pain',
            'температура': 'cold',
            'жар': 'cold',
            'головная боль': 'pain',
            'зубная боль': 'pain',
            'простуда': 'cold',
            'грипп': 'cold',
            'кашель': 'cold',
            'насморк': 'cold',
            'боль в горле': 'cold',
            'слабость': 'vitamins',
            'усталость': 'vitamins',
            'авитаминоз': 'vitamins'
        };

        // Find matching categories
        const categories = new Set();
        const lowerSymptoms = symptoms.map(s => s.toLowerCase());

        for (const symptom of lowerSymptoms) {
            for (const [key, category] of Object.entries(symptomMap)) {
                if (symptom.includes(key)) {
                    categories.add(category);
                }
            }
        }

        // If no specific category found, recommend general items
        if (categories.size === 0) {
            categories.add('pain');
            categories.add('first-aid');
        }

        // Query products
        const query = {
            category: { $in: Array.from(categories) },
            stock: { $gt: 0 }
        };

        // Filter by prescription if user doesn't have one
        if (!hasPrescription) {
            query.prescription = false;
        }

        const recommendedProducts = await Product.find(query)
            .sort({ stock: -1 })
            .limit(6);

        // Generate response message
        let message = 'На основе ваших симптомов, я рекомендую следующие препараты:\n\n';
        
        if (recommendedProducts.length === 0) {
            message = 'К сожалению, я не могу подобрать подходящие препараты. Пожалуйста, проконсультируйтесь с врачом или уточните симптомы.';
        } else {
            recommendedProducts.forEach((product, index) => {
                message += `${index + 1}. ${product.name} - ${product.price} ₸\n   ${product.description}\n\n`;
            });
            
            message += '\n⚠️ Обратите внимание: это автоматические рекомендации. Для точной диагностики обратитесь к врачу.';
        }

        res.json({
            message,
            products: recommendedProducts,
            categories: Array.from(categories)
        });
    } catch (error) {
        next(error);
    }
};

// Chat with AI Assistant
exports.chat = async (req, res, next) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'Сообщение обязательно' });
        }

        const lowerMessage = message.toLowerCase();

        // Simple keyword-based responses
        let response = '';
        let products = [];

        // Check for greetings
        if (lowerMessage.includes('привет') || lowerMessage.includes('здравствуй')) {
            response = 'Здравствуйте! Я AI-ассистент аптеки МедФарм+. 👋\n\nЯ могу помочь вам:\n• Подобрать лекарства по симптомам\n• Найти нужные препараты\n• Ответить на вопросы о наличии товаров\n\nОпишите ваши симптомы или задайте вопрос!';
        }
        // Check for pain-related keywords
        else if (lowerMessage.includes('боль') || lowerMessage.includes('болит')) {
            products = await Product.find({ 
                category: 'pain', 
                prescription: false,
                stock: { $gt: 0 }
            }).limit(3);
            
            response = 'Для снятия боли я рекомендую:\n\n';
            products.forEach((p, i) => {
                response += `${i + 1}. ${p.name} - ${p.price} ₸\n   ${p.description}\n\n`;
            });
        }
        // Check for cold/flu keywords
        else if (lowerMessage.includes('простуд') || lowerMessage.includes('грипп') || 
                 lowerMessage.includes('температура') || lowerMessage.includes('кашель')) {
            products = await Product.find({ 
                category: 'cold',
                prescription: false,
                stock: { $gt: 0 }
            }).limit(3);
            
            response = 'При простуде и гриппе рекомендую:\n\n';
            products.forEach((p, i) => {
                response += `${i + 1}. ${p.name} - ${p.price} ₸\n   ${p.description}\n\n`;
            });
        }
        // Check for vitamin keywords
        else if (lowerMessage.includes('витамин') || lowerMessage.includes('слабость') || 
                 lowerMessage.includes('усталость') || lowerMessage.includes('иммунитет')) {
            products = await Product.find({ 
                category: 'vitamins',
                stock: { $gt: 0 }
            }).limit(3);
            
            response = 'Для укрепления иммунитета и общего здоровья:\n\n';
            products.forEach((p, i) => {
                response += `${i + 1}. ${p.name} - ${p.price} ₸\n   ${p.description}\n\n`;
            });
        }
        // Default response
        else {
            response = 'Я не совсем понял ваш вопрос. 🤔\n\nПожалуйста, опишите ваши симптомы подробнее или выберите категорию:\n\n• Боль (головная, зубная, мышечная)\n• Простуда и грипп\n• Витамины и иммунитет\n• Первая помощь\n\nЛибо воспользуйтесь поиском в каталоге товаров!';
        }

        res.json({
            response,
            products
        });
    } catch (error) {
        next(error);
    }
};
