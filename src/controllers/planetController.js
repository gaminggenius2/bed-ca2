const model = require('../models/planetModel')

module.exports.unlockPlanet = (req, res) => {

	const planetId = req.params.planet_id;
	const userId = res.locals.userId;

	if (!userId) {
		return res.status(401).json({
			message: "Please log in"
		});
	}

	model.getPlanetById(planetId, (err, planet) => {
		if (err) return res.status(500).json({ message: err.message });

		if (!planet) {
			return res.status(404).json({
				message: "Planet not found"
			});
		}

		model.checkPlanetExplored(userId, planetId, (err, explored) => {
			if (err) return res.status(500).json({ message: err.message });

			if (explored) {
				return res.status(409).json({
					message: "Planet already unlocked"
				});
			}

			model.getUserPoints(userId, (err, points) => {
				if (err) return res.status(500).json({ message: err.message });

				if (points < planet.required_points) {
					return res.status(400).json({
						message: "Not enough points to unlock this world"
					});
				}

				model.unlockPlanet(userId, planetId, planet.required_points, (err) => {
					if (err) return res.status(500).json({ message: err.message });

					res.status(201).json({
						message: "World unlocked successfully!",
						planet_id: Number(planetId),
						points_spent: planet.required_points
					});
				});
			});
		});
	});
};


// Get all planets unlocked by the logged-in user
module.exports.getMyPlanets = (req, res) => {
  const userId = res.locals.userId; // JWT sets this

  if (!userId) {
    return res.status(401).json({ message: "Please log in" });
  }

  model.getUserPlanets(userId, (err, planets) => {
    if (err) return res.status(500).json({ message: err.message });

    res.status(200).json(planets);
  });
};
