const express = require('express');
const router = express.Router();
const { getLostItems, createLostItem, getLostItemById, updateLostItem, deleteLostItem } = require('../controllers/lostItemController');
const { protect } = require('../middleware/authMiddleware');

const upload = require('../middleware/uploadMiddleware');

router.route('/').get(getLostItems).post(protect, upload.single('image'), createLostItem);
router.route('/:id').get(getLostItemById).put(protect, upload.single('image'), updateLostItem).delete(protect, deleteLostItem);

module.exports = router;
