const pool = require('../services/db')

module.exports.createChallenge = (creatorId, description, points, callback) => {//q5 create challenge
    const SQL = `
        INSERT INTO WellnessChallenge (creator_id, description, points)
        VALUES (?, ?, ?)
    `;
    pool.query(SQL, [creatorId, description, points], callback);
};
/////////////////////////////////////////////////////////////////////////////////////////
module.exports.getchallenges=(callback) => {//q6 get all challenges
        const SQL = `SELECT challenge_id, creator_id, description, points 
        FROM WellnessChallenge`;

    pool.query(SQL,callback);
};
/////////////////////////////////////////////////////////////////////////////////////////////////
// Check if challenge exists
module.exports.findById = (challengeId, callback) => {//q7 find challenge by id
    const SQL = `SELECT challenge_id 
    FROM WellnessChallenge 
    WHERE challenge_id = ?`;
    pool.query(SQL, [challengeId], callback);
};

// Delete user completions linked to challenge
module.exports.deleteCompletionsByChallenge = (challengeId, callback) => {// delete userdata if found in usercompletion
    const SQL = `DELETE FROM UserCompletion 
    WHERE challenge_id = ?`;
    pool.query(SQL, [challengeId], callback);
};

// Delete the challenge
module.exports.deleteChallenge = (challengeId, callback) => { // delete the wellnesschallenge qn
    const SQL = `DELETE FROM WellnessChallenge 
    WHERE challenge_id = ?`;
    pool.query(SQL, [challengeId], callback);
};
// Update the challenge //q8
module.exports.updatechallenge = (challengeId, userId, description, points, callback) => {
    const SQL = `
        UPDATE WellnessChallenge
        SET creator_id = ?, description = ?, points = ?
        WHERE challenge_id = ?
    `;

    pool.query( SQL, [userId, description, points, challengeId], callback);
};
module.exports.addPointsToUser = (userId, pointsToAdd, callback) => {
    const SQL = `
                UPDATE User
                SET points = IFNULL(points, 0) + ?
                WHERE user_id = ?
    `;
    pool.query(SQL, [pointsToAdd, userId], callback);
};

module.exports.getChallengeById = (challengeId, callback) => {
    const SQL = "SELECT * FROM WellnessChallenge WHERE challenge_id = ?";
  pool.query(SQL, [challengeId], callback);
};
module.exports.getuserbyid = (userId, callback) => {
    const SQL = "SELECT * FROM User WHERE user_id = ?";
  pool.query(SQL, [userId], callback);
};
