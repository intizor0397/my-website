// Find the button and the message <p> by their IDs
const contactButton = document.getElementById("contactButton");
const message = document.getElementById("message");

// Add a click event
contactButton.addEventListener("click", function () {
  message.textContent = "Hi! Thanks for visiting my website 😊";
});
