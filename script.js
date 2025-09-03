document.getElementById("catBtn").addEventListener("click", () => {
  fetch("https://catfact.ninja/fact")
    .then(response => response.json())
    .then(data => {
      document.getElementById("cat").innerText = data.fact;
    })
    .catch(error => {
      document.getElementById("cat").innerText = "Could not fetch cat fact.";
      console.error("Error fetching cat fact:", error);
    });
});
