document.addEventListener("DOMContentLoaded", function () {
  const userId = localStorage.getItem("user_id");
  const token = localStorage.getItem("token");
  const challengesList = document.getElementById("challengesList");


  // -----------------------------------
  // Load all challenges from backend
  // -----------------------------------
  function loadChallenges() {
    fetchMethod(
      "http://localhost:3000/api/challenges",
      (status, data) => {
        if (status !== 200) {
          alert(data.message || "Failed to load challenges");
          return;
        }

        challengesList.innerHTML = "";

        data.forEach((ch) => {
          const card = createChallengeCard(ch);
          challengesList.appendChild(card);
        });
      },
      "GET",
      null,
      token
    );
  }

  // -----------------------------------
  // Create challenge card element
  // -----------------------------------
  function createChallengeCard(challenge) {
    const card = document.createElement("div");
    card.className = "col-md-4 mb-3";
    card.innerHTML = `
      <div class="card h-100 p-3">
        <div class="card-body">
          <p>${challenge.description}</p>
          <p><strong>Points:</strong> ${challenge.points}</p>
          <button class="btn btn-primary btn-start" data-id="${challenge.challenge_id}">Start Challenge</button>
        </div>
      </div>
    `;

    // Add click listener to "Start Challenge" button
    card.querySelector(".btn-start").addEventListener("click", function () {
      const challengeId = this.dataset.id;
      // Navigate to challenge detail page
      window.location.href = `challenge-detail.html?id=${challengeId}`;
    });

    return card;
  }

  // -----------------------------------
  // Handle creating a new challenge
  // -----------------------------------
  const createForm = document.getElementById("createChallengeForm");
  if (createForm) {
    createForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const description = document.getElementById("challengeDescription").value.trim();
      const points = parseInt(document.getElementById("challengePoints").value.trim());
      const messageDiv = document.getElementById("challengeMessage");

      if (!description || isNaN(points)) {
        messageDiv.innerText = "Please enter valid description and points.";
        messageDiv.style.color = "red";
        return;
      }

      fetchMethod(
        "http://localhost:3000/api/challenges",
        (status, data) => {
          if (status !== 201) {
            messageDiv.innerText = data.message || "Failed to create challenge";
            messageDiv.style.color = "red";
            return;
          }

          // Add new challenge card dynamically
          const newCard = createChallengeCard(data);
          challengesList.appendChild(newCard);

          // Reset form & hide modal
          createForm.reset();
          const modalInstance = bootstrap.Modal.getInstance(document.getElementById("addChallengeModal"));
          if (modalInstance) modalInstance.hide();

          messageDiv.innerText = "Challenge created successfully!";
          messageDiv.style.color = "green";
        },
        "POST",
        { user_id: userId, description, points },
        token
      );
    });
  }

  loadChallenges(); // call immediately
});
