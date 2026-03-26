const express = require('express');
const router = express.Router();
const userCompletionController = require('../controllers/userCompletionController');
// router.post('/', userCompletionController.checkcompletion,
//     userCompletionController.createCompletion); //q9
// router.get('/',  userCompletionController.getChallengeAttempts); //q10
// router.get('/',userCompletionController.getUserBadges) //q11
// reviews
/*=================================================================
  ROUTE: GET /api/reviews
  Get all reviews
  =================================================================*/
router.get('/', userCompletionController.getAllReviews);

/*=================================================================
  ROUTE: POST /api/reviews
  Create a new review
  =================================================================*/
router.post('/', userCompletionController.createReview);

/*=================================================================
  ROUTE: GET /api/reviews/user/:id
  Get all reviews by a specific user
  =================================================================*/
router.get('/user/:id', userCompletionController.getUserReviews);

module.exports = router;
