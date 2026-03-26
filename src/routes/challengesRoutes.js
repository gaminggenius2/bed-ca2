const express = require('express');
const router = express.Router();
const controller = require('../controllers/wellnessChallengeController');

router.post('/', controller.createChallenge) //q5
router.get('/',controller.getchallenges) //q6
router.delete('/:challenge_id', controller.checkChallengeExists,
    controller.deleteChallengeCompletions,
    controller.deleteChallenge
)//Q7
router.put('/:challenge_id',controller.updatechallenge)//Q8
router.post('/:challenge_id/addpoints',controller.addPoints)
module.exports = router;