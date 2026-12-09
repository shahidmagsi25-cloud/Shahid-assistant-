
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");
const installBtn = document.getElementById("installBtn");
const menuBtn = document.getElementById("menuBtn");
const connectBtn = document.getElementById("connectBtn");
const sidebar = document.querySelector(".sidebar");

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

function saveHistory(history) {
  try {
    localStorage.setItem(
      HISTORY_KEY,
      JSON.stringify(history.slice(-100))
    );
  } catch (error) {
    console.error("History save failed:", error);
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
    saveHistory(history);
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
    "آپ کا پیغام موصول ہوگیا ہے۔ MURSHAD AI کا حقیقی Gemini کنکشن اگلے مرحلے میں مکمل ہوگا۔",
    "MURSHAD"
  );

  userInput.value = "";
  userInput.focus();
}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    sendMessage();
  }
});

// Mobile Menu

menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

// Close mobile menu after navigation

document.querySelectorAll(".navigation a").forEach(link => {
  link.addEventListener("click", () => {
    sidebar.classList.remove("open");

    document.querySelectorAll(".navigation a")
      .forEach(item => item.classList.remove("active"));

    link.classList.add("active");
  });
});

// Clear Chat History

function clearChatHistory() {
  if (!confirm("کیا آپ واقعی چیٹ ہسٹری صاف کرنا چاہتے ہیں؟")) {
    return;
  }

  localStorage.removeItem(HISTORY_KEY);
  chatBox.innerHTML = "";

  addMessage(
    "Assalam-o-Alaikum! I am MURSHAD. How can I help you?",
    "MURSHAD"
  );
}


// YouTube Channel Information

const channelName = document.getElementById("channelName");
const subscriberCount = document.getElementById("subscriberCount");
const totalViews = document.getElementById("totalViews");
const totalVideos = document.getElementById("totalVideos");
const analyticsStatus = document.getElementById("analyticsStatus");

connectBtn.addEventListener("click", () => {
  analyticsStatus.textContent =
    "YouTube OAuth connection is not configured yet. Real channel analytics will appear after secure Google authorization is added.";

  alert(
    "YouTube connection ابھی مکمل نہیں ہے۔ اگلے مرحلے میں Google OAuth اور YouTube API شامل کریں گے۔"
  );
});

// PWA Installation

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
  installBtn.hidden = false;
});

installBtn.addEventListener("click", async () => {
  if (!installPrompt) {
    alert(
      "Chrome menu سے Add to Home Screen منتخب کریں۔"
    );
    return;
  }

  installPrompt.prompt();

  await installPrompt.userChoice;

  installPrompt = null;
  installBtn.hidden = true;
});

window.addEventListener("appinstalled", () => {
  installBtn.hidden = true;
  installPrompt = null;
});

// Restore previous conversations

restoreHistory();

// Service Worker

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .then(() => {
        console.log("SHAHID ASSISTANT Ready");
      })
      .catch(error => {
        console.error("Service Worker Error:", error);
      });
  });
}
