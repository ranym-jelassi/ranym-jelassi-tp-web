
// 1. Mobile navigation menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close menu after clicking a navigation link
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// 2. Reservation form validation
const reservationForm = document.getElementById("reservationForm");
const formMessage = document.getElementById("formMessage");
const dateInput = document.getElementById("date");

// Prevent selecting a past date
const today = new Date();
const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localDate;

reservationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const date = dateInput.value;
    const personnes = Number(
        document.getElementById("personnes").value
    );

    if (nom === "" || date === "" || personnes < 1 ||
        personnes > 20 || !Number.isInteger(personnes)) {
        formMessage.textContent = "Veuillez vérifier vos informations.";
        formMessage.style.color = "red";
        return;
    }

    if (date < localDate) {
        formMessage.textContent = "Veuillez choisir une date valide.";
        formMessage.style.color = "red";
        return;
    }

    formMessage.style.color = "green";
    formMessage.textContent =
        "Merci " + nom + " ! Votre demande de réservation pour " +
        personnes + " personne(s) le " + date +
        " a été enregistrée.";

    reservationForm.reset();
    dateInput.min = localDate;
});
