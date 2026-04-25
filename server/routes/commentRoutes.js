const express = require('express');
const router = express.Router();
const { getComments, addComment } = require('../controllers/commentController');
// Optional: Import authMiddleware if you want to support authenticated posting via token
// const { protect } = require('../middleware/authMiddleware');

router.get('/:type/:itemId', getComments);
router.post('/', addComment);

module.exports = router;
