# Starter Repository for Assignment
You are required to build your folder structures for your project.


to start the project, run npm run dev and go to localhost 3000

Cosmic Explorers allows users to:

Register and login to their account.

Complete wellness challenges to earn points.

Submit reviews and ratings for challenges. rating is from 1-5 and users can submit as many reviews as they want

buy and discover planets as they reach point milestones

login is required for this game

if they arent, they can see what the game is about but cannot do any actions
###  Core Features
- **User Authentication** - Secure registration and login with JWT tokens
- **Wellness Challenges** - Space-themed daily wellness tasks
- **Points System** - Earn points by completing challenges
- **Planet Unlocking** - Unlock new planets as you progress
- **Leaderboard** - Compare your progress with other explorers
- **Reviews** - Share your experience and rate the platform

###  Pages
1. **Home** - Landing page with overview
2. **Challenges** - Browse and complete wellness challenges
3. **Challenge Detail** - View detailed information about specific challenges
4. **Profile** - View your stats, badges, planets, and position on leaderboard
5. **Reviews** - Submit and view platform reviews
6. **Login/Register** - User authentication

### Frontend
- HTML5, CSS3, JavaScript (ES6+)
- Bootstrap 5.3.2
- Bootstrap Icons


### Backend
- Node.js
- Express.js
- MySQL (MySQL2)
- JWT for authentication
- Bcrypt for password hashing
- Nodemon

cosmic-explorers/
├── public/                 # Frontend files
│   ├── css/               # Stylesheets
│   │   ├── profile.css    # Profile page styles
│   │   ├── challenges.css # Challenges page styles
│   │   ├── reviews.css    # Reviews page styles
│   │   └── ...
│   ├── js/                # JavaScript files
│   │   ├── profile.js     # Profile page logic
│   │   ├── challenges.js  # Challenges page logic
│   │   ├── reviews.js     # Reviews page logic
│   │   ├── navbar.js      # Navigation bar logic
│   │   └── fetchmethod.js # API request helper
|   |   └── ...           
│   ├── images/            # Image assets
│   └── *.html             # HTML pages
├── src/                   # Backend files
│   ├── configs/           # Configuration files
│   │   ├── createSchema.js
│   │   └── initTables.js
│   ├── controllers/       # Request handlers
│   │   ├── userController.js
│   │   ├── wellnessChallengeController.js
│   │   ├── reviewsController.js
│   │   └── ...
│   ├── models/            # Database models
│   │   ├── userModel.js
│   │   ├── wellnessChallengeModel.js
│   │   └── ...
│   ├── routes/            # API routes
│   │   ├── mainRoutes.js
│   │   ├── usersRoutes.js
│   │   ├── challengesRoutes.js
│   │   └── reviewsRoutes.js
|   |   └── planetRoutes.js
|   |   └──userbadgesRoute.js
│   ├── middlewares/       # Custom middleware
│   │   ├── jwtMiddleware.js
│   │   └── bcryptMiddleware.js
│   ├── services/          # External services
│   │   └── db.js          # Database connection
│   └── app.js             # Express app configuration
├── index.js               # Entry point
├── package.json           # Dependencies
└── README.md     