const model = require('../models/userCompletionModel')
module.exports.createCompletion = (req, res) => {//q9
    const challengeId = req.params.challenge_id;
    const { user_id, details } = req.body;

    // 400: missing user_id
    if (!user_id) {
        return res.status(400).json({
            message: "user_id is required"
        });
    }

    //Check challenge exists
    model.findChallengeById(challengeId, (err, results) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Challenge not found"
            });
        }

        // Create completion
        model.createCompletion(
            challengeId,
            user_id,
            details || null,
            (err, result) => {
                if (err) {
                    return res.status(500).json({ message: err.message });
                }

                res.status(201).json({
                    completion_id: result.insertId,
                    challenge_id: Number(challengeId),
                    user_id,
                    details
                });
            }
        );
    });
};

module.exports.getChallengeAttempts = (req, res) => {//q10 get all the challenge attempt using user id and challenge id
    const challengeId = req.params.challenge_id;

    model.getCompletionsByChallengeId(
        challengeId,
        (err, results) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            res.status(200).json(results);
        }
    );
};
///////////////////////////////////////////////////////////////////////
module.exports.checkcompletion = (req, res, next) => {//error handling to check whether has the user already gave a commment for a particular challenge and to only let them write it once
    const { user_id } = req.body; 
    const challenge_id = req.params.challenge_id; // get from URL

    // Validate user_id and challenge_id
    if (!user_id || !challenge_id) {
        return res.status(400).json({ 
            message: "user_id and challenge_id are required" 
        });
    }

    model.checkCompletionExists(user_id, challenge_id, (err, results) => {
        if (err) return res.status(500).json({ message: err.message });

        if (results.length > 0) {
            // Stop execution if already completed
            return res.status(409).json({
                message: "Challenge already completed by this user"
            });
        }

        // Continue to next middleware/controller
        next();
    });
};


module.exports.getUserBadges = (req, res) => {//q11 to check for users badges
    const userId = req.params.id;

    model.getBadgesByUserId(userId, (err, results) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        res.status(200).json({
            user_id: Number(userId),
            badges: results // array of badges unlocked
        });
    });
};


/* GET ALL REVIEWS */
module.exports.getAllReviews = (req, res) => {
  model.getAllReviews((err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Failed to fetch reviews" });
    }
    res.status(200).json(results);
  });
};

/* CREATE REVIEW */
module.exports.createReview = (req, res) => {
  const { user_id, rating, comment } = req.body;

  if (!user_id || !rating) {
    return res.status(400).json({ message: "User ID and rating are required" });
  }

  if (rating < 1 || rating > 5) {
    return res.status(400).json({ message: "Rating must be between 1 and 5" });
  }

  model.createReview(user_id, rating, comment, (err, result) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Failed to create review" });
    }
    res.status(201).json({
      message: "Review created successfully",
      review_id: result.insertId
    });
  });
};

/* GET USER'S REVIEWS */
module.exports.getUserReviews = (req, res) => {
  const userId = req.params.id;

  model.getUserReviews(userId, (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Failed to fetch user reviews" });
    }
    res.status(200).json(results);
  });
};
