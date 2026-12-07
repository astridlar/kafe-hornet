// Skript för Kafé Hörnet

console.log("Hej nu kör vi!");

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");

  const isOpen = nav.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

const form = document.querySelector("#booking-form");

if (form) {
  const nameInput = document.querySelector("#name");
  const nameError = document.querySelector("#name-error");

  const emailInput = document.querySelector("#email");
  const emailError = document.querySelector("#email-error");

  const dateInput = document.querySelector("#date");
  const dateError = document.querySelector("#date-error");

  const timeInput = document.querySelector("#time");
  const timeError = document.querySelector("#time-error");

  const countInput = document.querySelector("#count");
  const countError = document.querySelector("#count-error");

  const confirmation = document.querySelector("#confirmation");
  const confirmationError = document.querySelector("#confirmation-error");

  const bookingComplete = document.querySelector("#booking-complete");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let allOk = true;

    if (nameInput.value.trim() === "") {
      nameError.classList.remove("hidden");
      allOk = false;
    } else {
      nameError.classList.add("hidden");
    }
    if (emailInput.value.includes("@")) {
      emailError.classList.add("hidden");
    } else {
      emailError.classList.remove("hidden");
      allOk = false;
    }

    const count = Number(countInput.value);

    if (count >= 1 && count <= 8) {
      countError.classList.add("hidden");
    } else {
      countError.classList.remove("hidden");
      allOk = false;
    }
    if (timeInput.value === "") {
      timeError.classList.remove("hidden");
      allOk = false;
    } else {
      timeError.classList.add("hidden");
    }
    if (dateInput.value === "") {
      dateError.classList.remove("hidden");
      allOk = false;
    } else {
      dateError.classList.add("hidden");
    }

    if (allOk) {
      confirmation.textContent =
        "Tack för din bokning " +
        nameInput.value.trim() +
        "! En bekräftelse är skickad till " +
        emailInput.value +
        ". Välkomna!";
      confirmation.classList.remove("hidden");
      bookingComplete.classList.add("hidden");
    } else {
      confirmation.classList.add("hidden");
    }
  });
}
