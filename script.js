// Contact form functionality

document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("contactForm");

  const response = document.getElementById("response");

  form.addEventListener("submit", function (e) {

    e.preventDefault();

    // Get input values

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {

      response.style.color = "red";

      response.innerText = "⚠️ Please fill in all fields.";

      return;

    }

    // Simple email validation

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

      response.style.color = "red";

      response.innerText = "⚠️ Please enter a valid email.";

      return;

    }

    // Show success message

    response.style.color = "green";

    response.innerText = `✅ Thanks ${name}, your message has been sent!`;

    // Reset form

    form.reset();

  });

});

// Smooth scroll for navigation links

document.querySelectorAll("nav a").forEach(link => {

  link.addEventListener("click", function (e) {

    e.preventDefault();

    const targetId = this.getAttribute("href").substring(1);

    const targetSection = document.getElementById(targetId);

    window.scrollTo({

      top: targetSection.offsetTop - 50,

      behavior: "smooth"

    });

  });

});