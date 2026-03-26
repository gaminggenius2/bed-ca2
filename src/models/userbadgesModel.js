const pool = require('../services/db');

module.exports.getBadgesByUserId = (userId, callback) => {
  const sql = `
    SELECT b.badge_id, b.name, b.milestone, b.description
    FROM UserBadge ub
    JOIN Badge b ON ub.badge_id = b.badge_id
    WHERE ub.user_id = ?
    ORDER BY b.milestone ASC
  `;

  pool.query(sql, [userId], callback);
};
