const pool = require('../services/db')
module.exports.createUser = (data, callback) => {
    const sql = `
        INSERT INTO User (username, email, password, points)
        VALUES (?, ?, ?, ?)
    `;
    pool.query(sql, [data.username, data.email, data.password, data.points || 0], callback);
};
/////////////////////////////////////////////////////
module.exports.getAllUsers = (callback) => {//q2 get all users
    const SQL = `SELECT * FROM User
    `; 
    pool.query(SQL, callback);
};
/////////////////////////////////////////////////////////////////////////////////////////////
module.exports.getuserbyid = (id,callback) => //q3, q4 middleware; find a specific user using user id
{
     const SQL = `
        SELECT *
        FROM User
        WHERE user_id = ?;
    `;
    pool.query(SQL, [id], callback);
};
//////////////////////////////////////////////////////////////////////////////////////

module.exports.getUserByUsername = (username, userId, callback) => {//q4 check if username is duplicate or not
    const SQL = `SELECT * 
    FROM User 
    WHERE username = ?
    AND user_id != ?`;
    pool.query(SQL, [username, userId], callback);
};

module.exports.updateUser = (userId, username, points, callback) => {//q4
    const SQL = `UPDATE User
     SET username = ?, points = ? 
     WHERE user_id = ?`;
    pool.query(SQL, [username, points, userId], callback);
};
/////////////////////////////////////////////////////////////////
module.exports.checkusernameoremailexists = (username, email, callback) => {
    const SQL = `
        SELECT * FROM User
        WHERE username = ? OR email = ?
    `;
    pool.query(SQL, [username, email], callback);
};

module.exports.getUserByUsernameForLogin = (username, callback) => {
    const SQL = `
        SELECT user_id, username, password, email FROM User
        WHERE username = ?
    `;
    pool.query(SQL, [username], callback);
};