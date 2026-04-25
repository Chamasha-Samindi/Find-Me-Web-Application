const express = require('express');
const router = express.Router();
const { getFoundItems, createFoundItem, getFoundItemById, updateFoundItem, deleteFoundItem } = require('../controllers/foundItemController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/').get(getFoundItems).post(protect, upload.single('image'), createFoundItem);
router.route('/:id').get(getFoundItemById).put(protect, upload.single('image'), updateFoundItem).delete(protect, deleteFoundItem);

module.exports = router;
