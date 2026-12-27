
// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("active");

  if (navLinks.classList.contains("active")) {
    menuBtn.textContent = "✕";
  } else {
    menuBtn.textContent = "☰";
  }
});

// CLOSE MENU AFTER CLICKING A LINK

const navItems = document.querySelectorAll("#navLinks a");

navItems.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
    menuBtn.textContent = "☰";
  });
});

// APPOINTMENT FORM

const appointmentForm = document.getElementById("appointmentForm");

appointmentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("patientName").value;
  const phone = document.getElementById("patientPhone").value;
  const treatment = document.getElementById("treatment").value;

  if (name.trim() === "" || phone.length !== 10 || treatment === "") {
    alert("Please enter valid appointment details.");
    return;
  }

  alert(
    "Thank you, " + name +
    "! Your appointment request has been filled successfully. " +
    "Please contact the clinic to confirm your appointment."
  );

  appointmentForm.reset();
});
