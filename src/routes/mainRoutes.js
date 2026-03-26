const express = require('express');
const router = express.Router();

const challengesRoutes = require('./challengesRoutes.js');
const usersRoutes = require('./usersRoutes.js');
const planetRoutes = require('./planetRoutes.js')
const reviewRoutes = require('./reviewRoutes.js');
const jwtMiddleware = require('../Middlewares/jwtMiddleware.js'); // importing jwtMiddleware
const bcryptMiddleware = require('../Middlewares/bcryptMiddleware.js');  // importing bcryptMiddleware
const authController = require('../controllers/authController.js') ;   // importing authController


router.use("/challenges",challengesRoutes);
router.use("/", usersRoutes);
router.use("/planets", planetRoutes);
router.use("/reviews", reviewRoutes);


router.post("/jwt/generate", authController.preTokenGeneration, jwtMiddleware.generateToken, authController.sendToken, jwtMiddleware.sendToken); // POST to generate jwt token 
router.get("/jwt/verify", jwtMiddleware.verifyToken, authController.tokenVerification); // GET to verify jwt token
router.post("/bcrypt/compare", authController.preCompareBcrypt, bcryptMiddleware.comparePassword, authController.showCompareSuccess); //POST to compare password using bcyrpt
router.post("/bcrypt/hash", bcryptMiddleware.hashPassword, authController.showHashing); // POST to hash password using bcrypt


router.get("/", (req, res) => {
    res.send("API is running.");
});
module.exports = router;