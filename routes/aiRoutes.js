const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const { authenticateToken } = require('../middleware/auth');

router.post('/recommendations', authenticateToken, aiController.getRecommendations);
router.post('/chat', authenticateToken, aiController.chat);

module.exports = router;
