
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");

function sendMessage() {
  const message = userInput.value.trim();

  if (!message) return;

  const userMessage = document.createElement("p");
  userMessage.className = "message";
  userMessage.textContent = "You: " + message;
  chatBox.appendChild(userMessage);

  const reply = document.createElement("p");
  reply.className = "message";
  reply.textContent =
    "MURSHAD: آپ کا پیغام موصول ہوگیا ہے۔ AI سروس کنیکٹ ہونے کے بعد میں آپ کو مکمل جواب دے سکوں گا۔";

  chatBox.appendChild(reply);

  userInput.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;
}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    sendMessage();
  }
});

document.getElementById("menuBtn").addEventListener("click", () => {
  alert("SHAHID ASSISTANT MENU");
});

document.getElementById("connectBtn").addEventListener("click", () => {
  alert("YouTube OAuth connection will be added in the next stage.");
});
