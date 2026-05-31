const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, orderController.getOrders);
router.post('/', protect, orderController.createOrder);
router.patch('/:id/status', protect, orderController.updateOrderStatus);

module.exports = router;
