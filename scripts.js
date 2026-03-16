function sendMessage(event) {
  event.preventDefault();
  document.getElementById("confirmation").textContent =
    "✅ Thank you! Your message has been sent.";
}