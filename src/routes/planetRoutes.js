const express = require('express');
const router = express.Router();
const planetcontroller = require("../controllers/planetController");
const jwtMiddleware = require('../middlewares/jwtMiddleware');

// Unlock / Buy planet
router.post("/:planet_id/unlock",jwtMiddleware.verifyToken, planetcontroller.unlockPlanet);
router.get("/mine", jwtMiddleware.verifyToken, planetcontroller.getMyPlanets);
module.exports = router;