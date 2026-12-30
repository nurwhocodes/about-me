const button = document.getElementById('hype');
const message = document.getElementById('message');

let clicks = 0;

button.addEventListener("click", function() {
 clicks = clicks + 1;
 message.textContent = "You hyped yourself " + clicks + " times!";
 if (clicks >= 5) {
  message.textContent = "Thanks for hyping yourself!";
 }
});