const express = require('express');
const router = express.Router();
const { getShopConfig, updateShopConfig } = require('../controllers/shopConfigController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', getShopConfig); // Public for receipt/logo access
router.put('/', protect, admin, updateShopConfig);

module.exports = router;
