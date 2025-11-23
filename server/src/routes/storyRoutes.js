const express = require('express');
const { getActiveStories, createStory, deleteStory } = require('../controllers/storyController');

const router = express.Router();

router.get('/', getActiveStories);
router.post('/', createStory);
router.delete('/:id', deleteStory);

module.exports = router;
