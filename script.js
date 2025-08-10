const startChatBtn = document.getElementById("startChatBtn");
const chatSection = document.getElementById("chat");
const chatWindow = document.getElementById("chatWindow");
const composer = document.getElementById("composer");
const messageInput = document.getElementById("messageInput");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear().toString();
}

if (startChatBtn && chatSection) {
  startChatBtn.addEventListener("click", (e) => {
    // allow anchor to work while also focusing input
    setTimeout(() => messageInput?.focus(), 50);
  });
}

if (composer && chatWindow && messageInput) {
  composer.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = messageInput.value.trim();
    if (!text) return;

    appendMessage(text, "user");
    messageInput.value = "";

    // Simulated assistant reply
    setTimeout(() => {
      const hint = getSafetyHint(text);
      appendMessage(hint, "bot");
      chatWindow.scrollTop = chatWindow.scrollHeight;
    }, 450);
  });
}

function appendMessage(text, role){
  const wrapper = document.createElement("div");
  wrapper.className = `message ${role}`;

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  wrapper.appendChild(bubble);
  chatWindow.appendChild(wrapper);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function getSafetyHint(text){
  const lower = text.toLowerCase();
  if (/(verify|update|confirm).*(account|payment)/.test(lower) && /(link|tap|click)/.test(lower)) {
    return "Looks risky: urgent verification + a link. Do not click. Go directly to the official website or app and sign in from there.";
  }
  if (/(gift|prize|lottery|won)/.test(lower)) {
    return "Common scam pattern: unexpected prize. Avoid fees or sharing personal info. Verify with the official organization directly.";
  }
  if (/(urgent|immediately|now|last chance)/.test(lower)) {
    return "Urgency is a red flag. Take a moment to verify via trusted channels before acting.";
  }
  if (/bank|account|password|2fa|code/.test(lower)) {
    return "Never share codes or passwords. Contact your bank using the number on your card to confirm any claims.";
  }
  return "Be cautious. Avoid clicking unknown links, and verify via an official app or website. When unsure, contact the sender through a trusted channel.";
}