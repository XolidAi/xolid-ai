
const form = document.getElementById("chatForm");
const input = document.getElementById("userInput");
const chat = document.getElementById("chat");

function addMessage(message, type) {
  const div = document.createElement("div");
  div.className = "message " + type;
  div.textContent = message;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function getReply(text) {
  const q = text.toLowerCase();

  if (/привет|здравствуй|hello|hi\b/.test(q)) {
    return "Hello! Привет! Assalomu alaykum! Men XOLID AI.";
  }

  if (/isming|ismingiz|sening isming|what is your name|your name|как тебя зовут/.test(q)) {
    return "Mening ismim XOLID AI. Men sizning aqlli yordamchingizman!";
  }

  if (/salom|assalomu|hello|привет/.test(q)) {
    return "Va alaykum assalom! Sizga qanday yordam beray?";
  }

  if (/rahmat|спасибо|thank you|thanks/.test(q)) {
    return "Arzimaydi! Har doim yordam berishga tayyorman.";
  }

  if (/qalaysan|qandaysan|how are you|как дела/.test(q)) {
    return "Yaxshiman! Sizga yordam berishga tayyorman.";
  }

  if (/xayr|goodbye|bye|пока/.test(q)) {
    return "Xayr! Yana ko‘rishguncha!";
  }

  return "Savolingizni tushundim. Hozircha bilimlar bazam cheklangan. Keyingi versiyada haqiqiy AI modelini ulaymiz.";
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const message = input.value.trim();
  if (!message) return;

  addMessage(message, "user");
  input.value = "";

  const reply = getReply(message);

  setTimeout(function() {
    addMessage(reply, "bot");
  }, 400);
});
