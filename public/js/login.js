document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("LoginForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    fetchMethod(
      "http://localhost:3000/api/users/login",
      function (status, data) {
        if (status !== 200) {
          alert(data?.message || "Login failed");
          return;
        }

        // store user info
        localStorage.setItem("token", data.token);
        localStorage.setItem("user_id", data.user_id);

        // redirect
        window.location.href = "profile.html";
      },
      "POST",
      { username, password }
    );
  });
});
