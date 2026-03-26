function fetchMethod(url, callback, method = "GET", data = null, token = null) {
  const headers = {};

  if (data) headers["Content-Type"] = "application/json";
  if (token) headers["Authorization"] = "Bearer " + token;

  const options = {
    method: method.toUpperCase(),
    headers
  };

  if (method.toUpperCase() !== "GET" && data) {
    options.body = JSON.stringify(data);
  }

  fetch(url, options)
    .then((response) => {
      if (response.status === 204) {
        callback(response.status, {});
      } else {
        response.json().then((data) => callback(response.status, data));
      }
    })
    .catch((err) => console.error("Fetch error:", err));
}
