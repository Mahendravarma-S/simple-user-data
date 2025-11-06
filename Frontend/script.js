document.getElementById("userForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  const response = await fetch("http://<YOUR-BACKEND-IP>:3000/api/save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email }),
  });

  const data = await response.json();
  document.getElementById("message").textContent = data.message || data.error;
});
