const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

router.post('/', authenticateToken, orderController.createOrder);
router.get('/', authenticateToken, orderController.getAllOrders);
router.get('/:id', authenticateToken, orderController.getOrderById);
router.put('/:id/status', authenticateToken, requireAdmin, orderController.updateOrderStatus);
router.put('/:id/payment', authenticateToken, orderController.updatePaymentStatus);
router.delete('/:id', authenticateToken, orderController.cancelOrder);

module.exports = router;
