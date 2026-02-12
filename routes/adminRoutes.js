const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

router.get('/stats', authenticateToken, requireAdmin, adminController.getStats);
router.get('/users', authenticateToken, requireAdmin, adminController.getAllUsers);

module.exports = router;
