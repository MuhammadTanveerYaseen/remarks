const express = require('express');
const router = express.Router();
const Remark = require('../models/Remark');

// @route   GET /api/remarks
// @desc    Get all remarks
router.get('/', async (req, res) => {
    try {
        const remarks = await Remark.find().sort({ createdAt: -1 });
        res.json(remarks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route   POST /api/remarks
// @desc    Create a remark
router.post('/', async (req, res) => {
    const remark = new Remark({
        content: req.body.content,
        author: req.body.author
    });

    try {
        const newRemark = await remark.save();
        res.status(201).json(newRemark);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// @route   DELETE /api/remarks/:id
// @desc    Delete a remark
router.delete('/:id', async (req, res) => {
    try {
        const remark = await Remark.findById(req.params.id);
        if (!remark) return res.status(404).json({ message: 'Remark not found' });

        await remark.deleteOne();
        res.json({ message: 'Remark deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
