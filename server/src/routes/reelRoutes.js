const express = require('express');
const { getAllReels, getUserReels, createReel, likeReel, deleteReel } = require('../controllers/reelController');

const router = express.Router();

router.get('/', getAllReels);
router.get('/user/:userId', getUserReels);
router.post('/', createReel);
router.post('/:id/like', likeReel);
router.delete('/:id', deleteReel);

module.exports = router;
