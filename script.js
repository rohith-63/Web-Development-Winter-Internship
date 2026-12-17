// ===== Feature 1: Dark / light mode button =====
const themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    themeButton.textContent = "Light mode";
  } else {
    themeButton.textContent = "Dark mode";
  }
});

// ===== Feature 2: Contact form email check =====
const form = document.querySelector("#contact form");
const emailInput = document.getElementById("emailInput");
const emailError = document.getElementById("emailError");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const email = emailInput.value.trim();

  if (email === "") {
    emailError.textContent = "Please enter your email address.";
    emailInput.focus();
  } else if (!emailPattern.test(email)) {
    emailError.textContent = "Please enter a valid email, like name@example.com.";
    emailInput.focus();
  } else {
    emailError.textContent = "";
    alert("Thank you! Your message has been sent.");
    form.reset();
  }
});

// Clear the error as soon as the user starts typing again
emailInput.addEventListener("input", function () {
  emailError.textContent = "";
});

// ===== Feature 3: Back to top button =====
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
