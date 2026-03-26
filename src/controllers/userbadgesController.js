const model = require('../models/userbadgesModel')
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
