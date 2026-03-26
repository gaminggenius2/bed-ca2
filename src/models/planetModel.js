const pool = require('../services/db'); // change if needed

// Get planet by ID
module.exports.getPlanetById = (planetId, callback) => {
    const SQL = `
        SELECT * FROM Planets
        WHERE planet_id = ?
    `;

    pool.query(SQL, [planetId], (err, results) => {
        if (err) return callback(err);
        callback(null, results[0]); // return single planet
    });
};


//  Check if user already unlocked planet
module.exports.checkPlanetExplored = (userId, planetId, callback) => {
    const SQL = `
        SELECT * FROM user_Planets
        WHERE user_id = ? AND planet_id = ?
    `;

    pool.query(SQL, [userId, planetId], (err, results) => {
        if (err) return callback(err);
        callback(null, results.length > 0);
    });
};


// Get user current points
module.exports.getUserPoints = (userId, callback) => {
    const SQL = `
        SELECT points FROM User
        WHERE user_id = ?
    `;

    pool.query(SQL, [userId], (err, results) => {
        if (err) return callback(err);

        if (results.length === 0) {
            return callback(new Error("User not found"));
        }

        callback(null, results[0].points);
    });
};


// Unlock planet + deduct points
module.exports.unlockPlanet = (userId, planetId, requiredPoints, callback) => {

    const insertSQL = `
        INSERT INTO user_Planets (user_id, planet_id)
        VALUES (?, ?)
    `;

    const updatePointsSQL = `
        UPDATE User
        SET points = points - ?
        WHERE user_id = ?
    `;

    // First insert planet
    pool.query(insertSQL, [userId, planetId], (err) => {
        if (err) return callback(err);

        // Then deduct points
        pool.query(updatePointsSQL, [requiredPoints, userId], (err2) => {
            if (err2) return callback(err2);

            callback(null);
        });
    });
};


// Get all planets unlocked by a user
module.exports.getUserPlanets = (userId, callback) => {
  const SQL = `
    SELECT p.planet_id, p.planet_name, p.required_points, p.description, up.unlocked_at
    FROM user_Planets up
    JOIN Planets p ON up.planet_id = p.planet_id
    WHERE up.user_id = ?
    ORDER BY up.unlocked_at ASC
  `;

  pool.query(SQL, [userId], (err, results) => {
    if (err) return callback(err);
    callback(null, results);
  });
};

