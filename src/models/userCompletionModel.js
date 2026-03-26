const pool = require('../services/db')

// module.exports.findChallengeById = (challengeId, callback) => {//q9 middleware to find challenge id
//     const SQL = `SELECT challenge_id
//      FROM WellnessChallenge
//       WHERE challenge_id = ?`;
//     pool.query(SQL, [challengeId], callback);
// };

// // Create completion record
// module.exports.createCompletion = (challengeId, userId, details, callback) => {
//     const SQL = `
//         INSERT INTO UserCompletion (challenge_id, user_id, details)
//         VALUES (?, ?, ?)
//     `;
//     pool.query(SQL, [challengeId, userId, details], callback);
// };
// //////////////////////////////////////////////////////////////////////////////////////////////
// module.exports.getCompletionsByChallengeId = (challengeId, callback) => {//q10
//     const SQL = `
//         SELECT user_id, details
//         FROM UserCompletion
//         WHERE challenge_id = ?
//     `;
//     pool.query(SQL, [challengeId], callback);
// };

// module.exports.checkCompletionExists = (user_id, challenge_id, callback) => {//error handling for q9
//     const SQL = `
//         SELECT * FROM UserCompletion
//         WHERE user_id = ? AND challenge_id = ?
//     `;
//     pool.query(SQL, [user_id, challenge_id], callback);
// };


// Get all reviews
module.exports.getAllReviews = (callback) => {
    const SQL = `
        SELECT r.review_id, r.user_id, u.username, r.rating, r.comment, r.created_at
        FROM Reviews r
        JOIN User u ON r.user_id = u.user_id
        ORDER BY r.created_at DESC
    `;
    pool.query(SQL, callback);
};

// Create a new review
module.exports.createReview = (user_id, rating, comment, callback) => {
    const SQL = `
        INSERT INTO Reviews (user_id, rating, comment)
        VALUES (?, ?, ?)
    `;
    pool.query(SQL, [user_id, rating, comment || null], callback);
};

// Get all reviews by a user
module.exports.getUserReviews = (userId, callback) => {
    const SQL = `
        SELECT review_id, user_id, rating, comment, created_at
        FROM Reviews
        WHERE user_id = ?
        ORDER BY created_at DESC
    `;
    pool.query(SQL, [userId], callback);
};