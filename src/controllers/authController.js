// controller for pre token generation
module.exports.preTokenGeneration = (req, res, next) => {
    res.locals.user_id = req.body.id;
    res.locals.username = req.body.username;
    next();
}

// controller for sending token
module.exports.sendToken = (req, res, next) => {
    res.locals.message = `Token is generated.`;
    next();
}

// controller for token verification
module.exports.tokenVerification = (req, res, next) => {
    res.status(200).json({
        user_id: res.locals.user_id,
        username: res.locals.username,
        message: "Token is verified."
    });
}

// controller for bcrypt compare
module.exports.showCompareSuccess = (req, res, next) => {
    res.status(200).json({
        message: "Compare is successful."
    });
}

// controller for pre-bcrypt compare
module.exports.preCompareBcrypt = (req, res, next) => {
    res.locals.hash = req.body.hash;
    next();
}

// controller to show hashing
module.exports.showHashing = (req, res, next) => {
    res.status(200).json({
        hash: res.locals.hash,
        message: `Hash is successful.`
    });
}