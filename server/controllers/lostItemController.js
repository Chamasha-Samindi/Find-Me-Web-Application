const asyncHandler = require('express-async-handler');
const LostItem = require('../models/LostItem');

// @desc    Get all lost items
// @route   GET /api/lost-items
// @access  Public
const getLostItems = asyncHandler(async (req, res) => {
    const { title, type, user_id } = req.query;
    const items = await LostItem.findAll({ title, type, user_id });
    res.status(200).json(items);
});

// @desc    Get single lost item
// @route   GET /api/lost-items/:id
// @access  Public
const getLostItemById = asyncHandler(async (req, res) => {
    const item = await LostItem.findById(req.params.id);

    if (!item) {
        res.status(404);
        throw new Error('Item not found');
    }

    res.status(200).json(item);
});

// @desc    Create lost item
// @route   POST /api/lost-items
// @access  Private
const createLostItem = asyncHandler(async (req, res) => {
    if (!req.body.title || !req.body.type || !req.body.location || !req.body.date) {
        res.status(400);
        throw new Error('Please add all required fields');
    }

    const itemId = await LostItem.create({
        user_id: req.user.id,
        title: req.body.title,
        type: req.body.type,
        location: req.body.location,
        date: req.body.date,
        description: req.body.description,
        image: req.file ? req.file.path.replace(/\\/g, "/") : '',
        contact: typeof req.body.contact === 'string' ? JSON.parse(req.body.contact) : req.body.contact
    });

    const item = await LostItem.findById(itemId);
    res.status(201).json(item);
});

// @desc    Update lost item
// @route   PUT /api/lost-items/:id
// @access  Private
const updateLostItem = asyncHandler(async (req, res) => {
    const item = await LostItem.findById(req.params.id);

    if (!item) {
        res.status(404);
        throw new Error('Item not found');
    }

    // Check for user
    if (!req.user) {
        res.status(401);
        throw new Error('User not found');
    }

    // Make sure the logged in user matches the goal user
    if (item.user_id !== req.user.id) {
        res.status(401);
        throw new Error('User not authorized');
    }

    const updatedData = {
        title: req.body.title || item.title,
        type: req.body.type || item.item_type,
        location: req.body.location || item.location,
        date: req.body.date || item.lost_date,
        description: req.body.description || item.description,
        contact: req.body.contact || { phone: item.contact_phone, email: item.contact_email },
        image: req.file ? req.file.path.replace(/\\/g, "/") : item.image
    };

    const success = await LostItem.update(req.params.id, updatedData);

    if (success) {
        const updatedItem = await LostItem.findById(req.params.id);
        res.status(200).json(updatedItem);
    } else {
        res.status(400);
        throw new Error('Invalid data');
    }
});

// @desc    Delete lost item
// @route   DELETE /api/lost-items/:id
// @access  Private
const deleteLostItem = asyncHandler(async (req, res) => {
    const item = await LostItem.findById(req.params.id);

    if (!item) {
        res.status(404);
        throw new Error('Item not found');
    }

    // Check for user
    if (!req.user) {
        res.status(401);
        throw new Error('User not found');
    }

    // Make sure the logged in user matches the goal user
    if (item.user_id !== req.user.id) {
        res.status(401);
        throw new Error('User not authorized');
    }

    await LostItem.delete(req.params.id);
    res.status(200).json({ id: req.params.id });
});

module.exports = {
    getLostItems,
    getLostItemById,
    createLostItem,
    updateLostItem,
    deleteLostItem
};
