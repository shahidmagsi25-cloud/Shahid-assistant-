
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");

function addMessage(text, sender) {
  const message = document.createElement("p");
  message.className = "message";
  message.textContent = sender + ": " + text;
  chatBox.appendChild(message);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  addMessage(message, "You");

  addMessage(
    "آپ کا پیغام موصول ہوگیا ہے۔ AI انجن کنیکٹ ہونے کے بعد میں جواب دوں گا۔",
    "MURSHAD"
  );

  userInput.value = "";
}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", event => {
  if (event.key === "Enter") sendMessage();
});

document.getElementById("menuBtn").addEventListener("click", () => {
  alert("SHAHID ASSISTANT MENU");
});

document.getElementById("connectBtn").addEventListener("click", () => {
  alert("YouTube OAuth will be connected in the next stage.");
});

// Register Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .then(() => console.log("SHAHID ASSISTANT Ready"))
      .catch(error => console.error("SW Error:", error));
  });
}
