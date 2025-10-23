const express = require('express');
const router = express.Router();
const {
  getMenuItems,
  getMenuItem,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  getMyMenuItems
} = require('../controllers/menuController');
const { protect, authorize } = require('../middleware/auth');

router.get('/restaurants/:restaurantId/menu', getMenuItems);
router.get('/my-items', protect, authorize('restaurant', 'admin'), getMyMenuItems);

router.route('/')
  .post(protect, authorize('restaurant', 'admin'), createMenuItem);

router.route('/:id')
  .get(getMenuItem)
  .put(protect, authorize('restaurant', 'admin'), updateMenuItem)
  .delete(protect, authorize('restaurant', 'admin'), deleteMenuItem);

module.exports = router;
