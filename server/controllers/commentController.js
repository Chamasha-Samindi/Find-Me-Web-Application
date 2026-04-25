const asyncHandler = require('express-async-handler');
const Comment = require('../models/Comment');

// @desc    Get comments for an item
// @route   GET /api/comments/:type/:itemId
// @access  Public
const getComments = asyncHandler(async (req, res) => {
    const { type, itemId } = req.params;

    if (!type || !itemId) {
        res.status(400);
        throw new Error('Item type and ID are required');
    }

    const comments = await Comment.findByItem(itemId, type);
    res.status(200).json(comments);
});

// @desc    Add a comment
// @route   POST /api/comments
// @access  Public (Guests allowed)
const addComment = asyncHandler(async (req, res) => {
    const { text, item_id, item_type, user_name } = req.body;

    if (!text || !item_id || !item_type) {
        res.status(400);
        throw new Error('Please include text, item_id and item_type');
    }

    // If user is logged in, attach their ID. Otherwise, it's null (Guest)
    // The frontend should send user_id if logged in, but we can also extract from token if we want strict auth.
    // However, the requirement is "if logged in show name if not use guest".
    // We can rely on the frontend sending the correct `user_id` and `user_name` or handle it here.
    // For simplicity, let's trust the body or check req.user if we use authMiddleware (optional here).

    let userId = req.body.user_id || null;
    let userName = user_name || 'Guest';

    // If implementing strict auth check:
    if (req.user) {
        userId = req.user.id;
        userName = req.user.name;
    }

    const commentId = await Comment.create({
        text,
        user_id: userId,
        user_name: userName,
        item_id,
        item_type
    });

    const newComment = {
        id: commentId,
        text,
        user_id: userId,
        user_name: userName,
        item_id,
        item_type,
        created_at: new Date()
    };

    res.status(201).json(newComment);
});

module.exports = {
    getComments,
    addComment
};
