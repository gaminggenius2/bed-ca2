const pool = require("../services/db");

const SQLSTATEMENT = `
DROP TABLE IF EXISTS user_Planets;
DROP TABLE IF EXISTS UserBadge;
DROP TABLE IF EXISTS Badge;
DROP TABLE IF EXISTS UserCompletion;
DROP TABLE IF EXISTS WellnessChallenge;
DROP TABLE IF EXISTS Planets;
DROP TABLE IF EXISTS User;
DROP TABLE IF EXISTS Reviews;

CREATE TABLE User (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  points INT DEFAULT 0
);

INSERT INTO User(username,email,password,points) VALUES
('newuser','abcd@email.com','newuser',0),
('admin','admin@email.com','admin',0),
('system','system@email.com','system',0),
('user1','abcde@email.com','user1',0),
('john','john@email.com','john',100);

CREATE TABLE WellnessChallenge (
  challenge_id INT AUTO_INCREMENT PRIMARY KEY,
  creator_id INT NOT NULL,
  description TEXT NOT NULL,
  points INT NOT NULL
);

INSERT INTO WellnessChallenge (creator_id, description, points) VALUES
(1,'Complete a 10-minute mindful breathing session to stabilize your spacecraft systems', 20),
(2,'Go for a 15-minute walk to explore a nearby asteroid field', 30),
(3,'Drink at least 8 glasses of water to maintain oxygen levels on your space mission', 25),
(4,'Stretch your body for 10 minutes to prepare for low-gravity exploration', 20),
(5,'Sleep at least 7 hours to recharge your ships energy core', 40),
(6,'Eat one serving of fruits or vegetables to sustain your space colony', 25),
(7,'Avoid screens for 30 minutes before bed to reduce cosmic radiation exposure', 30),
(8,'Write down 3 things you are grateful for to boost crew morale', 20),
(9,'Complete a 20-minute workout to strengthen your astronaut training', 45),
(10,'Take a short break from studying or work to prevent mental overload during space travel', 15);

CREATE TABLE Reviews (
  review_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  rating INT NOT NULL,
  comment TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Badge (
  badge_id INT AUTO_INCREMENT PRIMARY KEY,
  milestone INT NOT NULL,
  name VARCHAR(100),
  description TEXT
);

CREATE TABLE UserBadge (
  user_badge_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  badge_id INT NOT NULL,
  UNIQUE (user_id, badge_id)
);

INSERT INTO Badge (milestone, name, description) VALUES
(100, 'Bronze Badge', 'Reached 100 points'),
(200, 'Silver Badge', 'Reached 200 points'),
(300, 'Gold Badge', 'Reached 300 points'),
(400, 'Diamond Badge', 'Reached 400 points');

CREATE TABLE Planets (
  planet_id INT AUTO_INCREMENT PRIMARY KEY,
  planet_name VARCHAR(50) NOT NULL,
  required_points INT NOT NULL,
  description VARCHAR(255)
);

INSERT INTO Planets (planet_name, required_points, description) VALUES
('Earth', 100, 'Starting planet for all explorers'),
('Mars', 300, 'The red planet of endurance'),
('Jupiter', 500, 'A giant test of commitment');


CREATE TABLE user_Planets (
  user_planet_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  planet_id INT NOT NULL,
  unlocked_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
`;

pool.query(SQLSTATEMENT, (error, results) => {
  if (error) {
    console.error("Error creating tables:", error);
  } else {
    console.log("Tables created successfully");
  }
  process.exit();
});
