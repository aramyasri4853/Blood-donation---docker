document.addEventListener("DOMContentLoaded", () => {
  const donorForm = document.getElementById("donorForm");
  const messageEl = document.getElementById("message");

  donorForm?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const donorData = {
      name: document.getElementById("name").value,
      age: document.getElementById("age").value,
      bloodGroup: document.getElementById("bloodGroup").value,
      city: document.getElementById("city").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
    };

    try {
      const response = await fetch("http://localhost:5000/api/donors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(donorData),
      });

      const result = await response.json();

      if (response.ok) {
        messageEl.style.color = "green";
        messageEl.textContent = "Donor registered successfully!";
        donorForm.reset();
      } else {
        messageEl.style.color = "red";
        messageEl.textContent = result.message || "Failed to register donor.";
      }
    } catch (error) {
      console.error(error);
      messageEl.style.color = "red";
      messageEl.textContent = "Error connecting to server.";
    }
  });
});
