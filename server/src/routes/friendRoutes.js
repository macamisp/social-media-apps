const express = require('express');
const { sendFriendRequest, acceptFriendRequest, getFriends, getPendingRequests } = require('../controllers/friendController');

const router = express.Router();

router.post('/request', sendFriendRequest);
router.put('/accept', acceptFriendRequest);
router.get('/:userId', getFriends);
router.get('/pending/:userId', getPendingRequests);

module.exports = router;
