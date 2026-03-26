// challenge-detail.js
document.addEventListener("DOMContentLoaded", function () {
  const userId = localStorage.getItem("user_id");
  const token = localStorage.getItem("token");

  // Require login
  if (!userId || !token) {
    alert("You must login to attempt a challenge.");
    window.location.href = "login.html";
    return;
  }

  const descriptionEl = document.getElementById("challengeDescription");
  const pointsEl = document.getElementById("challengePoints");
  const completeBtn = document.getElementById("completeChallengeBtn");
  const quitBtn = document.getElementById("quitChallengeBtn");

  // allow updating points later
  let challengePoints = 0;

  // Get challenge ID from URL
  const challengeId = new URLSearchParams(window.location.search).get("id");
  if (!challengeId) {
    window.location.href = "challenges.html";
    return;
  }

  // Disable button until challenge is loaded
  completeBtn.disabled = true;

  // Fetch challenge details
  fetchMethod(
    "http://localhost:3000/api/challenges",
    (status, data) => {
      if (status !== 200) {
        alert("Failed to load challenge.");
        return;
      }

      const challenge = data.find(c => c.challenge_id == challengeId);
      if (!challenge) {
        alert("Challenge not found.");
        window.location.href = "challenges.html";
        return;
      }

      // Display details
      descriptionEl.innerText = challenge.description;
      pointsEl.innerText = challenge.points;
      challengePoints = challenge.points;

      // Enable button
      completeBtn.disabled = false;
    },
    "GET",
    null,
    token
  );

  // Complete / Start Challenge
  completeBtn.addEventListener("click", function () {
    fetchMethod(
      `http://localhost:3000/api/challenges/${challengeId}/addpoints`,
      (status, data) => {
        if (status !== 200) {
          alert(data.message || "Failed to complete challenge.");
          return;
        }

          // Show both challenge points earned and total points
      alert(
        `You earned ${data.challengePoints} points from this challenge!\n` +
        `Your total points is now ${data.totalPoints}.`
      );

        //  update points display on profile
        const profilePointsDisplay = document.getElementById("pointsDisplay");
        if (profilePointsDisplay) profilePointsDisplay.innerText = data.points;

        // Redirect back to challenges page
        window.location.href = "challenges.html";
      },
      "POST",
      { user_id: userId }, // do not send points, backend handles it
      token
    );
  });

  // Quit Challenge
  quitBtn.addEventListener("click", function () {
    if (confirm("Are you sure you want to quit this challenge?")) {
      window.location.href = "challenges.html";
    }
  });
});
