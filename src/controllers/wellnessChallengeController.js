const model = require('../models/wellnessChallengeModel')
module.exports.createChallenge = (req, res) => {
    const { description, points } = req.body;

    // user comes from auth middleware
    const user_id = req.user?.id;

    if (!user_id) {
        return res.status(401).json({
            message: "You must be logged in to create a challenge."
        });
    }

    if (!description || points === undefined) {
        return res.status(400).json({
            message: "description and points are required"
        });
    }

    model.createChallenge(
        user_id,
        description,
        points,
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: "Error creating challenge"
                });
            }

            res.status(201).json({
                challenge_id: result.insertId,
                description,
                creator_id: user_id,
                points
            });
        }
    );
};

////////////////////////////////////////////////////////////////////////////////////////
module.exports.getchallenges = (req, res) => {//q6 get all challenges
    model.getchallenges((err, results) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }
        res.status(200).json(results);
    });
};
////////////////////////////////////////////////////////////////////////

module.exports.checkChallengeExists = (req, res, next) => {//q7 middleware;check whether does challenge exists or not
    const challengeId = req.params.challenge_id;

    model.findById(challengeId, (err, results) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        if (results.length === 0) {
            return res.status(404).json({ message: "Challenge not found" });
        }

        next();
    });
};

module.exports.deleteChallengeCompletions = (req, res, next) => {//q7 middleware; delete all userdata found in usercompletion linked to the qn 
    const challengeId = req.params.challenge_id;

    model.deleteCompletionsByChallenge(challengeId, err => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        next();
    });
};

module.exports.deleteChallenge = (req, res) => {//q7 delete the wellesschallenge qn
    const challengeId = req.params.challenge_id;

    model.deleteChallenge(challengeId, err => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        res.status(204).send();
    });
};

module.exports.updatechallenge = (req, res) => {//q8 update the wellnesschallenge qn
    const challengeId = req.params.challenge_id;
    const { user_id, description, points } = req.body;

    // basic validation
    if (!user_id || !description || points === undefined) {
        return res.status(400).json({
            message: "user_id, description and points are required"
        });
    }

    model.updatechallenge( challengeId, user_id, description, points,(err, result) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "Challenge not found" });
            }

            return res.status(200).json({
                challenge_id: Number(challengeId),
                creator_id: user_id,
                description,
                points
            });
        }
    );
};


module.exports.addPoints = (req, res) => {
    const challengeId = req.params.challenge_id;
    const userId = req.body.user_id;

    if (!userId) {
        return res.status(401).json({ message: "You must be logged in to attempt a challenge." });
    }

    // Step 1: Get challenge points
    model.getChallengeById(challengeId, (err, results) => {
        if (err) return res.status(500).json({ message: err.message });
        if (!results || results.length === 0) return res.status(404).json({ message: "Challenge not found." });

        const challengePoints = results[0].points; // points for this challenge

        // Step 2: Add points to user
        model.addPointsToUser(userId, challengePoints, (err2) => {
            if (err2) return res.status(500).json({ message: err2.message });

            // Step 3: Get updated user points
            model.getuserbyid(userId, (err3, userResults) => {
                if (err3 || !userResults[0]) return res.status(500).json({ message: "Failed to fetch updated user" });

                res.status(200).json({
                    message: `Challenge completed! You earned ${challengePoints} points.`,
                    challengePoints: challengePoints,           //  points for this challenge
                    totalPoints: userResults[0].points          //  user's total points
                });
            });
        });
    });
};
