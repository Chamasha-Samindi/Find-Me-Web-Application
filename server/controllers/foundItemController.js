const asyncHandler = require('express-async-handler');
const FoundItem = require('../models/FoundItem');

// @desc    Get all found items
// @route   GET /api/found-items
// @access  Public
const getFoundItems = asyncHandler(async (req, res) => {
    const { title, type, limit, user_id } = req.query;
    const items = await FoundItem.findAll({ title, type, limit, user_id });
    res.status(200).json(items);
});

// @desc    Get single found item
// @route   GET /api/found-items/:id
// @access  Public
const getFoundItemById = asyncHandler(async (req, res) => {
    const item = await FoundItem.findById(req.params.id);

    if (!item) {
        res.status(404);
        throw new Error('Item not found');
    }

    res.status(200).json(item);
});

// @desc    Create found item
// @route   POST /api/found-items
// @access  Private
const createFoundItem = asyncHandler(async (req, res) => {
    if (!req.body.title || !req.body.type || !req.body.location || !req.body.date) {
        res.status(400);
        throw new Error('Please add all required fields');
    }

    const itemId = await FoundItem.create({
        user_id: req.user.id,
        title: req.body.title,
        type: req.body.type,
        location: req.body.location,
        date: req.body.date,
        description: req.body.description,
        image: req.file ? req.file.path.replace(/\\/g, "/") : '',
        contact: typeof req.body.contact === 'string' ? JSON.parse(req.body.contact) : req.body.contact
    });

    const item = await FoundItem.findById(itemId);
    res.status(201).json(item);
});

// @desc    Update found item
// @route   PUT /api/found-items/:id
// @access  Private
const updateFoundItem = asyncHandler(async (req, res) => {
    const item = await FoundItem.findById(req.params.id);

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
        date: req.body.date || item.found_date,
        description: req.body.description || item.description,
        contact: req.body.contact || { phone: item.contact_phone, email: item.contact_email },
        image: req.file ? req.file.path.replace(/\\/g, "/") : item.image
    };

    const success = await FoundItem.update(req.params.id, updatedData);

    if (success) {
        const updatedItem = await FoundItem.findById(req.params.id);
        res.status(200).json(updatedItem);
    } else {
        res.status(400);
        throw new Error('Invalid data');
    }
});

// @desc    Delete found item
// @route   DELETE /api/found-items/:id
// @access  Private
const deleteFoundItem = asyncHandler(async (req, res) => {
    const item = await FoundItem.findById(req.params.id);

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

    await FoundItem.delete(req.params.id);
    res.status(200).json({ id: req.params.id });
});

module.exports = {
    getFoundItems,
    getFoundItemById,
    createFoundItem,
    updateFoundItem,
    deleteFoundItem
};
