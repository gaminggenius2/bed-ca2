const model = require('../models/userModel')
module.exports.createuser = (req, res) => { //q1
    const data = req.body;

    // ensure points defaults to 0 when not provided
    if (data.points === undefined || data.points === null) {
        data.points = 0;
    }

    model.createUser(data, (err, dbResult) => {
        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        return res.status(201).json({
            message: "user created successfully.",
            Id: dbResult.insertId,
            username: data.username,
            email: data.email,
            points: data.points
        });
    });
};
//////////////////////////////////////////////////////////////////////////////////////////
module.exports.getAllUsers = (req, res) => {//q2
    model.getAllUsers((err, results) => {
        if (err) {
            console.error("Database error:", err);
            return res.status(500).json({ message: "Internal Server Error" });
        }

        const users = results.map(user => ({
            user_id: user.user_id,  
            username: user.username,
            email: user.email,
            points: user.points === null ? 0 : user.points
        }));

        return res.status(200).json(users);
    });
};
///////////////////////////////////////////////////////////////////////////////////////////
module.exports.getUserById = (req,res) => {//q3
    const id = req.params.id;

    model.getuserbyid(id, (err, results) => {
        if (err) return res.status(500).json(err);
        if (!results || results.length === 0) return res.status(404).json({
             message: 'User not found.' });

        const user = results[0];
        if (user.points === null || user.points === undefined) {
            user.points = 0;
        }

        res.status(200).json(user);
    });
}
///////////////////////////////////////////////////////////////////////
module.exports.getuserbyid = (req, res, next) => {//q4
    const userId = req.params.id;

    model.getuserbyid(userId, (err, results) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        if (results.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        // store user for next middleware
        req.user = results[0];
        next();
    });
};
module.exports.checkDuplicateUsername = (req, res, next) => {//q4 middleware to check duplicate username
    const userId = req.params.id;
    const { username } = req.body;

    if (!username) 
    return next(); // skip if username not updated

    model.getUserByUsername(username, userId, (err, results) => {
        if (err) return res.status(500).json({ message: err.message });

        if (results.length > 0) {
            return res.status(409).json({ message: "Username already exists" });
        }

        next(); 
    });
};
module.exports.updateUser = (req, res) => {//q4 update users points and/or username if necessary
    const userId = req.params.id;
    const { username, points } = req.body;

    const updatedPoints =
        points !== undefined ? points : req.user.points;

    model.updateUser(userId, username, updatedPoints, err => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        res.status(200).json({
            user_id: Number(userId),
            username,
            points: updatedPoints
        });
    });
};
/////////////////////////////////////////////////////////////
module.exports.checkusernameoremail = (req, res, next) => {//error handling to check for duplicate email and username for q1 (different from q4 checkduplicateusername)
    const { username, email } = req.body;

    // Validate input
    if (!username || !email) {
        return res.status(400).json({
            message: "Username and email are required"
        });
    }

    model.checkusernameoremailexists(username, email, (err, results) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        if (results.length > 0) {
            return res.status(409).json({
                message: "Username or email already exists"
            });
        }

        next();
    });
};

module.exports.userLogin = (req, res, next) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password are required"
        });
    }

    model.getUserByUsernameForLogin(username, (err, results) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        if (results.length === 0) {
            return res.status(401).json({
                message: "Invalid username or password"
            });
        }

        req.user = results[0];
        req.password = password;
        res.locals.userId = results[0].user_id;
        res.locals.username = results[0].username;
        res.locals.message = "Login successful";
        next();
    });
};

module.exports.registerUser = (req, res, next) => {
    const { username, email } = req.body;
    const hashedPassword = res.locals.hash;

    model.createUser({ username, email, password: hashedPassword, points: 0 }, (err, dbResult) => {
        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        res.locals.userId = dbResult.insertId;
        res.locals.username = username;
        res.locals.message = "User registered successfully";

        next();
    });
};

module.exports.showUserProfile = (req, res) => {
    res.status(200).json({
        user_id: req.user.user_id,
        username: req.user.username,
        email: req.user.email,
        points: req.user.points || 0
    });
};