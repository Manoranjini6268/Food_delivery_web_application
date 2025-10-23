const express = require('express');
const router = express.Router();
const {
  createOrder,
  getMyOrders,
  getOrder,
  getRestaurantOrders,
  updateOrderStatus,
  cancelOrder,
  getRestaurantAnalytics
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, createOrder);
router.get('/my-orders', protect, getMyOrders);
router.get('/restaurant/orders', protect, authorize('restaurant', 'admin'), getRestaurantOrders);
router.get('/restaurant/analytics', protect, authorize('restaurant', 'admin'), getRestaurantAnalytics);
router.get('/:id', protect, getOrder);
router.put('/:id/status', protect, authorize('restaurant', 'admin'), updateOrderStatus);
router.put('/:id/cancel', protect, cancelOrder);

module.exports = router;
