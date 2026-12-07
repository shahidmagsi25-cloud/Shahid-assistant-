
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");
const installBtn = document.getElementById("installBtn");

const HISTORY_KEY = "shahid-assistant-chat-v1";
let installPrompt = null;

function loadHistory() {
  try {
    return JSON.parse(
      localStorage.getItem(HISTORY_KEY) || "[]"
    );
  } catch {
    return [];
  }
}

function addMessage(text, sender, save = true) {
  const message = document.createElement("p");
  message.className = "message";
  message.textContent = sender + ": " + text;

  chatBox.appendChild(message);
  chatBox.scrollTop = chatBox.scrollHeight;

  if (save) {
    const history = loadHistory();
    history.push({ sender, text });

    localStorage.setItem(
      HISTORY_KEY,
      JSON.stringify(history.slice(-100))
    );
  }
}

function restoreHistory() {
  const history = loadHistory();

  if (history.length === 0) return;

  chatBox.innerHTML = "";

  history.forEach(item => {
    addMessage(item.text, item.sender, false);
  });
}

function sendMessage() {
  const text = userInput.value.trim();

  if (!text) return;

  addMessage(text, "You");

  addMessage(
    "آپ کا پیغام محفوظ ہوگیا ہے۔ حقیقی AI سروس ابھی کنیکٹ کرنا باقی ہے۔",
    "MURSHAD"
  );

  userInput.value = "";
}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", event => {
  if (event.key === "Enter") sendMessage();
});

document.getElementById("menuBtn")
  .addEventListener("click", () => {

    if (confirm("کیا چیٹ ہسٹری صاف کرنی ہے؟")) {
      localStorage.removeItem(HISTORY_KEY);
      chatBox.innerHTML = "";
    }
  });

document.getElementById("connectBtn")
  .addEventListener("click", () => {
    alert("YouTube OAuth setup is coming next.");
  });

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
  installBtn.hidden = false;
});

installBtn.addEventListener("click", async () => {
  if (!installPrompt) {
    alert("Chrome menu سے Add to Home Screen منتخب کریں۔");
    return;
  }

  installPrompt.prompt();
  await installPrompt.userChoice;

  installPrompt = null;
  installBtn.hidden = true;
});

restoreHistory();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .then(() => console.log("SHAHID ASSISTANT Ready"))
      .catch(error => console.error(error));
  });
}
