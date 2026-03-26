// document.addEventListener("DOMContentLoaded", function () {
//   const userId = localStorage.getItem("user_id"); // stored at login
//   const token = localStorage.getItem("token");    // JWT token

//   // Redirect to login if not logged in
//   if (!userId || !token) {
//     window.location.href = "login.html";
//     return;
//   }

//   // Logout button
//   document.getElementById("logoutBtn").addEventListener("click", function () {
//     localStorage.clear();
//     window.location.href = "login.html";
//   });

//   // Function to fetch latest user info
//   function loadUserProfile() {
//     fetchMethod(
//       `http://localhost:3000/api/users/${userId}`,
//       function (status, data) {
//         if (status !== 200) {
//           alert(data.message || "Failed to load profile");
//           return;
//         }

//         // Populate profile fields dynamically
//         document.getElementById("userIdDisplay").innerText = data.user_id;
//         document.getElementById("usernameDisplay").innerText = data.username;
//         document.getElementById("emailDisplay").innerText = data.email;
//         document.getElementById("pointsDisplay").innerText = data.points || 0;
//         // Load owned planets
//         fetchMethod(
//           `http://localhost:3000/api/planets/mine`,
//           function (s2, planets) {
//             if (s2 !== 200) return; // ignore
//             const container = document.getElementById('ownedPlanets');
//             if (!planets || planets.length === 0) {
//               container.innerText = 'None';
//               return;
//             }
//             container.innerHTML = planets.map(p => `<div>${p.planet_name} (unlocked: ${new Date(p.unlocked_at).toLocaleString()})</div>`).join('');
//           },
//           'GET',
//           null,
//           token
//         );
//       },
//       "GET",
//       null,
//       token
//     );
//   }

//   // Load user info on page load
//   loadUserProfile();

// });
/*=================================================================
  COSMIC EXPLORERS - PROFILE PAGE SCRIPT
  Handles user profile display, badges, planets, and leaderboard
  =================================================================*/

// Wait for DOM to be fully loaded before executing
document.addEventListener("DOMContentLoaded", function () {
  
  // === AUTHENTICATION CHECK ===
  // Get user credentials from local storage
  const userId = localStorage.getItem("user_id");
  const token = localStorage.getItem("token");

  // Redirect to login if not authenticated
  if (!userId || !token) {
    window.location.href = "login.html";
    return;
  }

  // === LOGOUT FUNCTIONALITY ===
  document.getElementById("logoutBtn").addEventListener("click", function () {
    // Clear all stored authentication data
    localStorage.clear();
    // Redirect to login page
    window.location.href = "login.html";
  });

  /*=================================================================
    FUNCTION: Load User Profile
    Fetches and displays user information
    =================================================================*/
  function loadUserProfile() {
    fetchMethod(
      `http://localhost:3000/api/users/${userId}`,
      function (status, data) {
        // Handle error responses
        if (status !== 200) {
          alert(data.message || "Failed to load profile");
          return;
        }

        // === POPULATE USER INFO ===
        // Update all username displays
        document.getElementById("userIdDisplay").innerText = data.user_id;
        document.getElementById("usernameDisplay").innerText = data.username;
        document.getElementById("usernameDisplay2").innerText = data.username;
        document.getElementById("emailDisplay").innerText = data.email;
        document.getElementById("pointsDisplay").innerText = data.points || 0;
      },
      "GET",
      null,
      token
    );
  }

  /*=================================================================
    FUNCTION: Load Owned Planets
    Fetches and displays planets unlocked by the user
    =================================================================*/
  function loadOwnedPlanets() {
    fetchMethod(
      `http://localhost:3000/api/planets/mine`,
      function (status, planets) {
        // Get the planets container
        const container = document.getElementById('ownedPlanets');
        
        // Handle error or empty response
        if (status !== 200 || !planets || planets.length === 0) {
          container.innerHTML = `
            <div class="text-center text-muted py-4">
              <i class="bi bi-globe fs-1 opacity-25"></i>
              <p class="mt-2">No planets unlocked yet</p>
              <small>Complete challenges to unlock planets!</small>
            </div>
          `;
          document.getElementById('planetsCount').innerText = '0';
          return;
        }

        // Update planets count
        document.getElementById('planetsCount').innerText = planets.length;

        // Create HTML for each planet
        container.innerHTML = planets.map(planet => `
          <div class="planet-item">
            <div class="planet-name">${planet.planet_name}</div>
            <div class="planet-date">
              <i class="bi bi-calendar-check me-1"></i>
              Unlocked: ${new Date(planet.unlocked_at).toLocaleDateString()}
            </div>
          </div>
        `).join('');
      },
      'GET',
      null,
      token
    );
  }

  /*=================================================================
    FUNCTION: Load User Badges
    Fetches and displays badges earned by the user
    =================================================================*/
  function loadUserBadges() {
    fetchMethod(
      `http://localhost:3000/api/users/${userId}/badges`,
      function (status, response) {
        const container = document.getElementById('badgesContainer');
        
        // Handle error response
        if (status !== 200) {
          container.innerHTML = `
            <div class="text-center text-muted py-4">
              <i class="bi bi-award fs-1 opacity-25"></i>
              <p class="mt-2">Unable to load badges</p>
            </div>
          `;
          return;
        }

        // Get badges array from response
        const badges = response.badges || response || [];
        
        // Handle empty badges
        if (!badges || badges.length === 0) {
          container.innerHTML = `
            <div class="text-center text-muted py-4">
              <i class="bi bi-award fs-1 opacity-25"></i>
              <p class="mt-2">No badges earned yet</p>
              <small>Complete challenges to earn badges!</small>
            </div>
          `;
          document.getElementById('badgesCount').innerText = '0';
          return;
        }

        // Update badges count
        document.getElementById('badgesCount').innerText = badges.length;

        // === BADGE ICONS MAP ===
        // Map badge types to Bootstrap icons
        const badgeIcons = {
          'First Steps': '🚀',
          'Planet Explorer': '🌍',
          'Challenge Master': '🏆',
          'Wellness Warrior': '💪',
          'Cosmic Pioneer': '⭐',
          'Space Cadet': '👨‍🚀',
          'default': '🎖️'
        };

        // Create HTML for each badge
        container.innerHTML = badges.map(badge => {
          const icon = badgeIcons[badge.badge_name] || badgeIcons['default'];
          return `
            <div class="badge-item">
              <span class="badge-icon">${icon}</span>
              <div class="badge-name">${badge.badge_name}</div>
              <div class="badge-desc">${badge.description || 'Special achievement'}</div>
            </div>
          `;
        }).join('');
      },
      'GET',
      null,
      token
    );
  }

  /*=================================================================
    FUNCTION: Load Completed Challenges Count
    Fetches number of challenges completed by user
    =================================================================*/
  function loadChallengesCompleted() {
    fetchMethod(
      `http://localhost:3000/api/users/${userId}/completions`,
      function (status, response) {
        // Handle response
        if (staatus === 200 && response && response.completions) {
          const count = response.completions.length || 0;
          document.getElementById('challengesCompleted').innerText = count;
        } else {
          document.getElementById('challengesCompleted').innerText = '0';
        }
      },
      'GET',
      null,
      token
    );
  }

  /*=================================================================
    FUNCTION: Load Leaderboard
    Fetches and displays top users ranked by points
    =================================================================*/
  function loadLeaderboard() {
    fetchMethod(
      `http://localhost:3000/api/users`,
      function (status, users) {
        const leaderboardBody = document.getElementById('leaderboardBody');
        
        // Handle error response
        if (status !== 200 || !users || users.length === 0) {
          leaderboardBody.innerHTML = `
            <tr>
              <td colspan="3" class="text-center text-muted py-4">
                <i class="bi bi-bar-chart fs-1 opacity-25"></i>
                <p class="mt-2">No data available</p>
              </td>
            </tr>
          `;
          return;
        }

        // Sort users by points (descending order)
        const sortedUsers = users.sort((a, b) => (b.points || 0) - (a.points || 0));
        
        // Take top 10 users only
        const topUsers = sortedUsers.slice(0, 10);

        // === GENERATE LEADERBOARD ROWS ===
        leaderboardBody.innerHTML = topUsers.map((user, index) => {
          const rank = index + 1;
          const isCurrentUser = user.user_id == userId;
          
          // Determine rank badge style
          let rankBadgeClass = 'regular';
          if (rank === 1) rankBadgeClass = 'gold';
          else if (rank === 2) rankBadgeClass = 'silver';
          else if (rank === 3) rankBadgeClass = 'bronze';

          // Add special styling for current user
          const rowClass = isCurrentUser ? 'current-user' : '';

          // Create row HTML
          return `
            <tr class="${rowClass}">
              <td>
                <span class="rank-badge ${rankBadgeClass}">${rank}</span>
              </td>
              <td>
                ${user.username}
                ${isCurrentUser ? '<i class="bi bi-star-fill text-warning ms-2"></i>' : ''}
              </td>
              <td class="text-end">
                <strong>${user.points || 0}</strong>
                <i class="bi bi-trophy-fill text-warning ms-1"></i>
              </td>
            </tr>
          `;
        }).join('');
      },
      'GET',
      null,
      token
    );
  }

  /*=================================================================
    INITIALIZE ALL SECTIONS
    Load all data when page loads
    =================================================================*/
  
  // Load user profile information
  loadUserProfile();
  
  // Load owned planets
  loadOwnedPlanets();
  
  // Load user badges
  loadUserBadges();
  
  // Load challenges completed count
  loadChallengesCompleted();
  
  // Load global leaderboard
  loadLeaderboard();

});
