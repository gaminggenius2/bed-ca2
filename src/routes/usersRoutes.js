const express = require('express');
const router = express.Router();

const userCompletionController = require('../controllers/userCompletionController');
const userController = require('../controllers/userController');
const jwtMiddleware = require('../Middlewares/jwtMiddleware');
const bcryptMiddleware = require('../Middlewares/bcryptMiddleware') ;
// Notice that many developers like to place the routes that have the same
// method (GET/PUT/POST/DELETE) and similar URL in the order where the one
// with a longer URL is place higher
// Example: "GET /User/:id" and "GET /User"
router.post('/users',userController.checkusernameoremail, userController.createuser ) //Q1
router.get('/users',userController.getAllUsers)//q2
router.get('/users/:id', userController.getUserById)//q3
router.put('/users/:id',userController.getuserbyid,
userController.checkDuplicateUsername,
userController.updateUser
)//q4
router.post('/challenges/:challenge_id', userCompletionController.checkcompletion,
    userCompletionController.createCompletion); //q9
router.get('/challenges/:challenge_id',  userCompletionController.getChallengeAttempts); //q10
router.get('/users/:id/badges',userCompletionController.getUserBadges) //q11
// reviews


// ":id" is a path parameter. These are part of URL and will be checked for
// by router when they are in use. Another type of parameter like the query
// parameters are not checked for by router.
router.post('/users/register', userController.checkusernameoremail, bcryptMiddleware.hashPassword, userController.registerUser, jwtMiddleware.generateToken, jwtMiddleware.sendToken); // POST to generate token, send token, register user, hash password and check if username of email exist
router.post('/users/login', userController.userLogin, bcryptMiddleware.comparePassword, jwtMiddleware.generateToken, jwtMiddleware.sendToken); // POST for user login, to comapre password, generate token and send token
router.get('/users/profile', jwtMiddleware.verifyToken, userController.showUserProfile); //GET to show user profile and to verify token



module.exports = router; // do not miss out this line