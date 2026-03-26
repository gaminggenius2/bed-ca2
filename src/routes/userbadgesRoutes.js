const express = require('express');
const router = express.Router();

const userbadgesController = require('../controllers/userbadgesController');
router.get('/users/:id/badges',userbadgesController.getUserBadges) //q11

module.exports = router; // do not miss out this line