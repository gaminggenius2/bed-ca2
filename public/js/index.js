document.addEventListener("DOMContentLoaded", function () {
  // Map planet names to their IDs
  const planetMap = {
    Earth: 1,
    Mars: 2,
    Jupiter: 3,
  };

  // Function to unlock a planet
  async function buyPlanet(planetName) {
    const planetId = planetMap[planetName];
    if (!planetId) {
      alert("Unknown planet.");
      return;
    }

    // Get token from localStorage
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must be logged in to unlock planets.");
      window.location.href = "login.html";
      return;
    }

    try {
      // Send POST request to unlock planet
      const res = await fetch(`http://localhost:3000/api/planets/${planetId}/unlock`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({}), // empty body is fine
      });

      const data = await res.json();

      if (res.status === 201) {
        alert(`${planetName} unlocked! You spent ${data.points_spent} points.`);

        // Disable the button after unlocking
        const button = document.querySelector(`button[data-planet='${planetName}']`);
        if (button) {
          button.disabled = true;
          button.textContent = `${planetName} Unlocked`;
        }
      } else if (res.status === 401) {
        alert("Session expired or invalid token. Please log in again.");
        localStorage.removeItem("token"); // remove invalid token
        window.location.href = "login.html";
      } else {
        alert(data.message || "Failed to unlock planet.");
      }
    } catch (err) {
      console.error("Error unlocking planet:", err);
      alert("Something went wrong. Try again.");
    }
  }

  // Attach globally for inline onclicks
  window.buyPlanet = buyPlanet;

  // Optional: Disable buttons if user not logged in
  const userToken = localStorage.getItem("token");
  if (!userToken) {
    document.querySelectorAll(".btn-primary").forEach(btn => btn.disabled = false); // keep enabled, let login redirect
  }
});
